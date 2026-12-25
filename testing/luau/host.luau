-- Runs spec files in Lune. The only file here that knows Lune: another machine gets a file like it.
--
--   lune run host.luau JOB.json
--
-- The job: { project = the Rojo project file, specs = { Luau files }, name = text a test's name must have?,
-- seconds = how long a test may take? }. For each spec it prints lines of JSON: one per test, then one for
-- the file. The Luau of the program under test is only loaded here, never changed.
--
-- Functions of Lune that wait, as those of `fs` do, are only called before the first spec: called from a thread
-- of the program under test, one of them can leave that thread asleep for ever.
local datetime = require("@lune/datetime")
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")
local stdio = require("@lune/stdio")
local task = require("@lune/task")

-- Where a function of a script that Lune loaded comes from: `[string "/a/b"]`.
local OWN = string.match(string.gsub(debug.info(1, "s") :: string, '^%[string "(.*)"%]$', "%1"), "^(.*)[/\\]") or "."

-- Our own modules are loaded here and not by Lune's `require`, which compiles them to machine code: that takes much
-- longer than a run of tests gets back from it.
local own: { [string]: any } = {}
local function own_module(path: string): any
	if own[path] == nil then
		local file, dir = path .. ".luau", string.match(path, "^(.*)/") :: string
		if not fs.isFile(file) then
			file, dir = path .. "/init.luau", path
		end
		local code = luau.compile("local require = ...; " .. fs.readFile(file), { optimizationLevel = 2, debugLevel = 1 })
		own[path] = luau.load(code, { debugName = "=" .. path, codegenEnabled = false })(function(name: string): any
			local self = string.match(name, "^@self/(.*)")
			return own_module(if self then `{dir}/{self}` else `{string.match(path, "^(.*)/")}/{string.match(name, "^%./(.*)")}`)
		end)
	end
	return own[path]
end

local make_core = own_module(OWN .. "/core")
local failure = own_module(OWN .. "/failure")
local make_expect = own_module(OWN .. "/expect").make
local make_chain = own_module(OWN .. "/chain").make
local make_coroutine = own_module(OWN .. "/coroutines")
local make_mock = own_module(OWN .. "/mock").make
local make_modules = own_module(OWN .. "/modules").make
local make_show = own_module(OWN .. "/show").make
local make_timers = own_module(OWN .. "/timers").make
local make_world = own_module(OWN .. "/roblox")

local job = serde.decode("json", fs.readFile(process.args[1]))
-- What Luau itself gives every script. The rest is the world's, or an error.
local LANGUAGE: { [string]: any } = {
	assert = assert, error = error, getfenv = getfenv, getmetatable = getmetatable, ipairs = ipairs, newproxy = newproxy,
	next = next, pairs = pairs, pcall = pcall, rawequal = rawequal, rawget = rawget, rawlen = rawlen, rawset = rawset,
	select = select, setfenv = setfenv, setmetatable = setmetatable, tonumber = tonumber, tostring = tostring, type = type,
	unpack = unpack, xpcall = xpcall, _VERSION = _VERSION,
	-- Frozen, as in Roblox: what one spec changes would still be so in the next.
	bit32 = table.freeze(table.clone(bit32)), buffer = table.freeze(table.clone(buffer)),
	math = table.freeze(table.clone(math)), string = table.freeze(table.clone(string)),
	table = table.freeze(table.clone(table)), utf8 = table.freeze(table.clone(utf8)),
}
-- Roblox's own part of `debug` is for its profiler, where nothing is to be seen here.
do
	local library: any = table.clone(debug)
	for _, name in { "profilebegin", "profileend", "setmemorycategory", "resetmemorycategory" } do
		library[name] = function() end
	end
	LANGUAGE.debug = table.freeze(library)
end
local MODULE_FILES = { "init.luau", "init.lua", "init.server.luau", "init.server.lua", "init.client.luau", "init.client.lua" }

local IGNORED = { ".ts", ".tsx", ".js", ".md", ".map", ".rbxm", ".rbxmx", ".yml", ".yaml", ".png", ".txt" }

local function join(dir: string, name: string): string
	return if string.sub(name, 1, 1) == "/" or string.match(name, "^%a:") then name else dir .. "/" .. name
end

local function say(event: any)
	stdio.write(serde.encode("json", event) .. "\n")
end

-- What Rojo makes of a file: its name without the extensions, and the class.
local function script_of(file: string): (string?, string?)
	for _, ext in { ".luau", ".lua" } do
		if string.sub(file, -#ext) == ext then
			local stem = string.sub(file, 1, -#ext - 1)
			if string.sub(stem, -7) == ".server" then
				return string.sub(stem, 1, -8), "Script"
			elseif string.sub(stem, -7) == ".client" then
				return string.sub(stem, 1, -8), "LocalScript"
			end
			return stem, "ModuleScript"
		end
	end
	-- Data is a module that gives it. The others say something about files, or are none of the game's.
	if string.sub(file, -5) == ".json" and not string.match(file, "%.%a+%.json$") and file ~= "package.json" and file ~= "tsconfig.json" then
		return string.sub(file, 1, -6), "ModuleScript"
	end
	return nil, nil
end

-- What Rojo makes nothing of here. To ask whether a path is a file takes long, and packages have thousands of these.
local function is_nothing(file: string): boolean
	return string.match(file, "%.%a+$") ~= nil and table.find(IGNORED, string.match(file, "%.%a+$") :: string) ~= nil
end

-- Folders are the same for every spec file, so each is read once.
local listed: { [string]: any } = {}
local read_project: (path: string) -> any

-- `is_file`: its name says so already.
local function node_at(path: string, name: string?, is_file: boolean?): any
	local own = string.match(path, "([^/]+)/*$") :: string
	if is_file or fs.isFile(path) then
		if string.sub(path, -13) == ".project.json" then
			return read_project(path)
		end
		local stem, class = script_of(own)
		return if class then { name = name or stem, class = class, source = path, children = {} } else nil
	elseif not fs.isDir(path) then
		return nil
	end
	local known = listed[path]
	if not known then
		local files = fs.readDir(path)
		if table.find(files, "default.project.json") then
			known = read_project(path .. "/default.project.json")
		else
			known = { name = own, class = "Folder", children = {} }
			table.sort(files)
			for _, file in MODULE_FILES do
				if table.find(files, file) then
					local _, class = script_of(file)
					known.class, known.source = class, path .. "/" .. file
					break
				end
			end
			for _, file in files do
				if path .. "/" .. file ~= known.source and not is_nothing(file) then
					table.insert(known.children, node_at(path .. "/" .. file, nil, script_of(file) ~= nil))
				end
			end
		end
		listed[path] = known
	end
	if name and name ~= known.name then
		known = table.clone(known)
		known.name = name
	end
	return known
end

local function node_of(tree: any, name: string, dir: string, in_game: boolean?): any
	local at = tree["$path"]
	if type(at) == "table" then
		at = at.optional
	end
	local found = if at then node_at(join(dir, at), name) else nil
	local node = {
		name = name,
		-- Right under the game, a name alone stands for the service.
		class = tree["$className"] or (found and found.class) or (if in_game then name else "Folder"),
		source = found and found.source,
		children = if found then table.clone(found.children) else {},
	}
	for key, child in tree do
		if string.sub(key, 1, 1) ~= "$" then
			table.insert(node.children, node_of(child, key, dir, tree["$className"] == "DataModel"))
		end
	end
	return node
end

function read_project(path: string): any
	local project = serde.decode("json", fs.readFile(path))
	return node_of(project.tree, project.name or "project", string.match(path, "^(.*)/[^/]*$") or ".")
end

local tree = read_project(job.project)

-- Jest itself is replaced by the modules beside this one, and what else its packages have is of no use to a spec.
local function is_jest(path: string): boolean
	return string.find(path, "/@rbxts/jest%-globals/") ~= nil or string.find(path, "/@rbxts%-js/jest%-globals/") ~= nil
end
local function is_part_of_jest(path: string): boolean
	return string.find(path, "/@rbxts/jest[^/]*/") ~= nil or string.find(path, "/@rbxts%-js/jest[^/]*/") ~= nil
end

-- All that a spec may load, read before any runs. One after the other takes ten times as long.
local texts: { [string]: string } = {}
-- What roblox-ts puts beside a program, and whether a folder has an `init.spec`. Looked for here, as to ask a world for
-- them makes instances of all it has.
local runtime_source: string? = nil
local has_around = false
do
	local wanted = {}
	local function collect(node: any)
		if node.source and not is_part_of_jest(node.source) then
			table.insert(wanted, node.source)
			if string.find(node.source, "/RuntimeLib%.luau?$") then
				runtime_source = runtime_source or node.source
			end
			has_around = has_around or node.name == "init.spec"
		end
		for _, child in node.children do
			collect(child)
		end
	end
	collect(tree)
	local at, busy = 0, 16
	for _ = 1, busy do
		task.spawn(function()
			while at < #wanted do
				at += 1
				local path = wanted[at]
				-- One that cannot be read is only wrong for the spec that asks for it.
				local ok, text = pcall(fs.readFile, path)
				texts[path] = if ok then text else nil :: any
			end
			busy -= 1
		end)
	end
	while busy > 0 do
		task.wait()
	end
end

-- Compiled when it is first asked for, and once, though every spec file loads its modules anew.
local compiled: { [string]: any } = {}
local function code_of(path: string, name: string): any
	local code = compiled[path]
	if not code then
		if is_part_of_jest(path) then
			local package = string.match(path, "(@rbxts[%w%-]*/jest[^/]*)/")
			error(`{package} is a part of Jest, which \`bloodmoon test\` replaces: a spec can only import @rbxts/jest-globals`, 0)
		elseif not texts[path] then
			error(`cannot read {path}`, 0)
		end
		-- On the first line, so that every line keeps its number.
		local ok, made = pcall(luau.compile, "local script = ...; " .. texts[path], { optimizationLevel = 1, debugLevel = 2 })
		if not ok then
			-- "syntax error: 12: Expected ...", and Lune's own traceback.
			local line, why = string.match(tostring(made), "^syntax error: (%d+): ([^\n]*)")
			local text = if line then `{name}:{line}: {why}` else tostring(made)
			failure.raise(text, nil, nil, `{name}:{line or 1}`)
		end
		code = made
		compiled[path] = code
	end
	return code
end

-- What the spec that runs has loaded: by the name a script has in Roblox, which errors and tracebacks use, the
-- file it was read from. With `--watch`, a spec runs again when one of them has changed.
local names: { [string]: string } = {}

-- `jest.useFakeTimers().mock(...)`: those of `jest` that give `jest` itself.
local RETURNS_ITSELF: { [string]: boolean } = {}
for _, name in { "mock", "doMock", "setMock", "unmock", "dontMock", "resetModules", "isolateModules", "useFakeTimers", "useRealTimers" } do
	RETURNS_ITSELF[name] = true
end

local function run_spec(path: string)
	local began = os.clock()
	names = {}
	local output: { any } = {}
	local world = make_world({
		-- As a place that is open in Studio and does not play, which is where most specs run: both sides at once.
		is_server = true,
		is_client = true,
		now = function(): number
			return datetime.now().unixTimestampMillis / 1000
		end,
		print = function(kind: string, text: string)
			table.insert(output, { kind = kind, text = text })
		end,
	})
	local root = world.build(tree)
	local env = world.env
	for name, value in LANGUAGE do
		if rawget(env, name) == nil then
			env[name] = value
		end
	end

	local host: any = {
		typeof = world.typeof,
		-- The real one, as the program's may be faked.
		task = env.task,
		now = os.clock,
		wait_for = world.wait_for,
		seconds = job.seconds,
		env = env,
	}
	local timers = make_timers(host)
	host.waiting = function(): { string }
		local waits = world.waiting()
		for _, reason in timers.waiting() do
			table.insert(waits, reason)
		end
		return waits
	end
	host.show = make_show(host).line
	local expected = make_expect(host)
	host.expect = expected
	local chain = make_chain(host)
	host.chain = chain
	local core = make_core(host)
	local mocks = make_mock(host)
	local failures = core.failures
	world.on_error = core.thrown_aside
	env.coroutine = make_coroutine(core.thrown_aside)

	local for_jest = table.clone(core.jest)
	for_jest.expect = expected.expect
	for_jest.jest = mocks.jest
	for name, value in core.testez do
		env[name] = value
	end
	env.expect = chain.expect

	local uses_jest = false
	host.is_module = function(value: any): boolean
		return world.typeof(value) == "Instance" and value:IsA("ModuleScript")
	end
	host.replaced = function(module: any): any
		local source = world.source_of(module)
		if source and is_jest(source) then
			uses_jest = true
			return for_jest
		end
		return nil
	end
	host.load = function(module: any): any
		local source, name = world.source_of(module), module:GetFullName()
		if not source then
			error(`{name} has no source to load`, 0)
		end
		names[name] = source
		if string.sub(source, -5) == ".json" then
			return function()
				return serde.decode("json", texts[source])
			end
		end
		return luau.load(code_of(source, name), { debugName = "=" .. name, environment = env, injectGlobals = false })
	end
	host.failure_of = core.failure_of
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
		local module = runtime_source and world.find_source(runtime_source)
		return if module then env.require(module) else nil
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
		while has_around and folder and folder ~= root do
			local init = folder:FindFirstChild("init.spec")
			local source = init and world.source_of(init)
			if source and not string.find(texts[source] or "", "jest-globals", 1, true) then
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
		if string.find(texts[path] or "", "_G[script]", 1, true) then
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
		elseif not uses_jest and core.count() == 0 then
			error("there are no tests in this file: it neither imports @rbxts/jest-globals, nor exports a function as TestEZ wants", 0)
		end
		if uses_jest and core.count() == 0 then
			error("Your test suite must contain at least one test.", 0)
		end
	end

	local function add(message: string)
		table.insert(failures, core.failure_of(message))
	end
	local module = world.find_source(path)
	host.spec = module
	if not module then
		add("the Rojo project has no place for this file")
	else
		local is_loaded, wrong = false, nil
		env.task.spawn(function()
			local ok, why = xpcall(load_spec, core.failure_of, module)
			wrong = if ok then nil else why
			is_loaded = true
		end)
		local how = world.wait_for(function()
			return is_loaded
		end, 30)
		if how ~= "done" then
			local waits = host.waiting()
			add(if how == "stuck"
				then `the file never ends loading. {if #waits > 0 then `It waits for {table.concat(waits, ", ")}, and nothing` else "Nothing"} that is left can still go on.`
				else "the file takes more than 30 seconds to load")
		elseif wrong then
			table.insert(failures, wrong)
		elseif core.can_run() then
			core.run(function(result: any)
				result.kind = "test"
				result.file = path
				result.output = output
				output = {}
				say(result)
			end, if job.name
				then function(at: { string }): boolean
					return string.find(table.concat(at, " "), job.name, 1, true) ~= nil
				end
				else nil)
		end
	end
	mocks.reset()
	say({ kind = "file", file = path, seconds = os.clock() - began, failures = failures, output = output, names = names })
end

for _, path in job.specs do
	-- A fault of ours in one file must not take the others with it.
	local ok, why = xpcall(run_spec, function(thrown)
		return { kind = "failure", message = `bloodmoon test itself failed: {tostring(thrown)}`, trace = debug.traceback() }
	end, path)
	if not ok then
		say({ kind = "file", file = path, seconds = 0, failures = { why }, output = {}, names = names })
	end
end
