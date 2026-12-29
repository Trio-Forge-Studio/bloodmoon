-- `utf8.graphemes` for `bloodmoon test`: cuts a text into extended grapheme clusters by all the rules of Annex 29 of Unicode (GB3 to GB999),
-- with the data of Unicode 15.1.0 in `graphemes_table.luau`. Which version Roblox has is not known. Luau itself has no such tables.
--
--   graphemes(text, i?, j?, level?): () -> (number?, number?)
--
-- Gives what Roblox gives: an iterator of the first and the last byte of each cluster, as places in the whole text. `i` and `j` are
-- places too, 1 and -1 when absent, and negative ones count from the end. The arguments are checked in the words of `utf8.len`, and the errors
-- point `level` functions up, 1 for the one that calls this.
--
-- Roblox does not document what it does with a text that is not UTF-8, with a place inside a character, or with a place that cuts a cluster
-- in two (the last of "e" and its accent). These raise. So do places outside the text, as they do for `utf8.len`.
local data = require("./graphemes_table")
local kind = require("./roblox/kind")
local missing = require("./roblox/missing")

-- The classes of the table by name, then the two of Hangul that are not in it.
local CLASS: { [string]: number } = {}
for index, name in data.classes do
	CLASS[name] = index - 1
end
local LV, LVT = #data.classes, #data.classes + 1
local OTHER, CR, LF, CONTROL, EXTEND, ZWJ = CLASS.Other, CLASS.CR, CLASS.LF, CLASS.Control, CLASS.Extend, CLASS.ZWJ
local REGIONAL, PREPEND, SPACING = CLASS.Regional_Indicator, CLASS.Prepend, CLASS.SpacingMark
local L, V, T = CLASS.L, CLASS.V, CLASS.T
local PICTOGRAPHIC, CONSONANT, LINKER, INCB_EXTEND =
	CLASS.Extended_Pictographic, CLASS.InCB_Consonant, CLASS.InCB_Linker, CLASS.InCB_Extend

-- GB4 and GB5: what is always cut from its neighbors.
local HARD = { [CR] = true, [LF] = true, [CONTROL] = true }
-- GB9 and GB9a: what never starts a cluster. The two of the Indic breaks are kinds of Extend.
local JOINS = { [EXTEND] = true, [ZWJ] = true, [SPACING] = true, [LINKER] = true, [INCB_EXTEND] = true }
-- What follows a pictograph, and its joiner, in GB11.
local EXTENDS = { [EXTEND] = true, [LINKER] = true, [INCB_EXTEND] = true }

-- The places where the class changes, each as `start * 16 + class`, from the string of the table. Decoded here, when this file is first
-- loaded, which is when `utf8.graphemes` is first called.
local changes: { number } = {}
do
	local ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
	local value: { [number]: number } = {}
	for index = 1, #ALPHABET do
		value[string.byte(ALPHABET, index)] = index - 1
	end
	local text = string.gsub(data.changes, "%s", "")
	local start, number, scale = 0, 0, 1
	for index = 1, #text do
		local digit = value[string.byte(text, index)]
		number += (digit % 32) * scale
		if digit < 32 then
			local class = number % 16
			start += number - class
			table.insert(changes, start + class)
			number, scale = 0, 1
		else
			scale *= 32
		end
	end
end

-- The last place of the table that is not after the character, by halving.
local function search(code: number): number
	local wanted = code * 16 + 15
	local low, high = 1, #changes
	while low < high do
		local middle = (low + high + 1) // 2
		if changes[middle] <= wanted then
			low = middle
		else
			high = middle - 1
		end
	end
	return changes[low] % 16
end

-- What was asked before. A syllable of Hangul is not in the table: it is an LV when 28 divides how far it is from the first, else an LVT.
local known: { [number]: number } = {}
local function class_of(code: number): number
	local class = known[code]
	if class == nil then
		if code >= 0xAC00 and code <= 0xD7A3 then
			class = if (code - 0xAC00) % 28 == 0 then LV else LVT
		else
			class = search(code)
		end
		known[code] = class
	end
	return class
end

-- The character that begins at byte `at` of a text that is UTF-8, and how many bytes it has.
local function character(text: string, at: number): (number, number)
	local a, b, c, d = string.byte(text, at, at + 3)
	if a < 0x80 then
		return a, 1
	elseif a < 0xE0 then
		return (a % 0x20) * 0x40 + b % 0x40, 2
	elseif a < 0xF0 then
		return (a % 0x10) * 0x1000 + (b % 0x40) * 0x40 + c % 0x40, 3
	end
	return (a % 0x08) * 0x40000 + (b % 0x40) * 0x1000 + (c % 0x40) * 0x40 + d % 0x40, 4
end

-- Whether there is no cut between two characters of these classes. `emoji` is 1 after a pictograph and its extenders, 2 when a joiner
-- came after them; `indic` is 1 after a consonant and what extends it, 2 when a linker was among them; `regional` counts the flag letters
-- just before. They are what GB11, GB9c and GB12 to GB13 need to know of what came earlier in the cluster.
local function joined(before: number, after: number, emoji: number, indic: number, regional: number): boolean
	if before == CR then
		return after == LF -- GB3, else GB4
	elseif HARD[before] or HARD[after] then
		return false -- GB4, GB5
	elseif before == L and (after == L or after == V or after == LV or after == LVT) then
		return true -- GB6
	elseif (before == LV or before == V) and (after == V or after == T) then
		return true -- GB7
	elseif (before == LVT or before == T) and after == T then
		return true -- GB8
	elseif JOINS[after] or before == PREPEND then
		return true -- GB9, GB9a, GB9b
	elseif after == CONSONANT and indic == 2 then
		return true -- GB9c
	elseif after == PICTOGRAPHIC and emoji == 2 then
		return true -- GB11
	end
	return before == REGIONAL and after == REGIONAL and regional % 2 == 1 -- GB12, GB13; else GB999
end

-- The byte after the cluster that begins at `start`, where `start` is the start of a text or of a cluster. Stops at `limit`.
local function cluster_after(text: string, start: number, limit: number): number
	local before, emoji, indic, regional = -1, 0, 0, 0
	local at = start
	while at <= limit do
		local code, size = character(text, at)
		local after = class_of(code)
		-- Two plain characters are always cut: most of a text is that, and it needs none of the rules.
		if before == OTHER and after == OTHER or before >= 0 and not joined(before, after, emoji, indic, regional) then
			break
		end
		if after == PICTOGRAPHIC then
			emoji = 1
		elseif emoji == 1 and EXTENDS[after] then
			emoji = 1
		elseif emoji == 1 and after == ZWJ then
			emoji = 2
		else
			emoji = 0
		end
		if after == CONSONANT then
			indic = 1
		elseif after == LINKER then
			indic = if indic > 0 then 2 else 0
		elseif after ~= INCB_EXTEND and after ~= ZWJ then
			indic = 0
		end
		regional = if after == REGIONAL then regional + 1 else 0
		before = after
		at += size
	end
	return at
end

-- Whether `target` is the start of a cluster, or the byte after the text, going from `from`, which is one.
local function cuts(text: string, from: number, target: number, limit: number): boolean
	while from < target do
		from = cluster_after(text, from, limit)
	end
	return from == target
end

local function none(): (number?, number?)
	return nil, nil
end

-- A number as `utf8.len` takes it: a number or a text that is one, and a fraction is cut off.
local function integer(value: any, position: number, otherwise: number, level: number): number
	if value == nil then
		return otherwise
	end
	local number = if type(value) == "number" then value else tonumber(value)
	if number == nil then
		error(`invalid argument #{position} to 'graphemes' (number expected, got {kind.type(value)})`, level + 1)
	elseif number ~= number or number == math.huge or number == -math.huge then
		error(`invalid argument #{position} to 'graphemes' (number has no integer representation)`, level + 1)
	end
	return if number >= 0 then math.floor(number) else math.ceil(number)
end

return function(text: any, i: any, j: any, level: number?): () -> (number?, number?)
	-- The level `error` and `missing.raise` take for the one that called this.
	local up = (level or 1) + 1
	if type(text) == "number" then
		text = tostring(text)
	elseif type(text) ~= "string" then
		error(`invalid argument #1 to 'graphemes' (string expected, got {kind.type(text)})`, up)
	end
	local length = #text
	-- As `utf8.len` counts from the end: -1 is the last byte, and what is before the first is 0.
	local first, last = integer(i, 2, 1, up), integer(j, 3, -1, up)
	if first < 0 then
		first = if -first > length then 0 else length + first + 1
	end
	if last < 0 then
		last = if -last > length then 0 else length + last + 1
	end
	if first < 1 or first - 1 > length then
		error("invalid argument #2 to 'graphemes' (initial position out of string)", up)
	elseif last > length then
		error("invalid argument #3 to 'graphemes' (final position out of string)", up)
	end

	-- Every byte of such a text is a cluster, but a line break of two.
	local plain = string.find(text, "[\128-\255]") == nil
	if not plain and not utf8.len(text) then
		missing.raise("utf8.graphemes of a string that is not valid UTF-8", "what Roblox does is not documented", up)
	elseif first > last then
		return none
	end
	if not plain then
		local after = if last < length then string.byte(text, last + 1) else 0
		if string.byte(text, first) // 0x40 == 2 or after // 0x40 == 2 then
			missing.raise(
				"utf8.graphemes from or to a place inside a character",
				"what Roblox does is not documented",
				up
			)
		end
	end
	-- Roblox may cut a cluster in two there, or not: the text does not say.
	local inside = if plain
		then (first > 1 and string.byte(text, first) == 10 and string.byte(text, first - 1) == 13)
			or (last < length and string.byte(text, last) == 13 and string.byte(text, last + 1) == 10)
		else (first > 1 and not cuts(text, 1, first, length)) or (last < length and not cuts(
			text,
			first,
			last + 1,
			length
		))
	if inside then
		missing.raise("utf8.graphemes from or to a place inside a cluster", "what Roblox does is not documented", up)
	end

	local at = first
	return function(): (number?, number?)
		if at > last then
			return nil, nil
		end
		local start = at
		if plain then
			at += if string.byte(text, at) == 13 and at < last and string.byte(text, at + 1) == 10 then 2 else 1
		else
			at = cluster_after(text, at, last)
		end
		return start, at - 1
	end
end
