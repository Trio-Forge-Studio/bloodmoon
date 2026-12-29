-- `require` of a program under test. A module is here a table with its name and its code.
local help = require("./roblox_world")
local modules_of = require("../modules")
local make = modules_of.make

local function family(world: any, spec: any?): any
	return make({
		spec = spec,
		env = world.env,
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
	})
end

local function modules(world: any): any
	return family(world).require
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

local function counted(name: string): any
	local count = 0
	return module(name, function()
		count += 1
		return { name .. count }
	end)
end

tests["jest.mock gives what its function gives, once"] = function()
	local own = family(help.world())
	local a, count = counted("a"), 0
	own.jest.mock(a, function()
		count += 1
		return { mock = count, real = own.jest.requireActual(a)[1] }
	end)
	help.same(own.require(a).mock, 1)
	help.same(own.require(a).mock, 1)
	help.same(own.require(a).real, "a1")
	own.jest.resetModules()
	help.same(own.require(a).mock, 2)
	help.same(own.require(a).real, "a2")
	own.jest.unmock(a)
	help.same(own.require(a)[1], "a2")
	own.jest.setMock(a, 5)
	own.jest.resetModules()
	help.same(own.require(a), 5)
	own.jest.mock(counted("b"))
	local b = counted("b")
	own.jest.mock(b)
	help.raises(function() own.require(b) end, "needs a function that gives the mock")
	help.raises(function() own.jest.mock(nil, print) end, "jest.mock needs a ModuleScript")
	help.raises(function() own.jest.requireMock(b) end, "Jest on Roblox does not have it")
end

tests["jest.isolateModules loads anew, and only inside"] = function()
	local own = family(help.world())
	local a = counted("a")
	help.same(own.require(a)[1], "a1")
	own.jest.isolateModules(function()
		help.same(own.require(a)[1], "a2")
		help.raises(function() own.jest.isolateModules(print) end, "cannot be nested")
	end)
	help.same(own.require(a)[1], "a1")
	local ok = pcall(own.jest.isolateModules, function() error("x") end)
	help.same(ok, false)
	help.same(own.require(a)[1], "a1")
end

-- A small tree: `spec` and `beside` in a folder, `above` beside the folder, and `own` in the spec.
local function small_tree(): any
	local function child(name: string, parent: any): any
		local made = { Name = name, Parent = parent, children = {}, run = function() return "real " .. name end }
		function made.FindFirstChild(_, wanted) return made.children[wanted] end
		function made.GetFullName() return name end
		if parent then
			parent.children[name] = made
		end
		return made
	end
	local folder = child("folder", child("top", nil))
	local spec = child("spec", folder)
	return {
		folder = folder,
		spec = spec,
		beside = child("beside", folder),
		above = child("above", folder.Parent),
		own = child("own", spec),
	}
end

tests["jest.mock takes a path from the spec"] = function()
	local at = small_tree()
	local own = family(help.world(), at.spec)
	for path, wanted in { ["./beside"] = at.beside, ["../above"] = at.above, ["@self/own"] = at.own } do
		own.jest.mock(path, function() return path end)
		help.same(own.require(wanted), path)
	end
	help.raises(function() own.jest.mock("./gone", print) end, 'there is no "gone" of "./gone", seen from spec')
end

tests["require takes a path from the module that calls it"] = function()
	local at, world = small_tree(), help.world()
	world.env.game = { FindFirstChild = function(_, name) return if name == "top" then at.folder.Parent else nil end }
	local own = family(world, at.above)
	local from_own
	function at.own.run(_, require)
		from_own = require
		return "own"
	end
	function at.spec.run(_, require)
		local all = {}
		for _, path in { "@self/own", "./beside", "./../folder/./beside", "../above", "../../top/above", "@game/top/above" } do
			table.insert(all, require(path))
		end
		table.insert(all, require(at.beside))
		help.raises(function() require("./gone") end, 'cannot require "./gone": there is no "gone", seen from spec')
		help.raises(function() require("beside") end, 'cannot require "beside": a path begins with "./", "../", "@self/" or "@game/"')
		help.raises(function() require(nil) end, "Attempted to call require with invalid argument(s).")
		return all
	end
	at.folder.Parent.Parent = { FindFirstChild = function() return at.folder.Parent end }
	local all = table.concat(own.require(at.spec), ", ")
	help.same(all, "own, real beside, real beside, real above, real above, real above, real beside")
	-- Not from the spec, nor from who loaded it.
	help.raises(function() from_own("./beside") end, 'there is no "beside", seen from own')
	own.jest.mock(at.beside, function() return "mocked" end)
	help.same(from_own("../beside"), "mocked")
	help.raises(function() own.require("./beside") end, "a path only works in `require`")
end

tests["a module with a path in it has a require of its own"] = function()
	local opening = modules_of.opening
	for _, text in { 'require("./a")', "require '../a'", 'require("@self/a")', "require(`@game/a`)", 'require("..")' } do
		help.same(opening(text), "local script, require = ...; ")
	end
	help.same(opening('local a = require(script.Parent.a) .. "a/b"'), "local script = ...; ")
end

return tests
