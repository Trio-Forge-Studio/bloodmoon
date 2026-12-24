-- The matchers of mocks: `toHaveBeenCalledWith`, `toHaveReturned` and their relatives.
-- A mock is what `jest.fn` of mock.luau gives. It remembers how many arguments each call had, because a
-- table does not tell `f(1)` from `f(1, undefined)`.
local SHOWN = 3 -- calls or results in one message

local function make(host)
	local show = require("./show").make(host)
	local same = require("./equals").make(host)
	local messages = require("./messages").make(host)

	local function needs_mock(call, received, hint: string, kind: string)
		if not show.mock(received) then
			local specific = show.of_type("Received", received)
			if type(received) == "function" then
				specific ..= "\n\njest.fn() gives two values, the mock and a function that calls it. `expect` takes the mock."
			end
			messages.misuse(call, hint, `received value must be a {kind}`, specific)
		end
	end

	local function needs_place(call, hint: string, place)
		if type(place) ~= "number" or place < 1 or place % 1 ~= 0 then
			messages.misuse(call, hint, "n must be a positive integer", show.of_type("n", place))
		end
	end

	local function arguments(values, count: number): string
		if count == 0 then
			return "called with 0 arguments"
		end
		local shown = {}
		for place = 1, count do
			shown[place] = show.line(values[place])
		end
		return table.concat(shown, ", ")
	end

	-- The lines of a call beside what was expected, for calls that have a table in them.
	local function call_changes(expected, wanted: number, values, count: number, indent: string, both: boolean): string
		local lines = {}
		for place = 1, if both then math.max(wanted, count) else count do
			local a, b = expected[place], values[place]
			if place <= wanted and place <= count then
				if same.equals(a, b) then
					table.insert(lines, `{indent}  {show.line(b)},`)
					continue
				elseif show.has_lines(a, b) then
					local changes = show.changes(a, b)
					if changes then
						table.insert(lines, `{indent}{table.concat(changes, `\n{indent}`)},`)
						continue
					end
				end
			end
			if both and place <= wanted then
				table.insert(lines, `{indent}- {show.line(a)},`)
			end
			if place <= count then
				table.insert(lines, `{indent}{if both or place > wanted then "+" else " "} {show.line(b)},`)
			end
		end
		return table.concat(lines, "\n")
	end

	-- What the matchers of calls and those of results do alike. `history` has the `count` of entries,
	-- whether one `matches`, its `text`, the `expected` text, the `total` for the last lines, and
	-- maybe `changes`, the lines of an entry beside what was expected.
	local function decide(call, history, mode: string, place: number?, hint: string)
		local count, matches = history.count, history.matches
		local target = if mode == "last" then count else place
		local passed = false
		if mode == "any" then
			for at = 1, count do
				if matches(at) then
					passed = true
					break
				end
			end
		else
			passed = target >= 1 and target <= count and matches(target)
		end

		-- The closest entry that would have matched, or else the neighbor.
		local function nearest(from: number, last: number, step: number): number
			for at = from, last, step do
				if matches(at) then
					return at
				end
			end
			return from
		end

		local function chosen(): { number }
			local places = {}
			if mode == "any" then
				for at = 1, count do
					if #places < SHOWN and (not passed or matches(at)) then
						table.insert(places, at)
					end
				end
			elseif target > count then
				if count > 0 then
					table.insert(places, nearest(count, 1, -1))
				end
			elseif target >= 1 then
				if target > 1 then
					table.insert(places, if passed then target - 1 else nearest(target - 1, 1, -1))
				end
				table.insert(places, target)
				if target < count then
					table.insert(places, if passed then target + 1 else nearest(target + 1, count, 1))
				end
			end
			return places
		end

		return passed, function()
			local lines = { hint, "" }
			if mode == "nth" then
				table.insert(lines, `n: {place}`)
			end
			local places = chosen()
			local never = if passed then "never " else ""
			local gap = if passed then "      " else ""
			local only = count == 1 and (passed or target == nil or target == 1)
			local changes = if passed then nil else history.changes
			local differs = false
			for _, at in places do
				differs = differs or (changes ~= nil and changes(at, "") ~= nil)
			end

			if only and differs then
				table.insert(lines, `- Expected\n+ Received\n\n{changes(1, "", true)}`)
			else
				table.insert(lines, `Expected: {never}{history.expected}`)
				if only then
					if not passed or history.text(1) ~= history.expected then
						table.insert(lines, `Received: {gap}{history.text(1)}`)
					end
				elseif #places > 0 then
					table.insert(lines, "Received")
					for _, at in places do
						local marked = mode ~= "any" and at == target
						local label = if marked
							then `->{string.format("%6d", at)}`
							else string.format("%8d", at)
						local changed = if changes and (marked or mode == "any") then changes(at, "          ") else nil
						table.insert(
							lines,
							if changed then `{label}:\n{changed}` else `{label}: {gap}{history.text(at)}`
						)
					end
				end
			end
			table.insert(lines, "")
			table.insert(lines, history.total)
			return table.concat(lines, "\n"), never .. history.expected, if only then history.text(1) else nil
		end
	end

	local function called_with(mode: string)
		return function(call, received, ...)
			local expected, wanted, place = { ... }, select("#", ...), nil
			if mode == "nth" then
				place, expected, wanted = (...), { select(2, ...) }, math.max(wanted - 1, 0)
			end
			local second = if mode == "nth" then "n, ...expected" else "...expected"
			needs_mock(call, received, messages.hint(call, second), "mock or spy function")
			if mode == "nth" then
				needs_place(call, messages.hint(call, second), place)
			end

			local calls = received.mock.calls
			local function length(at: number): number
				return received._count(calls[at])
			end
			return decide(call, {
				count = #calls,
				matches = function(at: number): boolean
					if length(at) ~= wanted then
						return false
					end
					for argument = 1, wanted do
						if not same.equals(expected[argument], calls[at][argument]) then
							return false
						end
					end
					return true
				end,
				text = function(at: number): string
					return arguments(calls[at], length(at))
				end,
				changes = function(at: number, indent: string, both: boolean?): string?
					local values, count = calls[at], length(at)
					for argument = 1, math.min(wanted, count) do
						if show.has_lines(expected[argument], values[argument]) then
							return call_changes(expected, wanted, values, count, indent, both == true)
						end
					end
					return nil
				end,
				expected = arguments(expected, wanted),
				total = `Number of calls: {#calls}`,
			}, mode, place, messages.hint(call, second, received.getMockName()))
		end
	end

	local function returns(received): number
		local count = 0
		for _, result in received.mock.results do
			if result.type == "return" then
				count += 1
			end
		end
		return count
	end

	local function returned_with(mode: string)
		return function(call, received, ...)
			local place, expected = nil, (...)
			if mode == "nth" then
				place, expected = ...
			end
			local second = if mode == "nth" then "n, expected" else "expected"
			needs_mock(call, received, messages.hint(call, second), "mock function")
			if mode == "nth" then
				needs_place(call, messages.hint(call, second), place)
			end

			local results = received.mock.results
			local total = `Number of returns: {returns(received)}`
			if #received.mock.calls ~= returns(received) then
				total ..= `\nNumber of calls:   {#received.mock.calls}`
			end
			return decide(call, {
				count = #results,
				matches = function(at: number): boolean
					return results[at].type == "return" and same.equals(expected, results[at].value)
				end,
				text = function(at: number): string
					local result = results[at]
					return if result.type == "throw"
						then "function call threw an error"
						elseif result.type == "incomplete" then "function call has not returned yet"
						else show.line(result.value)
				end,
				expected = show.line(expected),
				total = total,
			}, mode, place, messages.hint(call, second, received.getMockName()))
		end
	end

	-- `toHaveBeenCalled` and `toHaveReturned`: `noun` is "calls" or "returns".
	local function happened(noun: string, list: string, kind: string)
		return function(call, received, ...)
			messages.no_argument(call, ...)
			needs_mock(call, received, messages.hint(call, ""), kind)
			local calls = #received.mock.calls
			local count = if noun == "calls" then calls else returns(received)
			return count > 0, function()
				local text = messages.hint(call, "", received.getMockName()) .. "\n\n"
				if count == 0 then
					text ..= `Expected number of {noun}: >= 1\nReceived number of {noun}:    0`
					if calls ~= count then
						text ..= `\nReceived number of calls:      {calls}`
					end
					return text, ">= 1", "0"
				end
				text ..= `Expected number of {noun}: 0\nReceived number of {noun}: {count}\n`
				local shown = 0
				for at, entry in received.mock[list] do
					if shown < SHOWN and (noun == "calls" or entry.type == "return") then
						shown += 1
						local content = if noun == "calls"
							then arguments(entry, received._count(entry))
							else show.line(entry.value)
						text ..= `\n{at}: {content}`
					end
				end
				if calls ~= count then
					text ..= `\n\nReceived number of calls:   {calls}`
				end
				return text, "0", tostring(count)
			end
		end
	end

	local function happened_times(noun: string, kind: string)
		return function(call, received, expected)
			messages.count(call, expected)
			needs_mock(call, received, messages.hint(call), kind)
			local calls = #received.mock.calls
			local count = if noun == "calls" then calls else returns(received)
			return count == expected, function()
				local text = messages.hint(call, nil, received.getMockName()) .. "\n\n"
				if count == expected then
					text ..= `Expected number of {noun}: never {expected}`
					if calls ~= count then
						text ..= `\n\nReceived number of calls:         {calls}`
					end
					return text, `never {expected}`, tostring(count)
				end
				text ..= `Expected number of {noun}: {expected}\nReceived number of {noun}: {count}`
				if calls ~= count then
					text ..= `\nReceived number of calls:   {calls}`
				end
				return text, tostring(expected), tostring(count)
			end
		end
	end

	local called = happened("calls", "calls", "mock or spy function")
	local called_times = happened_times("calls", "mock or spy function")
	local returned = happened("returns", "results", "mock function")
	local returned_times = happened_times("returns", "mock function")
	return {
		toHaveBeenCalled = called,
		toBeCalled = called,
		toHaveBeenCalledTimes = called_times,
		toBeCalledTimes = called_times,
		toHaveBeenCalledWith = called_with("any"),
		toBeCalledWith = called_with("any"),
		toHaveBeenLastCalledWith = called_with("last"),
		lastCalledWith = called_with("last"),
		toHaveBeenNthCalledWith = called_with("nth"),
		nthCalledWith = called_with("nth"),
		toHaveReturned = returned,
		toReturn = returned,
		toHaveReturnedTimes = returned_times,
		toReturnTimes = returned_times,
		toHaveReturnedWith = returned_with("any"),
		toReturnWith = returned_with("any"),
		toHaveLastReturnedWith = returned_with("last"),
		lastReturnedWith = returned_with("last"),
		toHaveNthReturnedWith = returned_with("nth"),
		nthReturnedWith = returned_with("nth"),
	}
end

return { make = make }
