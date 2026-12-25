-- Runs spec files in `bloodmoon-luau`, whose `host` gives files and loads Luau: `machine/src/machine.blood` says what is
-- in it. This is the only file here that knows it.
--
--   bloodmoon-luau host.luau JOB.json
--
-- The job: { project = the Rojo project file, specs = { Luau files }, name = text a test's name must have?,
-- seconds = how long a test may take?, pause = how many real seconds may pass without a wait? }. For each spec it tells
-- lines of JSON: one per test, then one for the file. The Luau of the program under test is only loaded here, never changed.
local failure = require("./failure")
local json = require("./roblox/json")
local make_world = require("./roblox")
local spec = require("./spec")
local machine = host

local job = json.decode(machine.read("job"))
-- As in Roblox, which ends a script that runs that long without waiting.
local PAUSE = job.pause or 10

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

-- The only two functions that make a path. It always has `/`, which Windows takes too.
local is_windows = string.match(job.project, "^%a:") or string.match(job.project, "^\\\\")
local function slashed(path: string): string
	return if is_windows then (string.gsub(path, "\\", "/")) else path
end
local function join(dir: string, name: string): string
	name = slashed(name)
	if string.sub(name, 1, 1) == "/" or string.match(name, "^%a:") then
		return name
	end
	-- Without `..`, as people read these paths in messages.
	for _, part in string.split(name, "/") do
		local above, last = string.match(dir, "^(.-)/?([^/]+)$")
		if part == ".." and last and last ~= ".." and last ~= "." then
			dir = if above == "" and string.sub(dir, 1, 1) ~= "/" then "." else above
		elseif part ~= "." and part ~= "" then
			dir = if dir == "." then part else dir .. "/" .. part
		end
	end
	return dir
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

-- Read when a spec first asks for it, and once. `false` is none.
local texts: { [string]: string | false } = {}
local function text_at(path: string): string?
	if texts[path] == nil then
		texts[path] = machine.read(path) or false
	end
	return texts[path] or nil
end

-- Folders are the same for every spec file, so each is read once.
local listed: { [string]: any } = {}
local read_project: (path: string) -> any
local file_node: (path: string, file: string, name: string?) -> any
-- What roblox-ts puts beside a program, and whether a folder has an `init.spec`. Looked for here, as to ask a world for
-- them makes instances of all it has.
local runtime_source: string? = nil
local has_around = false

local function folder_node(path: string, own: string): any
	if listed[path] then
		return listed[path]
	end
	local names = machine.list(path)
	if not names then
		return nil
	end
	local node: any
	if table.find(names, "default.project.json") then
		node = read_project(join(path, "default.project.json"))
	else
		node = { name = own, class = "Folder", children = {} }
		local itself: string? = nil
		for _, file in MODULE_FILES do
			if table.find(names, file) then
				local _, class = script_of(file)
				itself, node.class, node.source = file, class, join(path, file)
				break
			end
		end
		for _, name in names do
			if string.sub(name, -1) == "/" then
				local folder = string.sub(name, 1, -2)
				table.insert(node.children, folder_node(join(path, folder), folder))
			elseif name ~= itself then
				table.insert(node.children, file_node(join(path, name), name))
			end
		end
	end
	listed[path] = node
	return node
end

function file_node(path: string, file: string, name: string?): any
	if string.sub(file, -13) == ".project.json" then
		return read_project(path)
	end
	local stem, class = script_of(file)
	if not class then
		return nil
	end
	if string.match(file, "^RuntimeLib%.luau?$") then
		runtime_source = runtime_source or path
	end
	has_around = has_around or stem == "init.spec"
	return { name = name or stem, class = class, source = path, children = {} }
end

local function node_of(tree: any, name: string, dir: string, in_game: boolean?): any
	local at = tree["$path"]
	if type(at) == "table" then
		at = at.optional
	end
	local found = nil
	if at then
		local path = join(dir, at)
		local own = string.match(path, "([^/]+)$") or path
		found = folder_node(path, own)
		if not found and text_at(path) then
			found = file_node(path, own, name)
		end
	end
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
	local text = text_at(path)
	if not text then
		error(`cannot read {path}`, 0)
	end
	local ok, project = pcall(json.decode, text)
	if not ok or type(project) ~= "table" or type(project.tree) ~= "table" then
		error(`{path} is no Rojo project`, 0)
	end
	return node_of(project.tree, project.name or "project", string.match(path, "^(.*)/[^/]*$") or ".")
end

local tree = read_project(slashed(job.project))

-- Compiled when it is first asked for, and once, though every spec file loads its modules anew.
local compiled: { [string]: any } = {}

local function place_of(path: string): spec.Place
	local output: { any } = {}
	local world = make_world({
		-- As a place that is open in Studio and does not play, which is where most specs run: both sides at once.
		is_server = true,
		is_client = true,
		now = os.time,
		print = function(kind: string, text: string)
			table.insert(output, { kind = kind, text = text })
		end,
	})
	world.build(tree)
	local env = world.env
	for name, value in LANGUAGE do
		if rawget(env, name) == nil then
			env[name] = value
		end
	end

	-- The program runs in coroutines, and the machine stops them when they take too long. Such a one can never go on, so
	-- the test has failed. Asking also begins the next stretch without a wait.
	local is_stopped = false
	local function look()
		local why, trace = machine.limit(PAUSE)
		if why then
			is_stopped = true
			local message = if why == "took too long"
				then `Stopped after {PAUSE} seconds without a wait. Is there a loop that never ends?`
				else `Stopped, as it {why}. Is there a loop that never ends?`
			world.on_error(failure.new(message), trace or "")
		end
	end
	-- As it is now, for a program may be given another one.
	local task = env.task
	return {
		env = env,
		typeof = world.typeof,
		task = {
			spawn = function(work: any, ...: any): any
				look()
				is_stopped = false
				local thread = task.spawn(work, ...)
				look()
				return thread
			end,
		},
		now = os.clock,
		wait_for = function(done: () -> boolean, seconds: number): any
			local how = world.wait_for(function()
				look()
				return is_stopped or done()
			end, seconds)
			machine.limit(0)
			return how
		end,
		waiting = world.waiting,
		say = function(event: any)
			machine.tell(json.encode(event) .. "\n")
		end,
		printed = function(): { any }
			local all = output
			output = {}
			return all
		end,
		listen = function(thrown_aside: (any, string) -> ())
			world.on_error = thrown_aside
		end,
		module_of = function(): any
			return world.find_source(slashed(path))
		end,
		file_of = world.source_of,
		text_of = function(module: any): string?
			local source = world.source_of(module)
			return if source then text_at(source) else nil
		end,
		load = function(module: any, name: string): any
			local source = world.source_of(module)
			if not source then
				error(`{name} has no source to load`, 0)
			end
			local text = text_at(source)
			if not text then
				error(`cannot read {source}`, 0)
			end
			if string.sub(source, -5) == ".json" then
				return function()
					return json.decode(text)
				end
			end
			-- On the first line, so that every line keeps its number.
			compiled[source] = compiled[source] or machine.compile("local script = ...; " .. text)
			local run, why = machine.load(compiled[source], "=" .. name, env)
			if not run then
				failure.raise(why, nil, nil, string.match(why, "^(.-:%d+): ") or `{name}:1`)
			end
			return run
		end,
		runtime = runtime_source and world.find_source(runtime_source),
		has_around = has_around,
	}
end

for _, path in job.specs do
	spec.run(place_of(path), job, path)
end
