-- The parts that the messages of Jest's matchers have in common. The words are Jest's. Where Jest in
-- JavaScript says "not", this says "never", as Jest on Roblox does, since that is what the spec says.
local failure = require("./failure")

local NUMBERS = {
	[0] = "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven",
	"twelve", "thirteen",
}

local function plural(word: string, count: number): string
	return `{NUMBERS[count] or count} {word}{if count == 1 then "" else "s"}`
end

local function make(host)
	local show = require("./show").make(host)
	local messages = { plural = plural }

	-- Jest's `matcherHint`: `expect(received).resolves.never.toBe(expected)`.
	function messages.matcher_hint(name: string, received: string?, expected: string?, options): string
		options = options or {}
		local call = if options.isDirectExpectCall or received == "" then "expect" else `expect({received or "received"})`
		if options.promise and options.promise ~= "" then
			call ..= `.{options.promise}`
		end
		if options.isNot then
			call ..= ".never"
		end
		local arguments = expected or "expected"
		if arguments ~= "" and options.secondArgument and options.secondArgument ~= "" then
			arguments ..= `, {options.secondArgument}`
		end
		local dot = if string.find(name, ".", 1, true) then "" else "."
		local comment = if options.comment and options.comment ~= "" then ` -- {options.comment}` else ""
		return `{call}{dot}{name}({arguments}){comment}`
	end

	-- The same for a call of a matcher: `call` has its `name`, whether it is `negated`, and its `promise`.
	function messages.hint(call, expected: string?, received: string?): string
		return messages.matcher_hint(call.name, received, expected, { isNot = call.negated, promise = call.promise })
	end

	-- A matcher that cannot decide, because it was given something it is not for.
	function messages.misuse(call, hint: string, problem: string, specific: string): never
		return failure.raise(`{hint}\n\nMatcher error: {problem}\n\n{specific}`, nil, nil, call.trace)
	end

	-- Lines of label and text with the texts one below the other; the first is what was expected.
	function messages.rows(call, rows: { { string } }): string
		local width = 0
		for _, row in rows do
			width = math.max(width, #row[1])
		end
		local lines = {}
		for place, row in rows do
			local never = if not call.negated then "" elseif place == 1 then "never " else "      "
			lines[place] = `{row[1]}: {string.rep(" ", width - #row[1])}{never}{row[2]}`
		end
		return table.concat(lines, "\n")
	end

	function messages.no_argument(call, ...)
		if (...) ~= nil then
			messages.misuse(
				call,
				messages.hint(call, ""),
				"this matcher must not have an expected argument",
				show.of_type("Expected", (...))
			)
		end
	end

	function messages.count(call, expected)
		if type(expected) ~= "number" or expected < 0 or expected % 1 ~= 0 then
			messages.misuse(
				call,
				messages.hint(call),
				"expected value must be a non-negative integer",
				show.of_type("Expected", expected)
			)
		end
	end

	function messages.number(call, name: string, value)
		if type(value) ~= "number" then
			local label = string.gsub(name, "^%l", string.upper)
			messages.misuse(call, messages.hint(call), `{name} value must be a number`, show.of_type(label, value))
		end
	end

	return messages
end

return { make = make }
