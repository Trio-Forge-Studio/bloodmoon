-- Runs one spec file, wherever that is: the part that `host.luau` and Roblox Studio have in common. It knows neither the
-- machine nor files, so what differs comes as `place`. What it tells, by `place.say`: one event per test, then one for the file.
local failure = require("./failure")
local make_core = require("./core")
local make_expect = require("./expect").make
local make_chain = require("./chain").make
local make_coroutine = require("./coroutines")
local make_mock = require("./mock").make
local make_players = require("./players").make
local make_modules = require("./modules").make
local make_show = require("./show").make
local lunit = require("./lunit")
local make_timers = require("./timers").make

export type Job = {
	-- The text a test's name must have.
	name: string?,
	-- How long a test may take.
	seconds: number?,
}

export type Place = {
	-- The globals of the program, those of Roblox included. What this file adds: `require`, `coroutine`, those of TestEZ.
	env: any,
	typeof: (any) -> string,
	-- Runs the user's functions. Not the program's own, which may be faked.
	task: { spawn: (any, ...any) -> any },
	now: () -> number,
	wait_for: (done: () -> boolean, seconds: number) -> "done" | "late" | "stuck",
	-- What a test does with players. Not there in Roblox itself.
	visits: any?,
	-- What the program's threads wait for.
	waiting: () -> { string },
	say: (event: any) -> (),
	-- What was printed since it was last asked: { { kind, text } }.
	printed: () -> { any },
	-- Called once, with what takes the errors of threads that nobody waits for, thrown_aside(thrown, trace), and with what
	-- says which test runs.
	listen: (thrown_aside: (thrown: any, trace: string) -> (), running: () -> any) -> (),
	-- The test that has started the code that runs now, where that is known.
	owner: (() -> any)?,

	-- The module made of the Luau file at a path, and back.
	module_of: (path: string) -> any,
	file_of: (module: any) -> string?,
	text_of: (module: any) -> string?,
	-- Whether it is Roblox itself.
	in_roblox: boolean?,
	-- The function that runs a module. `name` is what errors call it. Raises when it cannot be loaded.
	load: (module: any, name: string) -> (...any) -> ...any,
	-- roblox-ts's runtime library, when the project has it, and whether any folder has an `init.spec`.
	runtime: any?,
	has_around: boolean,

	-- Called before each test with its name, and before the file is loaded without one.
	begins: ((name: string?) -> ())?,
	-- Called after each test, to let what it has set off arrive.
	settle: (() -> ())?,
}

-- Jest itself is replaced by the modules beside this one, and what else its packages have is of no use to a spec.
local function is_jest(file: string): boolean
	return string.find(file, "/@rbxts/jest%-globals/") ~= nil or string.find(file, "/@rbxts%-js/jest%-globals/") ~= nil
end
local function is_part_of_jest(file: string): boolean
	return string.find(file, "/@rbxts/jest[^/]*/") ~= nil or string.find(file, "/@rbxts%-js/jest[^/]*/") ~= nil
end

-- The module of our own library that a test takes players from. What a game gets of it only says that it is for tests.
local function is_testing(file: string): boolean
	return string.find(file, "/include/bloodmoon/testing%.luau$") ~= nil
end

-- `jest.useFakeTimers().mock(...)`: those of `jest` that give `jest` itself.
local RETURNS_ITSELF: { [string]: boolean } = {}
for _, name in { "mock", "doMock", "setMock", "unmock", "dontMock", "resetModules", "isolateModules", "useFakeTimers", "useRealTimers" } do
	RETURNS_ITSELF[name] = true
end

-- JSON has only text. A program can print other bytes: each of those becomes a question mark.
local function plain(value: any): any
	if type(value) == "table" then
		local out = {}
		for key, field in value do
			out[plain(key)] = plain(field)
		end
		return out
	elseif type(value) == "string" and not utf8.len(value) then
		return (string.gsub(value, "[\128-\255]", "?"))
	end
	return value
end

-- `names`: gets what the spec loads, by the name a script has in Roblox, which errors and tracebacks use, the file it was
-- read from. With `--watch`, a spec runs again when one of them has changed.
local function run_spec(place: Place, job: Job, path: string, names: { [string]: string })
	local began = place.now()
	local env = place.env
	local host: any = {
		typeof = place.typeof,
		task = place.task,
		now = place.now,
		wait_for = place.wait_for,
		seconds = job.seconds,
		env = env,
		owner = place.owner,
		visits = place.visits,
	}
	local timers = make_timers(host)
	host.waiting = function(): { string }
		local waits = place.waiting()
		for _, reason in timers.waiting() do
			table.insert(waits, reason)
		end
		return waits
	end
	host.show = make_show(host).line
	local expected = make_expect(host)
	host.expect = {
		begin = function(name: string)
			if place.begins then
				place.begins(name)
			end
			expected.begin(name)
		end,
		finish = function(): any
			if place.settle then
				place.settle()
			end
			return expected.finish()
		end,
	}
	local chain = make_chain(host)
	host.chain = chain
	local core = make_core(host)
	local mocks = make_mock(host)
	local failures = core.failures
	place.listen(core.thrown_aside, core.running)
	env.coroutine = make_coroutine(core.thrown_aside)

	local for_jest = table.clone(core.jest)
	for_jest.expect = expected.expect
	for_jest.jest = mocks.jest
	for name, value in core.testez do
		env[name] = value
	end
	env.expect = chain.expect

	local uses_jest = false
	local players: any = nil
	host.is_module = function(value: any): boolean
		return place.typeof(value) == "Instance" and value:IsA("ModuleScript")
	end
	host.replaced = function(module: any): any
		local file = place.file_of(module)
		if file and is_jest(file) then
			uses_jest = true
			return for_jest
		elseif file and is_testing(file) then
			host.leave = players.leave
			return players.testing
		end
		return nil
	end
	host.load = function(module: any): any
		local file, name = place.file_of(module), module:GetFullName()
		if file then
			names[name] = file
			if is_part_of_jest(file) then
				local package = string.match(file, "(@rbxts[%w%-]*/jest[^/]*)/")
				error(`{package} is a part of Jest, which \`bloodmoon test\` replaces: a spec can only import @rbxts/jest-globals`, 0)
			end
		end
		return place.load(module, name)
	end
	host.failure_of = core.failure_of
	players = make_players(host)
	local modules = make_modules(host)
	env.require = modules.require
	for _, family in { timers.jest, modules.jest } do
		for name, run in family do
			mocks.jest[name] = if RETURNS_ITSELF[name]
				then function(...)
					run(...)
					return mocks.jest
				end
				else run
		end
	end

	local function runtime_library(): any
		return if place.runtime then env.require(place.runtime) else nil
	end
	-- The library whose promises the program uses, for `mockResolvedValue`.
	function host.promise(): any
		local runtime = runtime_library()
		return if runtime then runtime.Promise else nil
	end

	-- The files of TestEZ for a whole folder: `init.spec`, whose hooks are around all specs in it. The outermost first.
	local function load_around(module: any)
		local folder = if module.Name == "init.spec" then module.Parent.Parent else module.Parent
		local found = {}
		while place.has_around and folder and folder ~= env.game do
			local init = folder:FindFirstChild("init.spec")
			local text = init and place.text_of(init)
			if text and not string.find(text, "jest-globals", 1, true) then
				table.insert(found, 1, init)
			end
			folder = folder.Parent
		end
		for _, init in found do
			local value = env.require(init)
			if type(value) == "function" then
				core.around(value)
			end
		end
	end

	local function load_spec(module: any)
		-- The code of a package asks `_G` for the runtime library, where `TS.import` leaves it for each module it
		-- loads. Nothing imported the spec, so it is left there before.
		if string.find(place.text_of(module) or "", "_G[script]", 1, true) then
			local runtime = runtime_library()
			if not runtime then
				error("the runtime library of roblox-ts is not in the Rojo project: there is no include/RuntimeLib.lua", 0)
			end
			env._G[module] = runtime
		end
		load_around(module)
		local value = env.require(module)
		if type(value) == "function" then
			-- TestEZ: a spec gives a function that declares its tests, `export = () => { ... }`.
			value()
		elseif lunit.is_class(value) then
			lunit.declare(value, core, place.in_roblox == true)
		elseif not uses_jest and core.count() == 0 then
			if type(value) == "table" and lunit.is_class(value.default) then
				error("lunit does not find a class behind `export default`. Write `export = NAME;`", 0)
			end
			error(
				"there are no tests in this file: it neither imports @rbxts/jest-globals, nor exports a function as TestEZ wants "
					.. "or a class with tests of @rbxts/lunit",
				0
			)
		end
		if uses_jest and core.count() == 0 then
			error("Your test suite must contain at least one test.", 0)
		end
	end

	local function add(message: string)
		table.insert(failures, core.failure_of(message))
	end
	if place.begins then
		place.begins()
	end
	local module = place.module_of(path)
	host.spec = module
	if not module then
		add("the Rojo project has no place for this file")
	else
		local is_loaded, wrong = false, nil
		place.task.spawn(function()
			local ok, why = xpcall(load_spec, core.failure_of, module)
			wrong = if ok then nil else why
			is_loaded = true
		end)
		local how = place.wait_for(function()
			return is_loaded
		end, 30)
		if how == "stuck" then
			local waits = host.waiting()
			local for_what = if #waits > 0 then `It waits for {table.concat(waits, ", ")}, and nothing` else "Nothing"
			add(`the file never ends loading. {for_what} that is left can still go on.`)
		elseif how == "late" then
			add("the file takes more than 30 seconds to load")
		elseif wrong then
			table.insert(failures, wrong)
		elseif is_loaded and core.can_run() then
			core.run(function(result: any)
				result.kind = "test"
				result.file = path
				result.output = place.printed()
				place.say(plain(result))
			end, if job.name
				then function(at: { string }): boolean
					return string.find(table.concat(at, " "), job.name :: string, 1, true) ~= nil
				end
				else nil)
		end
	end
	mocks.reset()
	place.say(plain({
		kind = "file",
		file = path,
		seconds = place.now() - began,
		failures = failures,
		output = place.printed(),
		names = names,
	}))
end

return {
	run = function(place: Place, job: Job, path: string)
		local names = {}
		-- A fault of ours in one file must not take the others with it.
		local ok, why = xpcall(run_spec, function(thrown)
			return failure.new(`bloodmoon test itself failed: {tostring(thrown)}`)
		end, place, job, path, names)
		if not ok then
			place.say(plain({ kind = "file", file = path, seconds = 0, failures = { why }, output = {}, names = names }))
		end
	end,
}
