-- `require` of a program under test. A module is here a table with its name and its code.
local help = require("./roblox_world")
local make = require("../modules").make

local function modules(world: any): any
	return make({
		is_module = function(value) return type(value) == "table" and value.run ~= nil end,
		replaced = function(module) return module.instead end,
		load = function(module)
			if type(module.run) ~= "function" then
				error("syntax error", 0)
			end
			return module.run
		end,
		failure_of = function(thrown)
			return if type(thrown) == "table" then thrown else { message = thrown, trace = debug.traceback() }
		end,
		task = world.env.task,
	}).require
end

local function module(name: string, run: any): any
	return { run = run, GetFullName = function() return name end }
end

local tests = {}

tests["a module is loaded once"] = function()
	local load, count = modules(help.world()), 0
	local a = module("a", function(self)
		count += 1
		return { self }
	end)
	help.same(load(a), load(a))
	help.same(load(a)[1], a)
	help.same(count, 1)
end

tests["one that is replaced is not loaded"] = function()
	local a = module("a", function() error("loaded") end)
	a.instead = 5
	help.same(modules(help.world())(a), 5)
end

tests["the first error is kept, through all who ask for the module"] = function()
	local load = modules(help.world())
	local a = module("a", function() error("the cause") end)
	local b = module("b", function() return load(a) end)
	for _, asked in { b, a, b } do
		local ok, thrown = pcall(load, asked)
		assert(not ok and string.find(thrown.message, "the cause", 1, true), "another error came")
		assert(string.find(thrown.trace, "modules_tests", 1, true), "the trace is not that of the cause")
	end
	local ok, thrown = pcall(load, module("c", "no code"))
	assert(not ok and thrown.message == "syntax error")
end

tests["what cannot be required"] = function()
	local load = modules(help.world())
	help.raises(function() load(nil) end, "Attempted to call require with invalid argument(s).")
	for _, run in { function() end, function() return 1, 2 end } :: { any } do
		local ok, thrown = pcall(load, module("a", run))
		assert(not ok and thrown.message == "a: Module code did not return exactly one value")
	end
	local ok = pcall(load, module("a", function() return nil end))
	help.same(ok, true)
end

tests["a module that needs itself"] = function()
	local load = modules(help.world())
	local a: any
	a = module("a", function() return load(module("b", function() return load(a) end)) end)
	local ok, thrown = pcall(load, a)
	assert(not ok and string.find(thrown.message, "Requested module was required recursively: a", 1, true))
end

tests["another thread waits for a module that is still loading"] = function()
	local world = help.world()
	local load = modules(world)
	local a = module("a", function()
		world.env.task.wait(1)
		return 7
	end)
	local got = {}
	for i = 1, 2 do
		world.env.task.spawn(function() got[i] = load(a) end)
	end
	help.same(world.wait_for(function() return got[2] ~= nil end, 2), "done")
	help.list(got, "7 7")
end

return tests
