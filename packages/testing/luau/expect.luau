-- `expect` with the matchers of Jest, as Jest on Roblox has them. `make(host)` gives:
--   expect          what a spec imports
--   begin(name)     before a test: forgets what `expect.assertions` and the matchers of the last one left
--   finish()        after a test: a list of the failures that only show at its end
-- roblox-ts writes `expect(x).toBe(y)` or `expect(x):toBe(y)`, according to how the matcher is declared.
-- Both work, for the functions of `expect` too.
local failure = require("./failure")

local SUGGEST_EQUAL = "Looks like you wanted to test for object/array equality with the stricter `toContain` matcher. "
	.. "You probably need to use `toContainEqual` instead."

-- `f(...)`, called as `owner.f(...)` or `owner:f(...)`.
local function either(owner, f)
	return function(...)
		if select("#", ...) > 0 and rawequal((...), owner) then
			return f(select(2, ...))
		end
		return f(...)
	end
end

local function make(host)
	local show = require("./show").make(host)
	local same = require("./equals").make(host)
	local messages = require("./messages").make(host)
	local asymmetric = require("./asymmetric").make(host)
	local typeof, line = host.typeof, show.line
	local hint, misuse, rows = messages.hint, messages.misuse, messages.rows

	-- A matcher gets the call (its `name`, whether it is `negated`, its `promise`, "" or "resolves" or
	-- "rejects"), what was received, and its arguments. It gives whether it passed, and a function that
	-- writes the message, which also gives the expected and the received value written out.
	local matchers = {}

	-- The message of the matchers that show a difference. Negated, they show what was the same.
	local function equality(call, passed: boolean, expected, received, advice: string?)
		return passed, function()
			local wanted, came = line(expected), line(received)
			local text = hint(call) .. "\n\n"
			if passed then
				text ..= `Expected: never {wanted}`
				if wanted ~= came then
					text ..= `\nReceived:       {came}`
				end
				return text, `never {wanted}`, came
			end
			return text .. (advice or "") .. show.difference(expected, received), wanted, came
		end
	end

	function matchers.toBe(call, received, expected)
		local passed = same.is(received, expected)
		local advice = nil
		if not passed and not call.negated and type(expected) == "table" and same.equals(received, expected) then
			advice = 'If it should pass with deep equality, replace "toBe" with "toEqual"\n\n'
		end
		return equality(call, passed, expected, received, advice)
	end

	function matchers.toEqual(call, received, expected)
		return equality(call, same.equals(received, expected), expected, received)
	end

	function matchers.toStrictEqual(call, received, expected)
		return equality(call, same.equals(received, expected, { same.same_class }), expected, received)
	end

	-- `toBeDefined()` and the others that take nothing.
	local function state(accepts)
		return function(call, received, ...)
			messages.no_argument(call, ...)
			return accepts(received), function()
				local came = line(received)
				return `{hint(call, "")}\n\nReceived: {came}`, nil, came
			end
		end
	end

	matchers.toBeDefined = state(function(value)
		return value ~= nil
	end)
	matchers.toBeNil = state(function(value)
		return value == nil
	end)
	matchers.toBeUndefined = matchers.toBeNil
	matchers.toBeNull = matchers.toBeNil
	-- Luau decides here: 0 and "" are truthy.
	matchers.toBeTruthy = state(function(value)
		return not not value
	end)
	matchers.toBeFalsy = state(function(value)
		return not value
	end)
	matchers.toBeNaN = state(function(value)
		return value ~= value
	end)

	local function comparison(sign: string, accepts)
		return function(call, received, expected)
			messages.number(call, "received", received)
			messages.number(call, "expected", expected)
			return accepts(received, expected), function()
				local wanted = `{sign} {line(expected)}`
				local came = line(received)
				local text = rows(call, {
					{ "Expected", wanted },
					{ "Received", string.rep(" ", #sign + 1) .. came },
				})
				return `{hint(call)}\n\n{text}`, wanted, came
			end
		end
	end

	matchers.toBeGreaterThan = comparison(">", function(a, b)
		return a > b
	end)
	matchers.toBeGreaterThanOrEqual = comparison(">=", function(a, b)
		return a >= b
	end)
	matchers.toBeLessThan = comparison("<", function(a, b)
		return a < b
	end)
	matchers.toBeLessThanOrEqual = comparison("<=", function(a, b)
		return a <= b
	end)

	function matchers.toBeCloseTo(call, received, expected, digits: number?)
		messages.number(call, "expected", expected)
		messages.number(call, "received", received)
		local precision = digits or 2
		local allowed = 10 ^ -precision / 2
		-- An infinity less itself is no number.
		local distance = if received == expected then 0 else math.abs(expected - received)
		return distance < allowed, function()
			local wanted, came = line(expected), line(received)
			local limit = if string.find(tostring(distance), "e", 1, true) or precision < 0 or precision >= 20
				then tostring(allowed)
				else string.format(`%.{precision + 1}f`, allowed)
			local values = if call.negated and distance == 0
				then rows(call, { { "Expected", wanted } })
				else rows(call, { { "Expected", wanted }, { "Received", came } })
			local gap = if call.negated then "      " else ""
			local never = if call.negated then "never " else ""
			local second = if digits then "expected, precision" else "expected"
			return `{hint(call, second)}\n\n{values}\n\n`
				.. `Expected precision:  {gap}  {precision}\n`
				.. `Expected difference: {never}< {limit}\n`
				.. `Received difference: {gap}  {distance}`,
				wanted,
				came
		end
	end

	function matchers.toBeInstanceOf(call, received, expected)
		if typeof(expected) ~= "table" then
			misuse(call, hint(call), "expected value must be a class", show.of_type("Expected", expected))
		end
		local passed = same.instance_of(received, expected)
		return passed, function()
			local class = if type(received) == "table" then getmetatable(received) else nil
			local wanted = show.class_name(expected) or line(expected)
			local came = if type(class) == "table" then show.class_name(class) or line(class) else nil
			local text = `{hint(call)}\n\n`
			if passed then
				text ..= `Expected constructor: never {wanted}`
				if class ~= expected and came then
					text ..= `\nReceived constructor:       {came} extends {wanted}`
				end
				return text, `never {wanted}`, came
			end
			text ..= `Expected constructor: {wanted}\n`
			if came then
				return `{text}Received constructor: {came}`, wanted, came
			end
			return `{text}\nReceived value has no prototype\nReceived value: {line(received)}`, wanted, line(received)
		end
	end

	local function kind_of(value): string
		return if typeof(value) == "table" and same.is_list(value) then "array" else typeof(value)
	end

	local function containing(call, received, expected, find)
		if received == nil then
			misuse(call, hint(call), "received value must not be nil", show.of_type("Received", received))
		end
		local passed = typeof(received) == "table" and same.is_list(received) and find(received, expected)
		return passed, function()
			local wanted, came = line(expected), line(received)
			local text = rows(call, { { "Expected value", wanted }, { `Received {kind_of(received)}`, came } })
			return `{hint(call)}\n\n{text}`, wanted, came
		end
	end

	local function contains_equal(list, expected): boolean
		for _, item in list do
			if same.equals(item, expected) then
				return true
			end
		end
		return false
	end

	function matchers.toContain(call, received, expected)
		if type(received) == "string" then
			if type(expected) ~= "string" then
				misuse(
					call,
					hint(call),
					"expected value must be a string if received value is a string",
					`{show.of_type("Expected", expected)}\n{show.of_type("Received", received)}`
				)
			end
			return string.find(received, expected, 1, true) ~= nil, function()
				local wanted, came = line(expected), line(received)
				local text = rows(call, { { "Expected substring", wanted }, { "Received string", came } })
				return `{hint(call)}\n\n{text}`, wanted, came
			end
		end
		local passed, write = containing(call, received, expected, function(list)
			return table.find(list, expected) ~= nil
		end)
		return passed, function()
			local text, wanted, came = write()
			if not passed and type(received) == "table" and contains_equal(received, expected) then
				text ..= `\n\n{SUGGEST_EQUAL}`
			end
			return text, wanted, came
		end
	end

	function matchers.toContainEqual(call, received, expected)
		return containing(call, received, expected, contains_equal)
	end

	function matchers.toHaveLength(call, received, expected)
		local length = nil
		if type(received) == "string" or (typeof(received) == "table" and same.is_list(received)) then
			length = #received
		elseif typeof(received) == "table" then
			length = same.read(received, "length")
		end
		if type(length) ~= "number" then
			misuse(
				call,
				hint(call),
				"received value must have a length property whose value must be a number",
				show.of_type("Received", received)
			)
		end
		messages.count(call, expected)
		return length == expected, function()
			local wanted = line(expected)
			local lines = { { "Expected length", wanted }, { `Received {kind_of(received)}`, line(received) } }
			if not call.negated then
				table.insert(lines, 2, { "Received length", line(length) })
			end
			return `{hint(call)}\n\n{rows(call, lines)}`, wanted, line(length)
		end
	end

	-- `a.b[1]`: a number in brackets is the key of an array, as Luau counts.
	local function path_of(text: string): { any }
		local path = {}
		if string.sub(text, 1, 1) == "." then
			table.insert(path, "")
		end
		for before, name in string.gmatch(text, "([%.%[]?)([^%.%[%]]+)") do
			table.insert(path, if before == "[" then tonumber(name) or name else name)
		end
		return path
	end

	function matchers.toHaveProperty(call, received, expected_path, expected)
		-- `undefined` for the value asks for nothing more than the path, as on Roblox.
		local has_value = expected ~= nil
		local text = hint(call, if has_value then "path, value" else "path")
		if received == nil then
			misuse(call, text, "received value must not be nil", show.of_type("Received", received))
		elseif type(expected_path) ~= "string" and typeof(expected_path) ~= "table" then
			misuse(call, text, "expected path must be a string or array", show.of_type("Expected", expected_path))
		end
		local path = if type(expected_path) == "string" then path_of(expected_path) else expected_path
		if type(expected_path) ~= "string" and #path == 0 then
			misuse(call, text, "expected path must not be an empty array", show.of_type("Expected", expected_path))
		end

		local value = received
		local found = {}
		for _, name in path do
			local content = same.read(value, name)
			if content == nil then
				break
			end
			value = content
			table.insert(found, name)
		end
		local complete = #found == #path
		local passed = complete
		if has_value then
			local content = if complete then value else nil
			passed = same.equals(content, expected)
		end

		return passed, function()
			local shown_path, wanted, came = line(expected_path), line(expected), line(value)
			text ..= "\n\n"
			if passed then
				if not has_value then
					return `{text}Expected path: never {shown_path}\n\nReceived value: {came}`, `never {shown_path}`, came
				end
				text ..= `Expected path: {shown_path}\n\nExpected value: never {wanted}`
				if wanted ~= came then
					text ..= `\nReceived value:       {came}`
				end
				return text, `never {wanted}`, came
			end
			text ..= `Expected path: {shown_path}\n`
			if complete then
				return `{text}\n{show.difference(expected, value, "Expected value", "Received value")}`, wanted, came
			end
			local reached = if type(expected_path) == "string" and #found > 0
				then line(table.concat(found, "."))
				elseif #found == 0 then "[]"
				else line(found)
			text ..= `Received path: {reached}\n\n`
			if has_value then
				text ..= `Expected value: {wanted}\n`
			end
			return `{text}Received value: {came}`, if has_value then wanted else shown_path, came
		end
	end

	-- A text is a pattern of Luau here, as on Roblox.
	function matchers.toMatch(call, received, expected)
		if type(received) ~= "string" then
			misuse(call, hint(call), "received value must be a string", show.of_type("Received", received))
		end
		local passed
		if type(expected) == "string" then
			passed = string.find(received, expected) ~= nil
		elseif type(expected) == "table" and type(same.read(expected, "test")) == "function" then
			passed = not not expected:test(received)
		else
			misuse(
				call,
				hint(call),
				"expected value must be a string or regular expression",
				show.of_type("Expected", expected)
			)
		end
		return passed, function()
			local wanted, came = line(expected), line(received)
			return `{hint(call)}\n\n{rows(call, { { "Expected pattern", wanted }, { "Received string", came } })}`,
				wanted,
				came
		end
	end

	function matchers.toMatchObject(call, received, expected)
		if typeof(received) ~= "table" then
			misuse(call, hint(call), "received value must be a non-nil object", show.of_type("Received", received))
		elseif typeof(expected) ~= "table" then
			misuse(call, hint(call), "expected value must be a non-nil object", show.of_type("Expected", expected))
		end
		local passed = same.equals(received, expected, { same.subset })
		return equality(call, passed, expected, if passed then received else same.part(received, expected))
	end

	-- Fields under the name of the class of an instance, for show.luau.
	local function named(name: string, fields)
		local class = setmetatable({}, {
			__tostring = function()
				return name
			end,
		})
		class.__index = class
		return setmetatable(fields, class)
	end

	-- What `expected` names of an instance, and `expected` itself, in the same form.
	local function pictures(instance, expected, open)
		if
			typeof(instance) ~= "Instance"
			or typeof(expected) ~= "table"
			or show.asymmetric(expected)
			or open[expected]
		then
			return instance, expected
		end
		open[expected] = true
		local came, wanted = {}, {}
		for key, value in next, expected do
			came[key], wanted[key] = pictures(same.read(instance, key), value, open)
		end
		open[expected] = nil
		local class = tostring(instance.ClassName)
		return named(class, came), named(tostring(rawget(expected, "ClassName") or class), wanted)
	end

	function matchers.toMatchInstance(call, received, expected)
		if typeof(received) ~= "Instance" then
			misuse(call, hint(call), "received value must be a Roblox Instance", show.of_type("Received", received))
		elseif typeof(expected) ~= "table" then
			misuse(call, hint(call), "expected value must be a table", show.of_type("Expected", expected))
		end
		local passed = same.equals(received, expected, { same.instance_subset })
		if passed then
			return equality(call, passed, expected, received)
		end
		local came, wanted = pictures(received, expected, {})
		return equality(call, passed, wanted, came)
	end

	matchers.toThrow = require("./thrown").make(host)
	matchers.toThrowError = matchers.toThrow

	for name, matcher in require("./called").make(host) do
		matchers[name] = matcher
	end

	for _, name in
		{
			"toMatchSnapshot",
			"toMatchInlineSnapshot",
			"toThrowErrorMatchingSnapshot",
			"toThrowErrorMatchingInlineSnapshot",
		}
	do
		matchers[name] = function(call)
			return failure.raise(
				`{hint(call, "")}\n\n{name} is not supported: \`bloodmoon test\` has no snapshots`,
				nil,
				nil,
				call.trace
			)
		end
	end

	local current -- the state of `expect` in the test that runs
	local customs = {} -- what `expect.extend` added
	local expect = {}

	local function fresh()
		return { assertionCalls = 0, isExpectingAssertions = false, suppressedErrors = {}, expand = false }
	end
	current = fresh()

	-- The `this` of a matcher of the spec's own.
	local utils = {
		iterableEquality = function()
			return nil -- arrays, sets and maps are tables: `equals` compares them
		end,
		subsetEquality = same.subset,
		stringify = function(value)
			return line(value)
		end,
		printReceived = function(value)
			return line(value)
		end,
		printExpected = function(value)
			return line(value)
		end,
		printWithType = function(name, value, write)
			return `{if value == nil then "" else `{name} has type:  {typeof(value)}\n`}{name} has value: {write(value)}`
		end,
		printDiffOrStringify = show.difference,
		diff = function(expected, received)
			return show.difference(expected, received)
		end,
		matcherHint = messages.matcher_hint,
		matcherErrorMessage = function(text, generic, specific)
			return `{text}\n\nMatcher error: {generic}{if specific then `\n\n{specific}` else ""}`
		end,
		pluralize = messages.plural,
		highlightTrailingWhitespace = function(text)
			return text
		end,
		getLabelPrinter = function(...)
			local width = 0
			for _, label in { ... } do
				width = math.max(width, #label)
			end
			return function(label)
				return `{label}: {string.rep(" ", width - #label)}`
			end
		end,
		ensureNoExpected = function(value, name, options)
			options = options or {}
			messages.no_argument({ name = name, negated = options.isNot, promise = options.promise or "" }, value)
		end,
		ensureActualIsNumber = function(value, name, options)
			options = options or {}
			messages.number({ name = name, negated = options.isNot, promise = options.promise or "" }, "received", value)
		end,
		ensureExpectedIsNumber = function(value, name, options)
			options = options or {}
			messages.number({ name = name, negated = options.isNot, promise = options.promise or "" }, "expected", value)
		end,
		ensureExpectedIsNonNegativeInteger = function(value, name, options)
			options = options or {}
			messages.count({ name = name, negated = options.isNot, promise = options.promise or "" }, value)
		end,
		SUGGEST_TO_CONTAIN_EQUAL = SUGGEST_EQUAL,
	}
	function utils.ensureNumbers(received, expected, name, options)
		utils.ensureActualIsNumber(received, name, options)
		utils.ensureExpectedIsNumber(expected, name, options)
	end
	for _, name in { "EXPECTED_COLOR", "RECEIVED_COLOR", "INVERTED_COLOR", "BOLD_WEIGHT", "DIM_COLOR" } do
		utils[name] = function(text)
			return text -- the command colors the message, not the matcher
		end
	end

	local function context(negated: boolean, promise: string)
		local this = table.clone(current)
		this.isNot = negated
		this.isNever = negated -- the declarations of @rbxts/jest-globals call it so
		this.promise = promise
		this.utils = utils
		this.equals = function(a, b, testers)
			return same.equals(a, b, testers)
		end
		return this
	end

	local function run_custom(matcher, this, received, ...)
		local result = matcher(this, received, ...)
		local message = if type(result) == "table" then result.message else nil
		if
			type(result) ~= "table"
			or type(result.pass) ~= "boolean"
			or (message ~= nil and type(message) ~= "string" and type(message) ~= "function")
		then
			error(
				"Unexpected return from a matcher function.\n"
					.. "Matcher functions should return an object in the following format:\n"
					.. `  \{message?: string | function, pass: boolean}\n{line(result)} was returned`,
				0
			)
		end
		return result.pass,
			function()
				local text = if type(message) == "function" then message() else message
				return text or "No message was specified for this matcher."
			end
	end

	local function run(call, received, ...)
		local custom = customs[call.name]
		local passed, write
		local quiet = false
		if custom then
			local this = context(call.negated, call.promise)
			function this.dontThrow()
				quiet = true
			end
			passed, write = run_custom(custom, this, received, ...)
		else
			passed, write = matchers[call.name](call, received, ...)
		end
		current.assertionCalls += 1
		if passed == call.negated then
			local message, expected, came = write()
			local problem = failure.new(message, expected, came, call.trace)
			if quiet then
				table.insert(current.suppressedErrors, problem)
			else
				error(problem, 0)
			end
		end
	end

	-- `resolves` and `rejects`: the matcher runs when the promise settles, and its failure rejects the
	-- promise that the spec awaits. The place of the call is taken now, since it is gone by then.
	local function run_later(call, actual, ...)
		call.trace = debug.traceback()
		local arguments, count = { ... }, select("#", ...)
		local rejects = call.promise == "rejects"
		local promise = if rejects and type(actual) == "function" then actual() else actual
		if type(promise) ~= "table" or type(same.read(promise, "andThen")) ~= "function" then
			misuse(
				call,
				hint(call, ""),
				`received value must be a promise{if rejects then " or a function returning a promise" else ""}`,
				show.of_type("Received", promise)
			)
		end
		local function settled(value)
			return run(call, value, unpack(arguments, 1, count))
		end
		local function unexpected(text: string)
			return function(value)
				failure.raise(`{hint(call, "")}\n\n{text} value: {line(value)}`, nil, nil, call.trace)
			end
		end
		if rejects then
			return promise:andThen(
				unexpected("Received promise resolved instead of rejected\nResolved to"),
				settled
			)
		end
		return promise:andThen(
			settled,
			unexpected("Received promise rejected instead of resolved\nRejected to")
		)
	end

	-- What `expect(x)` gives. Specs make thousands of them, so a matcher is only bound when it is asked for.
	local expectation = {}

	local function new(actual, negated: boolean, promise: string)
		return setmetatable({ [expectation] = { actual = actual, negated = negated, promise = promise } }, expectation)
	end

	function expectation.__index(self, name)
		local about = rawget(self, expectation)
		if (name == "never" or name == "not") and not about.negated then
			return new(about.actual, true, about.promise)
		elseif (name == "resolves" or name == "rejects") and about.promise == "" and not about.negated then
			return new(about.actual, false, name)
		elseif not customs[name] and not matchers[name] then
			error(`expect(...).{tostring(name)} is not a matcher of Jest, nor one that expect.extend added`, 2)
		end
		return either(self, function(...)
			local call = { name = name, negated = about.negated, promise = about.promise }
			if about.promise ~= "" then
				return run_later(call, about.actual, ...)
			end
			return run(call, about.actual, ...)
		end)
	end

	function expectation.__tostring()
		return "expect(...)"
	end

	for name, matcher in asymmetric.matchers do
		expect[name] = matcher
	end

	function expect.extend(added)
		for name, matcher in added do
			if type(matcher) ~= "function" then
				error(
					`expect.extend: \`{tostring(name)}\` is not a valid matcher. Must be a function, is "{typeof(matcher)}"`,
					0
				)
			end
			customs[name] = matcher
			-- It also stands inside an expected value: `toEqual({ a: expect.toBeEven() })`.
			local function inside(owner, inverse: boolean)
				owner[name] = either(owner, function(...)
					return asymmetric.custom(name, function(other, sample)
						return (run_custom(matcher, context(inverse, ""), other, unpack(sample, 1, sample.n)))
					end, inverse, table.pack(...))
				end)
			end
			inside(expect, false)
			inside(expect.never, true)
		end
	end

	function expect.assertions(count: number)
		current.expectedAssertionsNumber = count
		current.expected_at = debug.traceback()
	end

	function expect.hasAssertions()
		current.isExpectingAssertions = true
		current.expected_at = debug.traceback()
	end

	function expect.getState()
		return current
	end

	function expect.setState(changes)
		for key, value in changes do
			current[key] = value
		end
	end

	function expect.addSnapshotSerializer()
		error("expect.addSnapshotSerializer is not supported: `bloodmoon test` has no snapshots", 0)
	end

	for _, owner in { expect, expect.never } do
		for name, value in owner do
			if type(value) == "function" then
				owner[name] = either(owner, value)
			end
		end
	end

	setmetatable(expect, {
		__call = function(_, ...)
			if select("#", ...) > 1 then
				error("Expect takes at most one argument.", 0)
			end
			return new((...), false, "")
		end,
		__index = function(_, name)
			error(`expect.{tostring(name)} is not a function of Jest, nor a matcher that expect.extend added`, 2)
		end,
	})

	local function begin(name: string?)
		current = fresh()
		current.currentTestName = name
	end

	local function finish()
		local state = current
		current = fresh()
		local problems = state.suppressedErrors
		local calls, wanted = state.assertionCalls, state.expectedAssertionsNumber
		if wanted and calls ~= wanted then
			table.insert(
				problems,
				failure.new(
					`expect.assertions({wanted})\n\nExpected {messages.plural("assertion", wanted)} to be called `
						.. `but received {messages.plural("assertion call", calls)}.`,
					tostring(wanted),
					tostring(calls),
					state.expected_at
				)
			)
		end
		if state.isExpectingAssertions and calls == 0 then
			table.insert(
				problems,
				failure.new(
					"expect.hasAssertions()\n\nExpected at least one assertion to be called but received none.",
					"at least one",
					"none",
					state.expected_at
				)
			)
		end
		return problems
	end

	return { expect = expect, begin = begin, finish = finish }
end

return { make = make }
