-- Runs spec files in Lune. The only file here that knows Lune: another machine gets a file like it.
--
--   lune run host.luau JOB.json
--
-- The job: { project = the Rojo project file, specs = { Luau files }, name = text a test's name must have?,
-- seconds = how long a test may take? }. For each spec it prints lines of JSON: one per test, then one for
-- the file. The Luau of the program under test is only loaded here, never changed.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")
local stdio = require("@lune/stdio")

local make_core = require("./core")
local make_expect = require("./expect").make
local make_chain = require("./chain").make
local make_mock = require("./mock").make
local make_show = require("./show").make
local make_world = require("./roblox")

local job = serde.decode("json", fs.readFile(process.args[1]))
-- What Luau itself gives every script. The rest is the world's, or an error.
local LANGUAGE = {
	assert = assert, bit32 = bit32, buffer = buffer, coroutine = coroutine, debug = debug, error = error, getfenv = getfenv,
	getmetatable = getmetatable, ipairs = ipairs, math = math, newproxy = newproxy, next = next, os = os, pairs = pairs,
	pcall = pcall, rawequal = rawequal, rawget = rawget, rawlen = rawlen, rawset = rawset, select = select, setfenv = setfenv,
	setmetatable = setmetatable, string = string, table = table, tonumber = tonumber, tostring = tostring, type = type,
	unpack = unpack, utf8 = utf8, vector = vector, xpcall = xpcall, _VERSION = _VERSION,
}
local MODULE_FILES = { "init.luau", "init.lua", "init.server.luau", "init.server.lua", "init.client.luau", "init.client.lua" }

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
	return nil, nil
end

-- Folders are the same for every spec file, so each is read once.
local listed: { [string]: any } = {}
local read_project: (path: string) -> any

local function node_at(path: string, name: string?): any
	local own = string.match(path, "([^/]+)/*$") :: string
	if fs.isFile(path) then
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
		if fs.isFile(path .. "/default.project.json") then
			known = read_project(path .. "/default.project.json")
		else
			known = { name = own, class = "Folder", children = {} }
			local files = fs.readDir(path)
			table.sort(files)
			for _, file in MODULE_FILES do
				if table.find(files, file) then
					local _, class = script_of(file)
					known.class, known.source = class, path .. "/" .. file
					break
				end
			end
			for _, file in files do
				if path .. "/" .. file ~= known.source then
					table.insert(known.children, node_at(path .. "/" .. file))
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

-- Compiled once, though every spec file loads its modules anew.
local compiled: { [string]: any } = {}
local function code_of(path: string): any
	local code = compiled[path]
	if not code then
		-- On the first line, so that every line keeps its number.
		code = luau.compile("local script = ...; " .. fs.readFile(path), { optimizationLevel = 1, debugLevel = 2 })
		compiled[path] = code
	end
	return code
end

-- By the name a script has in Roblox, which errors and tracebacks use: the file it was read from.
local names: { [string]: string } = {}

local LOADING = {}

local function run_spec(path: string)
	local began = os.clock()
	local output: { any } = {}
	local world = make_world({
		is_server = true,
		now = os.clock,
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
		task = env.task,
		now = os.clock,
		wait_for = world.wait_for,
		waiting = world.waiting,
		seconds = job.seconds,
		env = env,
	}
	host.show = make_show(host).line
	local expected = make_expect(host)
	host.expect = expected
	local core = make_core(host)
	local mocks = make_mock(host)
	local chain = make_chain(host)

	local for_jest = table.clone(core.jest)
	for_jest.expect = expected.expect
	for_jest.jest = mocks.jest
	for name, value in core.testez do
		env[name] = value
	end
	env.expect = chain.expect

	local loaded: { [any]: any } = {}
	local function load(module: any): any
		local source = world.source_of(module)
		if not source then
			error(`{module:GetFullName()} has no source to load`, 0)
		elseif string.find(source, "@rbxts%-?j?s?/jest%-globals/") then
			return for_jest
		end
		local name = module:GetFullName()
		names[name] = source
		local answers = table.pack(luau.load(code_of(source), { debugName = "=" .. name, environment = env, injectGlobals = false })(module))
		if answers.n ~= 1 then
			error("Module code did not return exactly one value", 0)
		end
		return answers[1]
	end
	function env.require(module: any): any
		if world.typeof(module) ~= "Instance" or not module:IsA("ModuleScript") then
			error("Attempted to call require with invalid argument(s).", 2)
		end
		local known = loaded[module]
		if known == LOADING then
			error("Requested module was required recursively", 2)
		elseif known then
			-- One that failed fails again, with what was wrong the first time.
			if known.wrong ~= nil then
				error(known.wrong, 0)
			end
			return known.value
		end
		loaded[module] = LOADING
		local ok, value = xpcall(load, function(thrown)
			return core.failure_of(thrown)
		end, module)
		if ok then
			loaded[module] = { value = value }
			return value
		end
		loaded[module] = { wrong = value }
		error(value, 0)
	end

	local failures = core.failures
	world.on_error = function(thrown: any, trace: string)
		local wrong = core.failure_of(thrown)
		wrong.trace = trace
		table.insert(failures, wrong)
	end

	local function find(at: any): any
		if world.source_of(at) == path then
			return at
		end
		for _, child in at:GetChildren() do
			local found = find(child)
			if found then
				return found
			end
		end
		return nil
	end
	-- The code of a package asks `_G` for the runtime library, where `TS.import` leaves it for each module it
	-- loads. Nothing imported the spec, so it is left there before.
	local function loaded_by_import(module: any): any
		local include = root:GetService("ReplicatedStorage"):FindFirstChild("rbxts_include")
		local runtime = include and include:FindFirstChild("RuntimeLib")
		if runtime then
			env._G[module] = env.require(runtime)
		end
		return env.require(module)
	end

	local module = find(root)
	if not module then
		table.insert(failures, { kind = "failure", message = "the Rojo project has no place for this file", trace = "" })
	else
		local is_loaded = false
		env.task.spawn(function()
			local ok, value = xpcall(loaded_by_import, core.failure_of, module)
			if not ok then
				table.insert(failures, value)
			elseif type(value) == "function" then
				-- TestEZ: a spec gives a function that declares its tests, `export = () => { ... }`.
				local declared, why = xpcall(value, core.failure_of)
				if not declared then
					table.insert(failures, why)
				end
			end
			is_loaded = true
		end)
		if not is_loaded and world.wait_for(function() return is_loaded end, 30) ~= "done" then
			table.insert(failures, { kind = "failure", message = `the file never ends loading. It waits for {table.concat(world.waiting(), ", ")}`, trace = "" })
		end
		if #failures == 0 then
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
	say({ kind = "file", file = path, seconds = os.clock() - began, failures = failures, output = output, names = names })
end

for _, path in job.specs do
	run_spec(path)
end
