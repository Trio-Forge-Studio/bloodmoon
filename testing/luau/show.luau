-- Writes values for messages: in one line, in lines with indent, and as the difference of two.
-- The layout of a difference and its words are Jest's.

-- A value may be a whole game state that points everywhere. These keep a message readable, and
-- keep it from taking minutes to write.
local LINE = { values = 1000, width = 100, depth = 10, length = 2000 }
local BRIEF = { values = 200, width = 10, depth = 4, length = math.huge }
local LINES = { values = 20000, width = math.huge, depth = 40, length = math.huge }
local TEXT = 1000 -- characters of one string
local AROUND = 5 -- equal lines shown on each side of a change
local CHANGES = 200 -- lines of a difference
local EDITS = 1000 -- after so many differing lines, how they pair up says nothing

local ORDER = { number = 1, string = 2, boolean = 3 }

local function list(value): number?
	-- `[1, undefined, 3]` has holes and is still a list; a Set or a Map of a few numbers is not.
	local last, count = 0, 0
	for key in next, value do
		if type(key) ~= "number" or key < 1 or key % 1 ~= 0 then
			return nil
		end
		last = math.max(last, key)
		count += 1
	end
	return if count > 0 and count * 2 >= last then last else nil
end

-- A cut must not fall inside a character.
local function boundary(text: string, at: number): number
	while at > 1 and at <= #text and bit32.band(string.byte(text, at), 0xC0) == 0x80 do
		at -= 1
	end
	return at
end

local function quoted(text: string, from: number?): string
	local first = boundary(text, from or 1)
	local cut = #text - first + 1 > TEXT
	local shown = if cut then string.sub(text, first, boundary(text, first + TEXT) - 1) else string.sub(text, first)
	shown = string.gsub(shown, '[\\"]', "\\%0")
	shown = string.gsub(shown, "%c", function(character)
		return if character == "\n" or character == "\t" then character else `\\{string.byte(character)}`
	end)
	if not utf8.len(shown) then
		shown = string.gsub(shown, "[\128-\255]", function(character)
			return `\\{string.byte(character)}`
		end)
	end
	return `{if first > 1 then "…" else ""}"{shown}"{if cut then `… {#text} characters` else ""}`
end

local function index(value, key)
	return value[key]
end

local function field(value, key)
	local found, content = pcall(index, value, key)
	return if found then content else nil
end

local function text_of(value): string
	local written, text = pcall(tostring, value)
	return if written and type(text) == "string" then text else `[{type(value)}]`
end

local function make(host)
	local show = {}

	local function asymmetric(value): boolean
		return type(value) == "table"
			and host.typeof(value) == "table"
			and type(field(value, "asymmetricMatch")) == "function"
	end
	show.asymmetric = asymmetric

	local function mock(value): boolean
		return type(value) == "table" and rawget(value, "_isMockFunction") == true
	end
	show.mock = mock

	-- The name of a roblox-ts class: its table has a metatable that only says the name.
	local function class_name(class): string?
		if type(class) ~= "table" or rawget(class, "__index") ~= class then
			return nil
		end
		local meta = getmetatable(class)
		if type(meta) ~= "table" or type(rawget(meta, "__tostring")) ~= "function" then
			return nil
		end
		return text_of(class)
	end
	show.class_name = class_name

	local write

	-- Keys in an order that does not change from run to run, so nothing by address.
	local function keys(value): { { key: any, text: string } }
		local sorted = {}
		for key in next, value do
			local text = if type(key) == "table" then show.line(key, BRIEF) else write(show.state(BRIEF), key, nil, "", 0)
			table.insert(sorted, { key = key, text = text })
		end
		table.sort(sorted, function(a, b)
			local left, right = ORDER[type(a.key)] or 4, ORDER[type(b.key)] or 4
			if left ~= right then
				return left < right
			elseif left <= 2 then
				return a.key < b.key
			end
			return a.text < b.text
		end)
		return sorted
	end

	local function wrap(state, open: string, items: { string }, close: string, indent: string): string
		if #items == 0 then
			return open .. close
		elseif state.step == nil then
			return open .. table.concat(items, ", ") .. close
		end
		local inside = indent .. state.step
		return `{open}\n{inside}{table.concat(items, `,\n{inside}`)},\n{indent}{close}`
	end

	-- `partner` is what stands at the same place on the other side of a difference. Where one of the two
	-- is `expect.anything()` and accepts the other, both sides show it, so that no change is seen there.
	function write(state, value, partner, indent: string, depth: number): string
		state.values -= 1
		if state.values < 0 then
			return "…"
		end
		if partner ~= nil and asymmetric(partner) and not asymmetric(value) then
			local tried, accepted = pcall(partner.asymmetricMatch, partner, value)
			if tried and accepted then
				value = partner
			end
		end

		local kind = host.typeof(value)
		if kind == "nil" or kind == "boolean" then
			return tostring(value)
		elseif kind == "number" then
			return if value ~= value then "nan" else tostring(value)
		elseif kind == "string" then
			return quoted(value)
		elseif kind == "function" then
			local name = debug.info(value, "n")
			return `[Function {if name and name ~= "" then name else "anonymous"}]`
		elseif kind == "thread" then
			return "[Thread]"
		elseif kind == "buffer" then
			return `[Buffer of {buffer.len(value)} bytes]`
		elseif kind == "Instance" then
			return `{quoted(text_of(field(value, "Name")))} [{text_of(field(value, "ClassName"))}]`
		elseif kind == "userdata" then
			return text_of(value)
		elseif kind ~= "table" then
			return `{kind}({text_of(value)})`
		end

		if mock(value) then
			return `[MockFunction {value.getMockName()}]`
		elseif asymmetric(value) then
			local prefix = field(value, "shows")
			if type(prefix) == "string" then
				return `{prefix} {write(state, value.sample, nil, indent, depth)}`
			elseif type(field(value, "toAsymmetricMatcher")) == "function" then
				return text_of(value:toAsymmetricMatcher())
			end
		end
		local name = class_name(value)
		if name then
			return `[class {name}]`
		end

		local meta = getmetatable(value)
		name = class_name(meta)
		if not name and type(meta) == "table" and type(rawget(meta, "__tostring")) == "function" then
			return text_of(value) -- a Promise, an Error: it says best what it is
		end
		if state.path[value] then
			return "[Circular]"
		end
		local length = list(value)
		if depth >= state.depth and next(value) ~= nil then
			return if name then `[{name}]` elseif length then "[Array]" else "[Table]"
		end

		local other = if type(partner) == "table" and host.typeof(partner) == "table" then partner else {}
		local inside = if state.step then indent .. state.step else indent
		local items = {}
		local close = if length and not name then "]" else "}"
		local open = if length and not name then "[" elseif name then `{name} \{` else "{"
		state.path[value] = true
		if length and not name then
			for place = 1, math.min(length, state.width) do
				table.insert(items, write(state, rawget(value, place), rawget(other, place), inside, depth + 1))
				if state.values < 0 then
					break
				end
			end
			if length > #items then
				table.insert(items, `… {length - #items} more`)
			end
		else
			local sorted = keys(value)
			for place, entry in sorted do
				if place > state.width or state.values < 0 then
					table.insert(items, `… {#sorted - place + 1} more`)
					break
				end
				local content = write(state, rawget(value, entry.key), rawget(other, entry.key), inside, depth + 1)
				table.insert(items, `{entry.text}: {content}`)
			end
		end
		state.path[value] = nil
		return wrap(state, open, items, close, indent)
	end

	-- `step` is the indent of one level; without it, everything goes in one line.
	function show.state(limits, step: string?)
		return { values = limits.values, width = limits.width, depth = limits.depth, step = step, path = {} }
	end

	function show.line(value, limits): string
		limits = limits or LINE
		local text = write(show.state(limits), value, nil, "", 0)
		return if #text > limits.length then write(show.state(BRIEF), value, nil, "", 0) else text
	end

	function show.lines(value, partner): string
		return write(show.state(LINES, "  "), value, partner, "", 0)
	end

	function show.of_type(name: string, value): string
		local kind = if value == nil then "" else `{name} has type:  {host.typeof(value)}\n`
		return `{kind}{name} has value: {show.line(value)}`
	end

	-- The lines that turn `a` into `b`, by Myers' algorithm: { sign, line of a, line of b }.
	local function edits(a: { string }, b: { string }): { { any } }
		local first, last_a, last_b = 1, #a, #b
		while first <= last_a and first <= last_b and a[first] == b[first] do
			first += 1
		end
		while last_a >= first and last_b >= first and a[last_a] == b[last_b] do
			last_a -= 1
			last_b -= 1
		end

		local common = {} -- line of a -> line of b, for the lines both have
		local n, m = last_a - first + 1, last_b - first + 1
		local reach = { [1] = 0 }
		local history = {}
		local steps = nil
		for d = 0, math.min(n + m, EDITS) do
			table.insert(history, table.clone(reach))
			for k = -d, d, 2 do
				local down = k == -d or (k ~= d and reach[k - 1] < reach[k + 1])
				local x = if down then reach[k + 1] else reach[k - 1] + 1
				while x < n and x - k < m and a[first + x] == b[first + x - k] do
					x += 1
				end
				reach[k] = x
				if x >= n and x - k >= m then
					steps = d
					break
				end
			end
			if steps then
				break
			end
		end
		if steps then
			local x, y = n, m
			for d = steps, 0, -1 do
				local before = history[d + 1]
				local k = x - y
				local down = k == -d or (k ~= d and before[k - 1] < before[k + 1])
				local from = if d == 0 then 0 elseif down then before[k + 1] else before[k - 1]
				local start = if d == 0 then 0 elseif down then from else from + 1
				while x > start do
					common[first + x - 1] = first + y - 1
					x -= 1
					y -= 1
				end
				if d > 0 then
					x = from
					y = if down then y - 1 else y
				end
			end
		end

		local result = {}
		local at_a, at_b = 1, 1
		local function upto(end_a: number, end_b: number)
			while at_a < end_a do
				table.insert(result, { "-", at_a, at_b })
				at_a += 1
			end
			while at_b < end_b do
				table.insert(result, { "+", at_a, at_b })
				at_b += 1
			end
		end
		for line_a = 1, #a do
			local line_b = if line_a < first
				then line_a
				elseif line_a > last_a then last_b + line_a - last_a
				else common[line_a]
			if line_b then
				upto(line_a, line_b)
				table.insert(result, { " ", line_a, line_b })
				at_a += 1
				at_b += 1
			end
		end
		upto(#a + 1, #b + 1)
		return result
	end

	-- `a` and `b` are the lines to show, `plain_a` and `plain_b` the same to compare.
	local function compare(a: { string }, b: { string }, plain_a: { string }, plain_b: { string })
		local steps = edits(plain_a, plain_b)
		local removed, added = 0, 0
		local near = {} -- the lines to show
		local last = -math.huge
		for at, step in steps do
			if step[1] == " " then
				continue
			elseif step[1] == "-" then
				removed += 1
			else
				added += 1
			end
			-- Jest shows what is between two changes when it is no longer than what surrounds them.
			for place = math.max(at - AROUND, 1), math.min(at + AROUND, #steps) do
				near[place] = true
			end
			last = at
		end
		if last < 0 then
			return nil, 0, 0
		end

		local shown = {}
		local at = 1
		while at <= #steps do
			if not near[at] then
				at += 1
				continue
			end
			local start = at
			while near[at] do
				at += 1
			end
			if start > 1 or at <= #steps then
				local size_a, size_b = 0, 0
				for place = start, at - 1 do
					size_a += if steps[place][1] == "+" then 0 else 1
					size_b += if steps[place][1] == "-" then 0 else 1
				end
				table.insert(shown, `@@ -{steps[start][2]},{size_a} +{steps[start][3]},{size_b} @@`)
			end
			for place = start, at - 1 do
				local sign, line_a, line_b = unpack(steps[place])
				local line = if sign == "-" then a[line_a] else b[line_b]
				table.insert(shown, if line ~= "" then `{sign} {line}` elseif sign == " " then "" else sign)
			end
		end
		if #shown > CHANGES then
			local rest = #shown - CHANGES
			shown = table.move(shown, 1, CHANGES, 1, {})
			table.insert(shown, `… {rest} more lines`)
		end
		return shown, removed, added
	end

	-- Whether two values are worth comparing line by line.
	function show.has_lines(expected, received): boolean
		return host.typeof(expected) == "table"
			and host.typeof(received) == "table"
			and not asymmetric(expected)
			and not asymmetric(received)
			and not mock(expected)
			and not mock(received)
			and not class_name(expected)
			and not class_name(received)
	end

	-- What changes between two tables, without a heading; nil when both read the same. The last value
	-- says whether there was more than what is compared.
	function show.changes(expected, received): ({ string }?, number, number, boolean)
		local cut = false
		local function split(value, partner, step: string): { string }
			local state = show.state(LINES, step)
			local lines = string.split(write(state, value, partner, "", 0), "\n")
			cut = cut or state.values < 0
			return lines
		end
		-- Compared without indent, a value that only moved one level deeper is not a change.
		local lines, removed, added = compare(
			split(expected, received, "  "),
			split(received, expected, "  "),
			split(expected, received, ""),
			split(received, expected, "")
		)
		return lines, removed, added, cut
	end

	-- For values too large to compare as text: the keys to the first place where they differ, and both sides.
	local function first_difference(a, b, seen): (string?, any, any)
		if a == b or (a ~= a and b ~= b) or seen[a] then
			return nil
		elseif not show.has_lines(a, b) then
			local matcher, other = if asymmetric(a) then a else b, if asymmetric(a) then b else a
			if asymmetric(matcher) and matcher:asymmetricMatch(other) then
				return nil
			end
			return "", a, b
		end
		seen[a] = true
		for key, value in next, a do
			local path, left, right = first_difference(value, rawget(b, key), seen)
			if path then
				return `[{show.line(key, BRIEF)}]{path}`, left, right
			end
		end
		for key, value in next, b do
			if rawget(a, key) == nil then
				return `[{show.line(key, BRIEF)}]`, nil, value
			end
		end
		return nil
	end

	local function heading(expected_label, received_label, removed: number, added: number): string
		local width = math.max(#tostring(removed), #tostring(added))
		return `- {expected_label}  - {string.format(`%{width}d`, removed)}\n`
			.. `+ {received_label}  + {string.format(`%{width}d`, added)}\n\n`
	end

	-- What was expected and what came, as Jest shows two values that should have been the same.
	function show.difference(expected, received, expected_label: string?, received_label: string?): string
		local wanted, came = expected_label or "Expected", received_label or "Received"
		local lines, removed, added
		if type(expected) == "string" and type(received) == "string" and expected ~= "" and received ~= "" then
			if string.find(expected, "\n") or string.find(received, "\n") then
				local a, b = string.split(expected, "\n"), string.split(received, "\n")
				lines, removed, added = compare(a, b, a, b)
			elseif expected ~= received and math.max(#expected, #received) > TEXT then
				-- Of two long strings, the part where they part.
				local at = 1
				while string.byte(expected, at) == string.byte(received, at) do
					at += 1
				end
				local from = math.max(at - 100, 1)
				return `{wanted}: {quoted(expected, from)}\n{came}: {quoted(received, from)}`
			end
		elseif show.has_lines(expected, received) then
			local cut
			lines, removed, added, cut = show.changes(expected, received)
			if not lines and cut then
				local path, a, b = first_difference(expected, received, {})
				if path then
					return `Both are long, and first differ at {path}\n\n{wanted}: {show.line(a)}\n{came}: {show.line(b)}`
				end
			end
		end
		if lines then
			return heading(wanted, came, removed, added) .. table.concat(lines, "\n")
		end
		local a, b = show.line(expected), show.line(received)
		return `{wanted}: {a}\n{came}: {if a == b then "serializes to the same string" else b}`
	end

	return show
end

return { make = make }
