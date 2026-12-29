-- `jest.fn` and `jest.spyOn`. `make(host)` gives `jest`, whose fields a spec calls, and `reset()`, for
-- before a spec file: it takes back every spy.
-- `jest.fn()` answers two values, as on Roblox: the mock, a table that can be called and that has
-- `mockReturnValue` and the others, and a plain function that calls it, for code that wants a function.

-- With `self` in front or not: roblox-ts writes `mock.mockClear()`, unless other declarations say otherwise.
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

	local order = 0 -- of all calls of all mocks
	-- Weak, so that a mock of a test that is over can go.
	local mocks = setmetatable({}, { __mode = "k" })
	local spies = {} -- in the order they were made
	local by_object = setmetatable({}, { __mode = "k" }) -- object -> name of the method -> its spy

	local function new(implementation, restore)
		local mock = { _isMockFunction = true }
		local config, state
		-- How many arguments each call had: the list itself cannot say it when the last are nil.
		local counts = setmetatable({}, { __mode = "k" })

		local function clear()
			state = { calls = {}, results = {}, instances = {}, invocationCallOrder = {} }
		end
		local function reset()
			clear()
			config = { once = {}, name = "jest.fn()" }
		end
		reset()
		config.implementation = implementation
		mocks[mock] = { clear = clear, reset = reset }

		local function finish(result, finished: boolean, ...)
			result.type = if finished then "return" else "throw"
			result.value = (...)
			if not finished then
				error((...), 0)
			end
			return ...
		end

		local function call(...)
			local arguments = { ... }
			local result = { type = "incomplete" }
			counts[arguments] = select("#", ...)
			order += 1
			table.insert(state.calls, arguments)
			table.insert(state.results, result)
			table.insert(state.instances, mock)
			table.insert(state.invocationCallOrder, order)
			state.lastCall = arguments
			local run = table.remove(config.once, 1) or config.implementation
			if not run then
				result.type = "return"
				return nil
			end
			return finish(result, pcall(run, ...))
		end

		function mock._count(arguments): number
			return counts[arguments] or #arguments
		end

		-- Read through, so that `mock.mock` kept in a variable is up to date after `mockClear`.
		mock.mock = setmetatable({}, {
			__index = function(_, key)
				return state[key]
			end,
		})

		function mock.mockClear()
			clear()
			return mock
		end
		function mock.mockReset()
			reset()
			return mock
		end
		function mock.mockRestore()
			reset()
			if restore then
				restore()
			end
		end
		function mock.getMockImplementation()
			return config.implementation
		end
		function mock.mockImplementation(run)
			config.implementation = run
			return mock
		end
		function mock.mockImplementationOnce(run)
			table.insert(config.once, run)
			return mock
		end
		function mock.mockReturnThis()
			return mock.mockImplementation(function()
				return mock
			end)
		end
		function mock.mockReturnValue(...)
			local values = table.pack(...)
			return mock.mockImplementation(function()
				return unpack(values, 1, values.n)
			end)
		end
		function mock.mockReturnValueOnce(...)
			local values = table.pack(...)
			return mock.mockImplementationOnce(function()
				return unpack(values, 1, values.n)
			end)
		end
		function mock.mockName(name: string)
			config.name = name
			return mock
		end
		function mock.getMockName(): string
			return config.name
		end
		-- `new mock()` in TypeScript.
		function mock.new(...)
			call(...)
			return mock
		end

		-- Declared, but not in Jest on Roblox. A promise is of the spec's own library, so it is made
		-- with `promise(state, value)` of the host.
		for name, about in
			{
				mockResolvedValue = { "resolve", "mockImplementation" },
				mockResolvedValueOnce = { "resolve", "mockImplementationOnce" },
				mockRejectedValue = { "reject", "mockImplementation" },
				mockRejectedValueOnce = { "reject", "mockImplementationOnce" },
			}
		do
			mock[name] = function(value)
				local library = if host.promise then host.promise() else nil
				if not library then
					error(`{name} is not supported yet: the test command has no Promise to give`, 0)
				end
				return mock[about[2]](function()
					return library[about[1]](value)
				end)
			end
		end

		for name, value in mock do
			if type(value) == "function" then
				mock[name] = either(mock, value)
			end
		end
		setmetatable(mock, {
			__call = function(_, ...)
				return call(...)
			end,
			__tostring = function()
				return `[MockFunction {config.name}]`
			end,
		})
		return mock, call
	end

	-- The globals that Jest on Roblox can mock are mocks from the start, which do what they always did.
	local global_mocks = {}
	local function mocked_global(original)
		local mock, call
		mock, call = new(original, function()
			mock.mockImplementation(original)
		end)
		local about = mocks[mock]
		local reset = about.reset
		function about.reset()
			reset()
			mock.mockImplementation(original)
		end
		return mock, call
	end
	-- `library` is "" for the globals themselves.
	local function global_library(names, originals, library: string, inner)
		local own = {}
		for name in names do
			own[name] = names[name]
		end
		local object = setmetatable({}, {
			__index = function(_, name)
				if inner and inner[name] then
					return inner[name]
				elseif originals[name] and own[name] then
					return originals[name]
				end
				error(`Jest does not yet support mocking the {library}{tostring(name)} global.`, 2)
			end,
		})
		global_mocks[object] = own
		return object
	end
	local global_env
	if host.env then
		local env = host.env
		local originals = { print = env.print, warn = env.warn }
		local names, random = {}, nil
		names.print, env.print = mocked_global(env.print)
		names.warn, env.warn = mocked_global(env.warn)
		local originals_of_math = env.math
		local library = table.clone(env.math)
		random, library.random = mocked_global(env.math.random)
		env.math = table.freeze(library)
		global_env = global_library(names, originals, "", {
			math = global_library({ random = random }, originals_of_math, "math."),
		})
	end

	local jest = { globalEnv = global_env }

	function jest.fn(implementation)
		return new(implementation)
	end

	function jest.isMockFunction(value): boolean
		return show.mock(value)
	end

	local function spied(name, value)
		return `Cannot spy the {tostring(name)} property because it is not a function; {host.typeof(value)} given instead`
	end

	-- Calls of a method have the object as the first argument, as on Roblox: `object:method(1)` is
	-- `toHaveBeenCalledWith(object, 1)`.
	function jest.spyOn(object, name, access)
		local own = global_mocks[object]
		if own then
			return own[name] or error(spied(name, nil), 0)
		end
		if access ~= nil then
			error("jest.spyOn with an access type is not supported, as in Jest on Roblox", 0)
		elseif host.typeof(object) == "Instance" then
			error(`jest.spyOn cannot spy on an Instance: {tostring(object)}.{tostring(name)}`, 0)
		elseif host.typeof(object) ~= "table" then
			error(`Cannot spyOn on a primitive value; {host.typeof(object)} given`, 0)
		end
		local on_object = by_object[object]
		if not on_object then
			on_object = {}
			by_object[object] = on_object
		end
		local spy = on_object[name]
		if spy and rawget(object, name) == spy.installed then
			return spy.mock
		end

		local original = object[name]
		if show.mock(original) then
			return original
		end
		local meta = getmetatable(original)
		local callable = type(original) == "table" and type(meta) == "table" and type(rawget(meta, "__call")) == "function"
		if type(original) ~= "function" and not callable then
			error(spied(name, original), 0)
		end
		if table.isfrozen(object) then
			error(`Cannot spy the {tostring(name)} property because its object is frozen`, 0)
		end

		-- A method of a class is found through its metatable: then there is nothing to put back.
		local own = rawget(object, name)
		spy = {}
		function spy.restore()
			if on_object[name] == spy then
				rawset(object, name, own)
				on_object[name] = nil
			end
			local place = table.find(spies, spy)
			if place then
				table.remove(spies, place)
			end
		end
		local mock, call = new(original, spy.restore)
		spy.mock, spy.installed = mock, call
		if callable then
			-- Keeps the fields of a table that is also a function.
			local clone_meta = table.clone(meta)
			function clone_meta.__call(_, ...)
				return call(...)
			end
			spy.installed = setmetatable(table.clone(original), clone_meta)
		end
		rawset(object, name, spy.installed)
		on_object[name] = spy
		table.insert(spies, spy)
		return mock
	end

	function jest.clearAllMocks()
		for _, about in mocks do
			about.clear()
		end
		return jest
	end

	function jest.resetAllMocks()
		for _, about in mocks do
			about.reset()
		end
		return jest
	end

	-- Only spies have something to go back to; a mock of `jest.fn` keeps what it has.
	function jest.restoreAllMocks()
		for place = #spies, 1, -1 do
			spies[place].restore()
		end
		return jest
	end

	-- The host puts `useFakeTimers` and its other fields in by assignment, so they are looked up when called.
	local functions = jest
	jest = setmetatable({}, {
		__index = function(self, name)
			local f = functions[name]
			if type(f) == "function" then
				return either(self, f)
			elseif f == nil then
				error(`jest.{tostring(name)} is not a function of Jest`, 2)
			end
			return f
		end,
		__newindex = functions,
	})

	return { jest = jest, reset = functions.restoreAllMocks }
end

return { make = make }
