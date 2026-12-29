local matching = require("./matching")
local fails, raises = matching.fails, matching.raises
local expect = require("../expect").make(matching.host).expect
local make = require("../mock").make

local jest = make(matching.host).jest

local tests = {}

local function is(received, expected)
	if received ~= expected then
		error(`expected {expected}, received {received}`, 2)
	end
end

function tests.fn()
	local mock, call = jest.fn()
	is(type(call), "function")
	is(select("#", call(1, nil)), 1)
	mock(2)
	is(#mock.mock.calls, 2)
	is(mock.mock.calls[1][1], 1)
	is(mock.mock.lastCall[1], 2)
	is(mock.mock.results[1].type, "return")
	is(mock.mock.results[1].value, nil)
	is(mock.mock.invocationCallOrder[2], mock.mock.invocationCallOrder[1] + 1)
	is(jest.isMockFunction(mock), true)
	is(jest:isMockFunction(mock), true)
	is(jest.isMockFunction(call), false)
	is(tostring(mock), "[MockFunction jest.fn()]")
	is(mock.new(1), mock)
end

function tests.implementations()
	local mock, call = jest.fn(function(a, b)
		return a + b, "more"
	end)
	is(call(1, 2), 3)
	is(select(2, call(1, 2)), "more")
	mock.mockReturnValue(4).mockReturnValueOnce(5).mockImplementationOnce(function(a)
		return a
	end)
	is(call(9), 5)
	is(call(9), 9)
	is(call(9), 4)
	is(mock:mockReturnValue(6), mock)
	is(call(), 6)
	is(mock.mockReturnThis(), mock)
	is(call(), mock)
	is(type(mock.getMockImplementation()), "function")
end

function tests.throwing()
	local mock, call = jest.fn(function()
		error({ code = 1 })
	end)
	local finished, problem = pcall(call)
	is(finished, false)
	is(problem.code, 1)
	is(mock.mock.results[1].type, "throw")
	is(mock.mock.results[1].value, problem)
end

function tests.a_call_that_has_not_returned()
	local mock, call
	mock, call = jest.fn(function()
		return mock.mock.results[1].type
	end)
	is(call(), "incomplete")
end

function tests.clear_and_reset()
	local mock, call = jest.fn(function()
		return 1
	end)
	mock.mockName("one")
	local about = mock.mock
	call()
	mock.mockClear()
	is(#about.calls, 0)
	is(about.lastCall, nil)
	is(call(), 1)
	is(mock.getMockName(), "one")
	mock.mockReset()
	is(call(), nil)
	is(#about.calls, 1)
	is(mock.getMockName(), "jest.fn()")
end

function tests.of_all()
	local own = make(matching.host).jest
	local first, second = own.fn(), own.fn()
	first.mockReturnValue(1)
	first()
	second()
	is(own.clearAllMocks(), own)
	is(#first.mock.calls + #second.mock.calls, 0)
	is(first(), 1)
	own.resetAllMocks()
	is(first(), nil)
	is(#first.mock.calls, 1)
end

function tests.spy()
	local object = {
		double = function(_, number)
			return number * 2
		end,
	}
	local original = object.double
	local spy = jest.spyOn(object, "double")
	is(type(object.double), "function")
	is(object:double(4), 8)
	is(jest.spyOn(object, "double"), spy)
	expect(spy).toHaveBeenCalledWith(object, 4)
	spy.mockReturnValue(1)
	is(object:double(4), 1)
	spy.mockRestore()
	is(object.double, original)
	local again = jest.spyOn(object, "double")
	is(object:double(1), 2)
	is(#again.mock.calls, 1)
	again.mockRestore()
end

function tests.spy_on_a_method_of_a_class()
	local Foo = matching.class("Foo")
	function Foo:name()
		return self.text
	end
	local foo = Foo.new({ text = "a" })
	local spy = jest.spyOn(foo, "name")
	is(foo:name(), "a")
	is(Foo.new({ text = "b" }):name(), "b")
	is(#spy.mock.calls, 1)
	spy.mockRestore()
	is(rawget(foo, "name"), nil)
	is(foo:name(), "a")
end

function tests.spy_on_a_table_that_is_called()
	local object = {
		run = setmetatable({ field = 1 }, {
			__call = function(self, number)
				return self.field + number
			end,
		}),
	}
	local spy = jest.spyOn(object, "run")
	is(object.run(2), 3)
	is(object.run.field, 1)
	is(spy.mock.calls[1][1], 2)
end

function tests.restore_all()
	local own = make(matching.host)
	local object = { a = function() end, b = function() end }
	local a, b = object.a, object.b
	own.jest.spyOn(object, "a")
	own.jest.spyOn(object, "b")
	own.jest.restoreAllMocks()
	is(object.a, a)
	is(object.b, b)
	local spy = own.jest.spyOn(object, "a")
	own.jest.spyOn(object, "b")
	spy.mockRestore()
	spy.mockRestore()
	own.reset()
	is(object.a, a)
	is(object.b, b)
end

function tests.what_cannot_be_spied()
	raises(function()
		jest.spyOn({ a = 1 }, "a")
	end, "Cannot spy the a property because it is not a function; number given instead")
	raises(function()
		jest.spyOn(1, "a")
	end, "Cannot spyOn on a primitive value; number given")
	raises(function()
		jest.spyOn(matching.host.instance("Part", {}), "Destroy")
	end, "jest.spyOn cannot spy on an Instance: Part.Destroy")
	raises(function()
		jest.spyOn(table.freeze({ a = print }), "a")
	end, "because its object is frozen")
end

function tests.what_the_host_has_to_give()
	raises(function()
		jest.useFakeTimers()
	end, "jest.useFakeTimers is not a function of Jest")
	raises(function()
		jest.nothing()
	end, "jest.nothing is not a function of Jest")
	raises(function()
		jest.fn().mockResolvedValue(1)
	end, "mockResolvedValue is not supported yet")

	local host = table.clone(matching.host)
	function host.promise()
		return {
			resolve = function(value)
				return matching.promise("Resolved", value)
			end,
			reject = function(value)
				return matching.promise("Rejected", value)
			end,
		}
	end
	local own = make(host).jest
	own.useFakeTimers = function()
		return own
	end
	is(own.useFakeTimers(), own)
	local mock = own.fn()
	mock.mockResolvedValue(1).mockRejectedValueOnce("no")
	is(mock().value, "no")
	is(mock().state, "Resolved")
end

-- The matchers of mocks, with their messages.

local function called(...)
	local mock = jest.fn()
	for _, arguments in { ... } do
		mock(unpack(arguments, 1, arguments.n or #arguments))
	end
	return mock
end

local function returning(...)
	local mock = jest.fn()
	for _, value in { ... } do
		mock.mockReturnValueOnce(value)
	end
	for _ = 1, select("#", ...) do
		mock()
	end
	return mock
end

function tests.to_have_been_called()
	expect(called({})).toHaveBeenCalled()
	expect(called()).never.toBeCalled()
	fails(
		function()
			expect(called()).toHaveBeenCalled()
		end,
		"expect(jest.fn()).toHaveBeenCalled()\n\nExpected number of calls: >= 1\nReceived number of calls:    0"
	)
	fails(
		function()
			expect(called({}, { 1, nil, n = 2 })).never.toHaveBeenCalled()
		end,
		"expect(jest.fn()).never.toHaveBeenCalled()\n\nExpected number of calls: 0\nReceived number of calls: 2\n\n"
			.. "1: called with 0 arguments\n2: 1, nil"
	)
	fails(
		function()
			expect(select(2, jest.fn())).toHaveBeenCalled()
		end,
		"expect(received).toHaveBeenCalled()\n\nMatcher error: received value must be a mock or spy function\n\n"
			.. "Received has type:  function\nReceived has value: [Function call]\n\n"
			.. "jest.fn() gives two values, the mock and a function that calls it. `expect` takes the mock."
	)
end

function tests.to_have_been_called_times()
	expect(called({}, {})).toHaveBeenCalledTimes(2)
	expect(called({}, {})).never.toBeCalledTimes(1)
	fails(
		function()
			expect(called({}).mockName("save")).toHaveBeenCalledTimes(2)
		end,
		"expect(save).toHaveBeenCalledTimes(expected)\n\nExpected number of calls: 2\nReceived number of calls: 1"
	)
	fails(function()
		expect(called({})).never.toHaveBeenCalledTimes(1)
	end, "expect(jest.fn()).never.toHaveBeenCalledTimes(expected)\n\nExpected number of calls: never 1")
end

function tests.to_have_been_called_with()
	expect(called({ 1 }, { 2, { a = 1 } })).toHaveBeenCalledWith(2, { a = 1 })
	expect(called({ 1 })).toBeCalledWith(expect.any("number"))
	expect(called({ n = 1 })).toHaveBeenCalledWith(nil)
	expect(called({ 1, nil, n = 2 })).toHaveBeenCalledWith(1, nil)
	expect(called({ 1, nil, n = 2 })).never.toHaveBeenCalledWith(1)
	expect(called({ 1 })).never.toHaveBeenCalledWith(1, nil)
	expect(called({ 1 })):toHaveBeenCalledWith(1)
	fails(
		function()
			expect(called({ 1, "a" })).toHaveBeenCalledWith(1, "b")
		end,
		"expect(jest.fn()).toHaveBeenCalledWith(...expected)\n\n"
			.. 'Expected: 1, "b"\nReceived: 1, "a"\n\nNumber of calls: 1'
	)
	fails(function()
		expect(called()).toHaveBeenCalledWith()
	end, "expect(jest.fn()).toHaveBeenCalledWith(...expected)\n\nExpected: called with 0 arguments\n\nNumber of calls: 0")
	fails(
		function()
			expect(called({ 1 }, { 2 }, { 3 }, { 4 })).toHaveBeenCalledWith(5)
		end,
		"expect(jest.fn()).toHaveBeenCalledWith(...expected)\n\nExpected: 5\nReceived\n"
			.. "       1: 1\n       2: 2\n       3: 3\n\nNumber of calls: 4"
	)
	fails(function()
		expect(called({ 1 })).never.toHaveBeenCalledWith(1)
	end, "expect(jest.fn()).never.toHaveBeenCalledWith(...expected)\n\nExpected: never 1\n\nNumber of calls: 1")
	fails(
		function()
			expect(called({ 1 }, { 2 }, { 1 })).never.toHaveBeenCalledWith(1)
		end,
		"expect(jest.fn()).never.toHaveBeenCalledWith(...expected)\n\nExpected: never 1\nReceived\n"
			.. "       1:       1\n       3:       1\n\nNumber of calls: 3"
	)
end

function tests.to_have_been_called_with_tables()
	fails(
		function()
			expect(called({ 1, { a = 1, b = 2 } })).toHaveBeenCalledWith(1, { a = 1, b = 3 })
		end,
		"expect(jest.fn()).toHaveBeenCalledWith(...expected)\n\n- Expected\n+ Received\n\n"
			.. '  1,\n  {\n    "a": 1,\n-   "b": 3,\n+   "b": 2,\n  },\n\nNumber of calls: 1'
	)
	fails(
		function()
			expect(called({ { a = 1 } }, { 7 })).toHaveBeenCalledWith({ a = 2 })
		end,
		'expect(jest.fn()).toHaveBeenCalledWith(...expected)\n\nExpected: {"a": 2}\nReceived\n       1:\n'
			.. '          {\n        -   "a": 2,\n        +   "a": 1,\n          },\n       2: 7\n\nNumber of calls: 2'
	)
end

function tests.to_have_been_last_called_with()
	expect(called({ 1 }, { 2 })).toHaveBeenLastCalledWith(2)
	expect(called({ 1 }, { 2 })).never.lastCalledWith(1)
	expect(called()).never.toHaveBeenLastCalledWith()
	fails(
		function()
			expect(called({ 1 }, { 2 }, { 3 })).toHaveBeenLastCalledWith(1)
		end,
		"expect(jest.fn()).toHaveBeenLastCalledWith(...expected)\n\nExpected: 1\nReceived\n"
			.. "       1: 1\n->     3: 3\n\nNumber of calls: 3"
	)
	fails(
		function()
			expect(called({ 1 }, { 2 })).never.toHaveBeenLastCalledWith(2)
		end,
		"expect(jest.fn()).never.toHaveBeenLastCalledWith(...expected)\n\nExpected: never 2\nReceived\n"
			.. "       1:       1\n->     2:       2\n\nNumber of calls: 2"
	)
end

function tests.to_have_been_nth_called_with()
	expect(called({ 1 }, { 2, nil, n = 2 })).toHaveBeenNthCalledWith(2, 2, nil)
	expect(called({ 1 }, { 2 })).never.nthCalledWith(1, 2)
	expect(called({ 1 })).never.toHaveBeenNthCalledWith(3, 1)
	fails(
		function()
			expect(called({ 1 }, { 2 }, { 3 })).toHaveBeenNthCalledWith(2, 5)
		end,
		"expect(jest.fn()).toHaveBeenNthCalledWith(n, ...expected)\n\nn: 2\nExpected: 5\nReceived\n"
			.. "       1: 1\n->     2: 2\n       3: 3\n\nNumber of calls: 3"
	)
	fails(
		function()
			expect(called({ 1 })).toHaveBeenNthCalledWith(0, 5)
		end,
		"expect(received).toHaveBeenNthCalledWith(n, ...expected)\n\nMatcher error: n must be a positive integer\n\n"
			.. "n has type:  number\nn has value: 0"
	)
end

function tests.to_have_returned()
	expect(returning(1)).toHaveReturned()
	expect(called()).never.toReturn()
	expect(returning(1, 2)).toHaveReturnedTimes(2)
	expect(returning(1, 2)).never.toReturnTimes(1)
	local broken = jest.fn(function()
		error("no")
	end)
	pcall(broken)
	expect(broken).never.toHaveReturned()
	fails(
		function()
			expect(broken).toHaveReturned()
		end,
		"expect(jest.fn()).toHaveReturned()\n\nExpected number of returns: >= 1\nReceived number of returns:    0\n"
			.. "Received number of calls:      1"
	)
	fails(
		function()
			expect(returning(1)).never.toHaveReturned()
		end,
		"expect(jest.fn()).never.toHaveReturned()\n\nExpected number of returns: 0\nReceived number of returns: 1\n\n1: 1"
	)
	fails(
		function()
			expect(broken).toHaveReturnedTimes(1)
		end,
		"expect(jest.fn()).toHaveReturnedTimes(expected)\n\nExpected number of returns: 1\n"
			.. "Received number of returns: 0\nReceived number of calls:   1"
	)
end

function tests.to_have_returned_with()
	expect(returning({ a = 1 })).toHaveReturnedWith({ a = 1 })
	expect(called({})).toHaveReturnedWith(nil)
	expect(returning(1)).never.toReturnWith(2)
	expect(returning(1, 2)).toHaveLastReturnedWith(2)
	expect(returning(1, 2)).never.lastReturnedWith(1)
	expect(returning(1, 2)).toHaveNthReturnedWith(1, 1)
	expect(returning(1, 2)).never.nthReturnedWith(1, 2)
	fails(function()
		expect(returning(1)).toHaveReturnedWith(2)
	end, "expect(jest.fn()).toHaveReturnedWith(expected)\n\nExpected: 2\nReceived: 1\n\nNumber of returns: 1")
	fails(
		function()
			expect(returning(1, 2)).toHaveLastReturnedWith(1)
		end,
		"expect(jest.fn()).toHaveLastReturnedWith(expected)\n\nExpected: 1\nReceived\n"
			.. "       1: 1\n->     2: 2\n\nNumber of returns: 2"
	)
	fails(
		function()
			expect(returning(1, 2)).never.toHaveNthReturnedWith(1, 1)
		end,
		"expect(jest.fn()).never.toHaveNthReturnedWith(n, expected)\n\nn: 1\nExpected: never 1\nReceived\n"
			.. "->     1:       1\n       2:       2\n\nNumber of returns: 2"
	)
end

function tests.globals()
	local said = {}
	local function say(text)
		table.insert(said, text)
	end
	local env = { print = say, warn = say, math = table.freeze({ random = function() return 4 end, pi = 3 }) }
	local own = make({ typeof = type, task = {}, env = env })
	local jest = own.jest
	-- What was called before the spy counts too, as on Roblox.
	env.print("one")
	local spy = jest.spyOn(jest.globalEnv, "print")
	is(#spy.mock.calls, 1)
	spy.mockImplementation(function() end)
	env.print("two")
	jest.globalEnv.print("three")
	is(table.concat(said, " "), "one three")
	jest.spyOn(jest.globalEnv.math, "random").mockReturnValueOnce(1)
	is(env.math.random(), 1)
	is(env.math.random(), 4)
	is(env.math.pi, 3)
	spy.mockRestore()
	env.print("four")
	jest.resetAllMocks()
	env.print("five")
	is(table.concat(said, " "), "one three four five")
	raises(function()
		jest.spyOn(jest.globalEnv.math, "abs")
	end, "Cannot spy the abs property")
	raises(function()
		return jest.globalEnv.math.abs
	end, "Jest does not yet support mocking the math.abs global.")
end

return tests
