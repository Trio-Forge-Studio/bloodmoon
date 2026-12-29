-- Run by `../ours.mjs`: puts a call `__ran(LINE);` where Luau of our own differs from stock roblox-ts's, so that a
-- run tells whether it came there. A call that cannot stand before its line, which is then in the middle of a
-- statement or of a text, goes up to where the statement begins. A line that only closes something, `end)` or
-- `end, TS.keep)`, does nothing itself: a run that comes to what stands before it has been there too, also when that stops
-- with an error.
-- An `elseif` counts from its own branch too.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")

-- Whether Luau loads `lines` with `what` as line `at`, which it leaves there if so.
local function loads(lines: { string }, at: number, what: string): boolean
	table.insert(lines, at, what)
	if pcall(luau.compile, table.concat(lines, "\n")) then
		return true
	end
	table.remove(lines, at)
	return false
end

local from, to = process.args[1], process.args[2]
local out = {}

-- Puts the call for `place` before line `from`, or before the first line above it where it can stand. Answers where.
local function mark(lines, place, from)
	for at = math.min(from, #lines), 1, -1 do
		if loads(lines, at, "?") then
			-- Only a text or a comment may hold that.
			table.remove(lines, at)
		elseif loads(lines, at, `__ran({place});`) then
			return at
		end
	end
	return 1
end

local function closes(line)
	local bare = string.gsub(line, "[%s%)}%],;]", "")
	return bare == "" or bare == "end" or bare == "endend" or string.match(line, "^\t*end, TS%.keep[%w_, ]*%)$") ~= nil
end

-- Whether a line goes on with what one above it has begun: `end), 2)`.
local function goes_on(line)
	return closes(line) or string.match(line, "^\t*end%f[%W]") ~= nil or string.match(line, "^\t*[%)}%]]") ~= nil or string.match(line, "^\t*else") ~= nil
end

-- The last statement of the block that the line `place` closes, or what opens that block when it is empty.
local function closed(lines, place)
	local depth = #string.match(lines[place], "^\t*")
	for at = place - 1, 1, -1 do
		local own = #string.match(lines[at], "^\t*")
		if own <= depth or (own == depth + 1 and not goes_on(lines[at])) then
			return at
		end
	end
	return 1
end

for i, job in serde.decode("json", fs.readFile(from)) do
	local lines = string.split(job.luau, "\n")
	local places = job.places
	table.sort(places, function(a, b)
		return a > b
	end)
	for _, place in places do
		local last = if closes(lines[math.min(place, #lines)]) then closed(lines, math.min(place, #lines)) else nil
		local is_branch = string.match(lines[math.min(place, #lines)], "^%s*else") ~= nil
		mark(lines, place, place)
		if last then
			mark(lines, place, last)
		elseif is_branch then
			-- The first call is in the branch before this one, and moved this one down.
			mark(lines, place, place + 2)
		end
	end
	out[i] = table.concat(lines, "\n")
end
fs.writeFile(to, serde.encode("json", out))
