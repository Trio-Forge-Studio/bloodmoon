local matching = require("./matching")
local host, class, fails, raises = matching.host, matching.class, matching.fails, matching.raises
local made = require("../expect").make(host)
local expect = made.expect

local Foo = class("Foo")
local Bar = class("Bar", Foo)
local Other = class("Other")

local tests = {}

function tests.both_ways_to_call()
	expect(4).toBe(4)
	expect(4):toBe(4)
	expect(4).never.toBe(5)
	expect(4).never:toBe(5)
	expect(4)["not"].toBe(5)
	expect:assertions(1)
	made.begin()
	fails(function()
		expect(4):toBe(5)
	end, "expect(received).toBe(expected)\n\nExpected: 5\nReceived: 4")
end

function tests.a_failure_says_both_values()
	local problem = fails(function()
		expect(5).toBe(4)
	end, "expect(received).toBe(expected)\n\nExpected: 4\nReceived: 5")
	assert(problem.expected == "4" and problem.received == "5")
	assert(string.find(problem.trace, "expect_tests"), problem.trace)
	assert(tostring(problem) == problem.message)
end

function tests.unknown_matchers()
	raises(function()
		expect(1).toBeOdd()
	end, "expect(...).toBeOdd is not a matcher")
	raises(function()
		expect.something()
	end, "expect.something is not a function")
	raises(function()
		expect(1, 2)
	end, "Expect takes at most one argument.")
end

function tests.to_be()
	expect(nil).toBe(nil)
	expect(0 / 0).toBe(0 / 0)
	expect(host.vector(1, 2)).toBe(host.vector(1, 2))
	local shared = {}
	expect(shared).toBe(shared)
	fails(function()
		expect(4).never.toBe(4)
	end, "expect(received).never.toBe(expected)\n\nExpected: never 4")
	fails(function()
		expect(0).toBe(-0)
	end, "expect(received).toBe(expected)\n\nExpected: -0\nReceived: 0")
	fails(
		function()
			expect({ 1 }).toBe({ 1 })
		end,
		'expect(received).toBe(expected)\n\nIf it should pass with deep equality, replace "toBe" with "toEqual"\n\n'
			.. "Expected: [1]\nReceived: serializes to the same string"
	)
	fails(function()
		expect("a").toBe(nil)
	end, 'expect(received).toBe(expected)\n\nExpected: nil\nReceived: "a"')
end

function tests.to_equal()
	expect({ a = { 1, 2 } }).toEqual({ a = { 1, 2 } })
	expect({ 1, nil, 3 }).toEqual({ 1, nil, 3 })
	expect(Foo.new({ a = 1 })).toEqual({ a = 1 })
	expect({ [1] = true }).toEqual({ [1] = true })
	expect({}).toEqual({})
	expect({ host.vector(1, 2) }).toEqual({ host.vector(1, 2) })
	expect({ 0 / 0 }).toEqual({ 0 / 0 })
	expect({ a = 1 }).never.toEqual({ a = 1, b = 2 })
	expect({ a = 1, b = 2 }).never.toEqual({ a = 1 })
	expect({ 1 }).never.toEqual({ 1, 2 })
	expect({ 1 }).never.toEqual("1")
	expect({ host.vector(1, 2) }).never.toEqual({ host.vector(1, 3) })
	-- An instance is itself, whatever its properties.
	expect(host.instance("Part", {})).never.toEqual(host.instance("Part", {}))
	fails(function()
		expect({ a = 1 }).toEqual({ a = 2 })
	end, 'expect(received).toEqual(expected)\n\n- Expected  - 1\n+ Received  + 1\n\n  {\n-   "a": 2,\n+   "a": 1,\n  }')
	fails(function()
		expect({ a = 1 }).never.toEqual({ a = 1 })
	end, 'expect(received).never.toEqual(expected)\n\nExpected: never {"a": 1}')
	fails(
		function()
			expect({ a = 1 }).never.toEqual({ a = expect.any("number") })
		end,
		'expect(received).never.toEqual(expected)\n\nExpected: never {"a": Any<number>}\nReceived:       {"a": 1}'
	)
end

function tests.to_equal_in_cycles()
	local function cycle()
		local value = { name = "a", child = {} }
		value.child.parent = value
		return value
	end
	expect(cycle()).toEqual(cycle())
	local other = cycle()
	other.child.parent = { name = "a", child = {} }
	expect(cycle()).never.toEqual(other)
	local shared = { 1 }
	expect({ shared, shared }).toEqual({ { 1 }, { 1 } })
	expect({ { 1 }, { 1 } }).toEqual({ shared, shared })
end

function tests.to_strict_equal()
	expect(Foo.new({ a = 1 })).toStrictEqual(Foo.new({ a = 1 }))
	expect({ Foo.new() }).never.toStrictEqual({ Bar.new() })
	expect({ a = 1 }).toStrictEqual({ a = 1 })
	fails(function()
		expect({ a = 1 }).toStrictEqual(Foo.new({ a = 1 }))
	end, "expect(received).toStrictEqual(expected)\n\n- Expected  - 1\n+ Received  + 1\n\n- Foo {\n+ {\n    \"a\": 1,\n  }")
	fails(function()
		expect({ 1 }).never.toStrictEqual({ 1 })
	end, "expect(received).never.toStrictEqual(expected)\n\nExpected: never [1]")
end

function tests.states()
	expect(1).toBeDefined()
	expect(nil).never.toBeDefined()
	expect(nil).toBeUndefined()
	expect(nil).toBeNil()
	expect(nil).toBeNull()
	expect(false).never.toBeNil()
	expect(0).toBeTruthy()
	expect("").toBeTruthy()
	expect(false).toBeFalsy()
	expect(nil).toBeFalsy()
	expect(0 / 0).toBeNaN()
	expect(1).never.toBeNaN()
	expect("a").never.toBeNaN()
	fails(function()
		expect(nil).toBeDefined()
	end, "expect(received).toBeDefined()\n\nReceived: nil")
	fails(function()
		expect(1).never.toBeDefined()
	end, "expect(received).never.toBeDefined()\n\nReceived: 1")
	fails(function()
		expect(1).toBeUndefined()
	end, "expect(received).toBeUndefined()\n\nReceived: 1")
	fails(function()
		expect(1).toBeNull()
	end, "expect(received).toBeNull()\n\nReceived: 1")
	fails(function()
		expect(nil).never.toBeNil()
	end, "expect(received).never.toBeNil()\n\nReceived: nil")
	fails(function()
		expect(false).toBeTruthy()
	end, "expect(received).toBeTruthy()\n\nReceived: false")
	fails(function()
		expect(1).toBeFalsy()
	end, "expect(received).toBeFalsy()\n\nReceived: 1")
	fails(function()
		expect(1).toBeNaN()
	end, "expect(received).toBeNaN()\n\nReceived: 1")
	fails(
		function()
			expect(1).toBeNil(2)
		end,
		"expect(received).toBeNil()\n\nMatcher error: this matcher must not have an expected argument\n\n"
			.. "Expected has type:  number\nExpected has value: 2"
	)
end

function tests.comparisons()
	expect(3).toBeGreaterThan(2)
	expect(3).never.toBeGreaterThan(3)
	expect(3).toBeGreaterThanOrEqual(3)
	expect(3).never.toBeGreaterThanOrEqual(4)
	expect(3).toBeLessThan(4)
	expect(3).never.toBeLessThan(3)
	expect(3).toBeLessThanOrEqual(3)
	expect(3).never.toBeLessThanOrEqual(2)
	fails(function()
		expect(3).toBeGreaterThan(5)
	end, "expect(received).toBeGreaterThan(expected)\n\nExpected: > 5\nReceived:   3")
	fails(function()
		expect(3).toBeGreaterThanOrEqual(5)
	end, "expect(received).toBeGreaterThanOrEqual(expected)\n\nExpected: >= 5\nReceived:    3")
	fails(function()
		expect(3).toBeLessThan(1)
	end, "expect(received).toBeLessThan(expected)\n\nExpected: < 1\nReceived:   3")
	fails(function()
		expect(3).never.toBeLessThanOrEqual(5)
	end, "expect(received).never.toBeLessThanOrEqual(expected)\n\nExpected: never <= 5\nReceived:          3")
	fails(
		function()
			expect("3").toBeLessThan(5)
		end,
		"expect(received).toBeLessThan(expected)\n\nMatcher error: received value must be a number\n\n"
			.. 'Received has type:  string\nReceived has value: "3"'
	)
	fails(
		function()
			expect(3).never.toBeLessThan(nil)
		end,
		"expect(received).never.toBeLessThan(expected)\n\nMatcher error: expected value must be a number\n\n"
			.. "Expected has value: nil"
	)
end

function tests.to_be_close_to()
	expect(0.1 + 0.2).toBeCloseTo(0.3)
	expect(1).toBeCloseTo(1.4, 0)
	expect(math.huge).toBeCloseTo(math.huge)
	expect(1).never.toBeCloseTo(1.01)
	fails(
		function()
			expect(1).toBeCloseTo(1.5)
		end,
		"expect(received).toBeCloseTo(expected)\n\nExpected: 1.5\nReceived: 1\n\n"
			.. "Expected precision:    2\nExpected difference: < 0.005\nReceived difference:   0.5"
	)
	fails(
		function()
			expect(1).never.toBeCloseTo(1.25, 0)
		end,
		"expect(received).never.toBeCloseTo(expected, precision)\n\nExpected: never 1.25\nReceived:       1\n\n"
			.. "Expected precision:          0\nExpected difference: never < 0.5\nReceived difference:         0.25"
	)
	fails(
		function()
			expect(1).never.toBeCloseTo(1)
		end,
		"expect(received).never.toBeCloseTo(expected)\n\nExpected: never 1\n\n"
			.. "Expected precision:          2\nExpected difference: never < 0.005\nReceived difference:         0"
	)
end

function tests.to_be_instance_of()
	expect(Foo.new()).toBeInstanceOf(Foo)
	expect(Bar.new()).toBeInstanceOf(Foo)
	expect(Foo.new()).never.toBeInstanceOf(Bar)
	expect({}).never.toBeInstanceOf(Foo)
	expect(1).never.toBeInstanceOf(Foo)
	fails(function()
		expect(Other.new()).toBeInstanceOf(Foo)
	end, "expect(received).toBeInstanceOf(expected)\n\nExpected constructor: Foo\nReceived constructor: Other")
	fails(
		function()
			expect(1).toBeInstanceOf(Foo)
		end,
		"expect(received).toBeInstanceOf(expected)\n\nExpected constructor: Foo\n\n"
			.. "Received value has no prototype\nReceived value: 1"
	)
	fails(
		function()
			expect(Bar.new()).never.toBeInstanceOf(Foo)
		end,
		"expect(received).never.toBeInstanceOf(expected)\n\nExpected constructor: never Foo\n"
			.. "Received constructor:       Bar extends Foo"
	)
	fails(
		function()
			expect(1).toBeInstanceOf("Foo")
		end,
		"expect(received).toBeInstanceOf(expected)\n\nMatcher error: expected value must be a class\n\n"
			.. 'Expected has type:  string\nExpected has value: "Foo"'
	)
end

function tests.to_contain()
	expect({ 1, 2 }).toContain(2)
	expect("a.c").toContain(".")
	expect("abc").never.toContain(".")
	expect({ 1 }).never.toContain(2)
	fails(function()
		expect({ 1, 2 }).toContain(3)
	end, "expect(received).toContain(expected)\n\nExpected value: 3\nReceived array: [1, 2]")
	fails(function()
		expect({ 1, 2 }).never.toContain(2)
	end, "expect(received).never.toContain(expected)\n\nExpected value: never 2\nReceived array:       [1, 2]")
	fails(
		function()
			expect({ { 1 } }).toContain({ 1 })
		end,
		"expect(received).toContain(expected)\n\nExpected value: [1]\nReceived array: [[1]]\n\n"
			.. "Looks like you wanted to test for object/array equality with the stricter `toContain` matcher. "
			.. "You probably need to use `toContainEqual` instead."
	)
	fails(function()
		expect("abc").toContain("d")
	end, 'expect(received).toContain(expected)\n\nExpected substring: "d"\nReceived string:    "abc"')
	fails(function()
		expect("abc").never.toContain("b")
	end, 'expect(received).never.toContain(expected)\n\nExpected substring: never "b"\nReceived string:          "abc"')
	fails(
		function()
			expect(nil).toContain("b")
		end,
		"expect(received).toContain(expected)\n\nMatcher error: received value must not be nil\n\n"
			.. "Received has value: nil"
	)
	fails(
		function()
			expect("1").toContain(1)
		end,
		"expect(received).toContain(expected)\n\n"
			.. "Matcher error: expected value must be a string if received value is a string\n\n"
			.. 'Expected has type:  number\nExpected has value: 1\nReceived has type:  string\nReceived has value: "1"'
	)
end

function tests.to_contain_equal()
	expect({ { 1 }, { 2 } }).toContainEqual({ 2 })
	expect({ { 1 } }).never.toContainEqual({ 2 })
	fails(function()
		expect({ { 1 } }).toContainEqual({ 2 })
	end, "expect(received).toContainEqual(expected)\n\nExpected value: [2]\nReceived array: [[1]]")
	fails(function()
		expect({ { 1 } }).never.toContainEqual({ 1 })
	end, "expect(received).never.toContainEqual(expected)\n\nExpected value: never [1]\nReceived array:       [[1]]")
end

function tests.to_have_length()
	expect({ 1, 2 }).toHaveLength(2)
	expect({}).toHaveLength(0)
	expect("abc").toHaveLength(3)
	expect({ length = 4 }).toHaveLength(4)
	expect({ 1 }).never.toHaveLength(2)
	fails(
		function()
			expect({ 1, 2, 3 }).toHaveLength(2)
		end,
		"expect(received).toHaveLength(expected)\n\nExpected length: 2\nReceived length: 3\nReceived array:  [1, 2, 3]"
	)
	fails(function()
		expect("ab").never.toHaveLength(2)
	end, 'expect(received).never.toHaveLength(expected)\n\nExpected length: never 2\nReceived string:       "ab"')
	fails(
		function()
			expect({ a = 1 }).toHaveLength(1)
		end,
		"expect(received).toHaveLength(expected)\n\n"
			.. "Matcher error: received value must have a length property whose value must be a number\n\n"
			.. 'Received has type:  table\nReceived has value: {"a": 1}'
	)
	fails(
		function()
			expect({}).toHaveLength(-1)
		end,
		"expect(received).toHaveLength(expected)\n\nMatcher error: expected value must be a non-negative integer\n\n"
			.. "Expected has type:  number\nExpected has value: -1"
	)
end

function tests.to_have_property()
	local value = { a = { b = { 5, { c = false } } } }
	expect(value).toHaveProperty("a.b")
	expect(value).toHaveProperty("a.b[1]", 5)
	expect(value).toHaveProperty("a.b[2].c", false)
	expect(value).toHaveProperty({ "a", "b", 2 }, { c = false })
	expect(value).toHaveProperty("a", nil)
	expect(value).never.toHaveProperty("a.x")
	expect(value).never.toHaveProperty("a.b[1].x")
	expect(value).never.toHaveProperty("a.b[1]", 6)
	expect(Foo.new()).toHaveProperty("new")
	fails(
		function()
			expect(value).toHaveProperty("a.b[1]", 6)
		end,
		"expect(received).toHaveProperty(path, value)\n\n"
			.. 'Expected path: "a.b[1]"\n\nExpected value: 6\nReceived value: 5'
	)
	fails(
		function()
			expect({ a = { b = 1 } }).toHaveProperty("a.x.y", 6)
		end,
		"expect(received).toHaveProperty(path, value)\n\n"
			.. 'Expected path: "a.x.y"\nReceived path: "a"\n\nExpected value: 6\nReceived value: {"b": 1}'
	)
	fails(
		function()
			expect({ a = 1 }).toHaveProperty({ "x" })
		end,
		'expect(received).toHaveProperty(path)\n\nExpected path: ["x"]\nReceived path: []\n\nReceived value: {"a": 1}'
	)
	fails(function()
		expect({ a = 1 }).never.toHaveProperty("a")
	end, 'expect(received).never.toHaveProperty(path)\n\nExpected path: never "a"\n\nReceived value: 1')
	fails(function()
		expect({ a = 1 }).never.toHaveProperty("a", 1)
	end, 'expect(received).never.toHaveProperty(path, value)\n\nExpected path: "a"\n\nExpected value: never 1')
	fails(
		function()
			expect({}).toHaveProperty({})
		end,
		"expect(received).toHaveProperty(path)\n\nMatcher error: expected path must not be an empty array\n\n"
			.. "Expected has type:  table\nExpected has value: {}"
	)
end

function tests.to_match()
	expect("room 12").toMatch("%d+")
	expect("room").never.toMatch("%d+")
	expect("room").toMatch({
		test = function(_, text)
			return text == "room"
		end,
	})
	fails(function()
		expect("room").toMatch("%d+")
	end, 'expect(received).toMatch(expected)\n\nExpected pattern: "%d+"\nReceived string:  "room"')
	fails(function()
		expect("room").never.toMatch("o+")
	end, 'expect(received).never.toMatch(expected)\n\nExpected pattern: never "o+"\nReceived string:        "room"')
	fails(
		function()
			expect(1).toMatch("a")
		end,
		"expect(received).toMatch(expected)\n\nMatcher error: received value must be a string\n\n"
			.. "Received has type:  number\nReceived has value: 1"
	)
end

function tests.to_match_object()
	expect({ a = 1, b = { c = 2, d = 3 } }).toMatchObject({ b = { c = 2 } })
	expect({ { a = 1, b = 2 } }).toMatchObject({ { a = 1 } })
	expect({ a = { 1, 2 } }).never.toMatchObject({ a = { 1 } })
	expect({ a = 1 }).never.toMatchObject({ b = 1 })
	expect({ a = 1 }).toMatchObject({ a = expect.any("number") })
	expect(Foo.new({ a = 1 })).toMatchObject({ a = 1 })
	fails(
		function()
			expect({ a = 1, b = { c = 2, d = 3 }, e = 5 }).toMatchObject({ b = { c = 4 } })
		end,
		"expect(received).toMatchObject(expected)\n\n- Expected  - 1\n+ Received  + 1\n\n"
			.. '  {\n    "b": {\n-     "c": 4,\n+     "c": 2,\n    },\n  }'
	)
	fails(
		function()
			expect({ a = 1, b = 2 }).never.toMatchObject({ a = 1 })
		end,
		'expect(received).never.toMatchObject(expected)\n\nExpected: never {"a": 1}\nReceived:       {"a": 1, "b": 2}'
	)
	fails(
		function()
			expect(1).toMatchObject({})
		end,
		"expect(received).toMatchObject(expected)\n\nMatcher error: received value must be a non-nil object\n\n"
			.. "Received has type:  number\nReceived has value: 1"
	)
end

function tests.to_match_object_in_cycles()
	local received, expected = { a = 1 }, { a = 1 }
	received.self = received
	expected.self = expected
	expect(received).toMatchObject(expected)
end

function tests.to_match_instance()
	local handle = host.instance("Part", { Name = "Handle", Size = 2 })
	local tool = host.instance("Tool", { Handle = handle, Enabled = true })
	expect(tool).toMatchInstance({ ClassName = "Tool", Handle = { Size = 2 } })
	expect(tool).toMatchInstance({ Name = expect.stringContaining("oo") })
	expect(tool).never.toMatchInstance({ Missing = 1 })
	fails(
		function()
			expect(tool).toMatchInstance({ ClassName = "Tool", Handle = { Size = 3 } })
		end,
		"expect(received).toMatchInstance(expected)\n\n- Expected  - 1\n+ Received  + 1\n\n"
			.. '  Tool {\n    "ClassName": "Tool",\n    "Handle": Part {\n-     "Size": 3,\n+     "Size": 2,\n    },\n  }'
	)
	fails(function()
		expect(tool).never.toMatchInstance({ Enabled = true })
	end, 'expect(received).never.toMatchInstance(expected)\n\nExpected: never {"Enabled": true}\nReceived:       "Tool" [Tool]')
	fails(
		function()
			expect({}).toMatchInstance({})
		end,
		"expect(received).toMatchInstance(expected)\n\nMatcher error: received value must be a Roblox Instance\n\n"
			.. "Received has type:  table\nReceived has value: {}"
	)
end

local function thrower(value, level: number?)
	return function()
		error(value, level or 0)
	end
end

local function silent() end

function tests.to_throw()
	expect(thrower("boom")).toThrow()
	expect(thrower(nil)).toThrow()
	expect(silent).never.toThrow()
	expect(thrower("boom")).toThrowError()
	fails(function()
		expect(silent).toThrow()
	end, "expect(received).toThrow()\n\nReceived function did not throw")
	fails(function()
		expect(thrower("boom")).never.toThrow()
	end, 'expect(received).never.toThrow()\n\nThrown value: "boom"')
	fails(function()
		expect(thrower(Foo.new({ message = "boom" }))).never.toThrow()
	end, 'expect(received).never.toThrow()\n\nError message: "boom"')
	fails(function()
		expect(thrower({ name = "E", message = "boom", stack = "" })).never.toThrow()
	end, 'expect(received).never.toThrow()\n\nError name:    "E"\nError message: "boom"')
	fails(
		function()
			expect(1).toThrow()
		end,
		"expect(received).toThrow()\n\nMatcher error: received value must be a function\n\n"
			.. "Received has type:  number\nReceived has value: 1"
	)
end

function tests.to_throw_leaves_out_the_place()
	local ok, message = pcall(function()
		expect(thrower("boom", 1)).never.toThrow()
	end)
	assert(not ok)
	assert(
		string.match(message.message, '^expect%(received%)%.never%.toThrow%(%)\n\nThrown value: "boom"\n\n      at .*expect_tests%.luau:%d+$'),
		message.message
	)
	-- A `throw` leaves the place out, so it is that of the trace.
	ok, message = pcall(function()
		expect(thrower("boom", 0)).never.toThrow()
	end)
	assert(not ok and string.match(message.message, '"boom"\n\n      at .*expect_tests%.luau:%d+$'), message.message)
	local parted = require("../thrown").parted
	local function is(text: string, message: string, place: string?)
		local a, b = parted(text)
		assert(a == message and b == place, `{a} | {b}`)
	end
	is("ReplicatedStorage.TS.a:12: boom", "boom", "ReplicatedStorage.TS.a:12")
	is("C:\\a\\b.luau:12: boom\nmore", "boom\nmore", "C:\\a\\b.luau:12")
	is("/home/a b/c.luau:1: x", "x", "/home/a b/c.luau:1")
	is('[string "a b"]:3: x', "x", '[string "a b"]:3')
	is("12:30: too late", "12:30: too late")
	is("at 12:30: too late", "at 12:30: too late")
end

function tests.to_throw_a_text()
	expect(thrower("it went boom.")).toThrow("boom.")
	expect(thrower("a", 1)).toThrow("a")
	expect(thrower(Foo.new({ message = "boom" }))).toThrow("boo")
	expect(thrower("boom")).never.toThrow("b..m")
	expect(silent).never.toThrow("boom")
	fails(function()
		expect(thrower("bang")).toThrow("boom")
	end, 'expect(received).toThrow(expected)\n\nExpected substring: "boom"\nReceived value:     "bang"')
	fails(function()
		expect(thrower(Foo.new({ message = "bang" }))).toThrow("boom")
	end, 'expect(received).toThrow(expected)\n\nExpected substring: "boom"\nReceived message:   "bang"')
	fails(function()
		expect(thrower("boom")).never.toThrow("boom")
	end, 'expect(received).never.toThrow(expected)\n\nExpected substring: never "boom"\nReceived value:           "boom"')
	fails(function()
		expect(silent).toThrow("boom")
	end, 'expect(received).toThrow(expected)\n\nExpected substring: "boom"\n\nReceived function did not throw')
	fails(
		function()
			expect(silent).toThrow(1)
		end,
		"expect(received).toThrow(expected)\n\n"
			.. "Matcher error: expected value must be a string or regular expression or class or error\n\n"
			.. "Expected has type:  number\nExpected has value: 1"
	)
end

function tests.to_throw_a_pattern()
	local pattern = setmetatable({
		test = function(_, text)
			return string.find(text, "^b.*m$") ~= nil
		end,
		exec = function() end,
	}, {
		__tostring = function()
			return "/^b.*m$/"
		end,
	})
	expect(thrower("boom")).toThrow(pattern)
	expect(thrower("bang")).never.toThrow(pattern)
	fails(function()
		expect(thrower("bang")).toThrow(pattern)
	end, 'expect(received).toThrow(expected)\n\nExpected pattern: /^b.*m$/\nReceived value:   "bang"')
end

function tests.to_throw_a_class()
	expect(thrower(Foo.new())).toThrow(Foo)
	expect(thrower(Bar.new())).toThrow(Foo)
	expect(thrower(Foo.new())).never.toThrow(Bar)
	expect(thrower("Foo")).never.toThrow(Foo)
	fails(
		function()
			expect(thrower(Other.new({ message = "x" }))).toThrow(Foo)
		end,
		"expect(received).toThrow(expected)\n\nExpected constructor: Foo\nReceived constructor: Other\n\n"
			.. 'Received message: "x"'
	)
	fails(function()
		expect(thrower("x")).toThrow(Foo)
	end, 'expect(received).toThrow(expected)\n\nExpected constructor: Foo\n\nReceived value:   "x"')
	fails(
		function()
			expect(thrower(Bar.new({ message = "x" }))).never.toThrow(Foo)
		end,
		"expect(received).never.toThrow(expected)\n\nExpected constructor: never Foo\n"
			.. 'Received constructor:       Bar extends Foo\n\nReceived message: "x"'
	)
	fails(function()
		expect(silent).toThrow(Foo)
	end, "expect(received).toThrow(expected)\n\nExpected constructor: Foo\n\nReceived function did not throw")
end

function tests.to_throw_an_error()
	expect(thrower(Foo.new({ message = "a" }))).toThrow(Foo.new({ message = "a" }))
	expect(thrower("a")).toThrow({ message = "a" })
	expect(thrower("ab")).never.toThrow({ message = "a" })
	fails(function()
		expect(thrower(Foo.new({ message = "b" }))).toThrow({ message = "a" })
	end, 'expect(received).toThrow(expected)\n\nExpected message: "a"\nReceived message: "b"')
	fails(function()
		expect(thrower("b")).toThrow({ message = "a" })
	end, 'expect(received).toThrow(expected)\n\nExpected message: "a"\nReceived value:   "b"')
	fails(function()
		expect(thrower("a")).never.toThrow({ message = "a" })
	end, 'expect(received).never.toThrow(expected)\n\nExpected message: never "a"\nReceived value:         "a"')
	fails(function()
		expect(silent).toThrow({ message = "a" })
	end, 'expect(received).toThrow(expected)\n\nExpected message: "a"\n\nReceived function did not throw')
end

function tests.to_throw_what_a_matcher_accepts()
	expect(thrower({ code = 4 })).toThrow(expect.objectContaining({ code = 4 }))
	fails(
		function()
			expect(thrower({ code = 4 })).toThrow(expect.objectContaining({ code = 5 }))
		end,
		'expect(received).toThrow(expected)\n\nExpected asymmetric matcher: ObjectContaining {"code": 5}\n\n'
			.. 'Received value:   {"code": 4}'
	)
end

function tests.resolves()
	local promise = matching.promise
	assert(expect(promise("Resolved", 1)).resolves.toBe(1).state == "Resolved")
	assert(expect(promise("Resolved", 1)).resolves.never.toBe(2).state == "Resolved")
	assert(expect(promise("Resolved", 1)).resolves:toBe(1).state == "Resolved")
	local failed = expect(promise("Resolved", 1)).resolves.toBe(2)
	assert(failed.state == "Rejected")
	assert(failed.value.message == "expect(received).resolves.toBe(expected)\n\nExpected: 2\nReceived: 1")
	assert(string.find(failed.value.trace, "expect_tests"))
	failed = expect(promise("Rejected", "no")).resolves.toBe(2)
	assert(
		failed.value.message
			== 'expect(received).resolves.toBe()\n\nReceived promise rejected instead of resolved\nRejected to value: "no"',
		failed.value.message
	)
	fails(
		function()
			expect(1).resolves.toBe(1)
		end,
		"expect(received).resolves.toBe()\n\nMatcher error: received value must be a promise\n\n"
			.. "Received has type:  number\nReceived has value: 1"
	)
end

function tests.rejects()
	local promise = matching.promise
	assert(expect(promise("Rejected", "no")).rejects.toBe("no").state == "Resolved")
	assert(expect(promise("Rejected", "a.b:4: no way")).rejects.toThrow("no").state == "Resolved")
	assert(expect(promise("Rejected", Foo.new())).rejects.toThrow(Foo).state == "Resolved")
	assert(expect(function()
		return promise("Rejected", 1)
	end).rejects.toBe(1).state == "Resolved")
	local failed = expect(promise("Rejected", "yes")).rejects.toThrow("no")
	assert(
		failed.value.message
			== 'expect(received).rejects.toThrow(expected)\n\nExpected substring: "no"\nReceived value:     "yes"',
		failed.value.message
	)
	failed = expect(promise("Resolved", 1)).rejects.never.toThrow()
	assert(
		failed.value.message
			== "expect(received).rejects.never.toThrow()\n\n"
				.. "Received promise resolved instead of rejected\nResolved to value: 1",
		failed.value.message
	)
end

function tests.asymmetric_matchers()
	expect({ a = 1, b = "x", c = Bar.new(), d = print }).toEqual({
		a = expect.anything(),
		b = expect.any("string"),
		c = expect.any(Foo),
		d = expect.callable(),
	})
	expect(nil).toEqual(expect.nothing())
	expect(nil).never.toEqual(expect.anything())
	expect(host.vector(1, 2)).toEqual(expect.any("Vector2"))
	expect({ 1, 2, 3 }).toEqual(expect.arrayContaining({ 3, 1 }))
	expect({ 1, 2 }).toEqual(expect.never.arrayContaining({ 3 }))
	expect({ a = 1, b = 2 }).toEqual(expect.objectContaining({ a = 1 }))
	expect({ a = 1 }).toEqual(expect.never.objectContaining({ a = 2 }))
	expect({ a = 1 }).never.toEqual(expect.objectContaining({ b = 2 }))
	expect("abc").toEqual(expect.stringContaining("b"))
	expect("abc").toEqual(expect.never.stringContaining("."))
	expect("a1").toEqual(expect.stringMatching("%d"))
	expect("a").toEqual(expect.never.stringMatching("%d"))
	expect(1).never.toEqual(expect.stringMatching("%d"))
	expect(1).toEqual(expect.never.callable())
	expect(1.001).toEqual(expect.closeTo(1))
	expect("abc"):toEqual(expect:stringContaining("b"))
	expect({ asymmetricMatch = function(_, other)
		return other == 5
	end }).toEqual(5)
	raises(function()
		expect.any(nil)
	end, "any() expects to be passed a typename string or a prototype class.")
	raises(function()
		expect.stringContaining(1)
	end, "Expected is not a String")
	raises(function()
		expect.arrayContaining({ a = 1 })
	end, "You must provide an array to ArrayContaining, not 'table'.")
end

function tests.asymmetric_matchers_in_messages()
	fails(
		function()
			expect({ a = 1 }).toEqual({
				a = expect.anything(),
				b = expect.never.arrayContaining({ 1 }),
				c = expect.stringContaining("x"),
				d = expect.closeTo(1, 1),
				e = expect.any(Foo),
				f = expect.never.callable(),
			})
		end,
		"expect(received).toEqual(expected)\n\n- Expected  - 7\n+ Received  + 0\n\n"
			.. '  {\n    "a": Anything,\n-   "b": ArrayNotContaining [\n-     1,\n-   ],\n-   "c": StringContaining "x",\n'
			.. '-   "d": NumberCloseTo 1 (1 digit),\n-   "e": Any<Foo>,\n-   "f": Not Callable,\n  }'
	)
end

function tests.extend()
	local own = require("../expect").make(host)
	local expect = own.expect
	own.begin("a test")
	expect.extend({
		toBeDivisibleBy = function(self, received, divisor)
			assert(self.equals({ 1 }, { 1 }) and self.isNot == self.isNever)
			assert(self.currentTestName == "a test")
			return {
				pass = received % divisor == 0,
				message = function()
					return `{self.utils.matcherHint("toBeDivisibleBy", nil, nil, { isNot = self.isNot })}: {self.utils.printReceived(received)}`
				end,
			}
		end,
		toBeQuiet = function(self)
			self.dontThrow()
			return { pass = false, message = "quiet" }
		end,
		toBeBroken = function()
			return true
		end,
	})
	expect(4).toBeDivisibleBy(2)
	expect(4):toBeDivisibleBy(2)
	expect(4).never.toBeDivisibleBy(3)
	expect({ a = 4 }).toEqual({ a = expect.toBeDivisibleBy(2) })
	expect({ a = 4 }).toEqual({ a = expect.never.toBeDivisibleBy(3) })
	fails(function()
		expect(5).toBeDivisibleBy(2)
	end, "expect(received).toBeDivisibleBy(expected): 5")
	fails(function()
		expect(4).never.toBeDivisibleBy(2)
	end, "expect(received).never.toBeDivisibleBy(expected): 4")
	fails(
		function()
			expect({ a = 5 }).toEqual({ a = expect.toBeDivisibleBy(2) })
		end,
		"expect(received).toEqual(expected)\n\n- Expected  - 1\n+ Received  + 1\n\n"
			.. '  {\n-   "a": toBeDivisibleBy<2>,\n+   "a": 5,\n  }'
	)
	raises(function()
		expect(1).toBeBroken()
	end, "Unexpected return from a matcher function.")
	raises(function()
		expect.extend({ toBeText = "text" })
	end, 'expect.extend: `toBeText` is not a valid matcher. Must be a function, is "string"')
	expect(1).toBeQuiet()
	local problems = own.finish()
	assert(#problems == 1 and problems[1].message == "quiet")
end

function tests.assertions()
	made.begin()
	expect.assertions(1)
	expect(1).toBe(1)
	assert(#made.finish() == 0)
	expect.assertions(2)
	expect(1).toBe(1)
	local problems = made.finish()
	assert(#problems == 1)
	assert(
		problems[1].message
			== "expect.assertions(2)\n\nExpected two assertions to be called but received one assertion call.",
		problems[1].message
	)
	expect.hasAssertions()
	problems = made.finish()
	assert(
		problems[1].message
			== "expect.hasAssertions()\n\nExpected at least one assertion to be called but received none."
	)
	assert(#made.finish() == 0)
end

function tests.snapshots()
	fails(
		function()
			expect(1).toMatchSnapshot()
		end,
		"expect(received).toMatchSnapshot()\n\ntoMatchSnapshot is not supported: `bloodmoon test` has no snapshots"
	)
end

return tests
