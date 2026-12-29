-- Runs spec files in `bloodmoon-luau`, whose `host` gives files and loads Luau: `apps/bloodmoon-luau/src/machine.blood` says what is
-- in it. This is the only file here that knows it.
--
--   bloodmoon-luau host.luau JOB.json
--
-- The job: { tree = the file with the instances of the game, as `packages/testing/src/tree.blood` writes it, specs = { Luau files },
-- name = text a test's name must have?, seconds = how long a test may take?, pause = how many real seconds may pass
-- without a wait?, sides = { [a Luau file] = { side = "server" or "client", service = where its file is in the game, is_asked =
-- whether its first lines say so } } for the specs that do not run as both, coverage = { the Luau files whose lines are counted }? }. For each spec it tells lines of JSON: one per
-- test, then one for the file. At the end comes one for each file of `coverage`, with how often its lines ran. The Luau of
-- the program under test is only loaded here, never changed.
local failure = require("./failure")
local json = require("./roblox/json")
local make_world = require("./roblox")
local missing = require("./roblox/missing")
local opening = require("./modules").opening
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
	table = table.freeze(table.clone(table)),
}
-- Roblox's own part of `debug` is for its profiler, where nothing is to be seen here.
do
	local library: any = table.clone(debug)
	for _, name in { "profilebegin", "profileend", "setmemorycategory", "resetmemorycategory" } do
		library[name] = function() end
	end
	LANGUAGE.debug = table.freeze(library)
	library = table.clone(utf8)
	-- Its tables of Unicode are loaded when a spec first asks, so that the others pay nothing.
	local graphemes: any = nil
	library.graphemes = function(...)
		if select("#", ...) == 0 then
			error("missing argument #1 to 'graphemes' (string expected)", 2)
		end
		graphemes = graphemes or require("./graphemes")
		local text, i, j = ...
		return graphemes(text, i, j, 2)
	end
	-- These need more tables of Unicode, which Luau does not have.
	for _, name in { "nfcnormalize", "nfdnormalize" } do
		library[name] = function()
			missing.raise(`utf8.{name}`, nil, 2)
		end
	end
	LANGUAGE.utf8 = table.freeze(library)
end

-- Read when a spec first asks for it, and once. `false` is none.
local texts: { [string]: string | false } = {}
local function text_at(path: string): string?
	if texts[path] == nil then
		texts[path] = machine.read(path) or false
	end
	return texts[path] or nil
end

local tree = json.decode(machine.read(job.tree) or error(`cannot read {job.tree}`, 0))

-- The path of a script's Luau, or where its code is in the file `tree.code` when it has no file of its own.
type Source = string | { at: number, size: number }
local function code_of(source: Source): string?
	if type(source) == "string" then
		return text_at(source)
	end
	local all = text_at(tree.code)
	return if all then string.sub(all, source.at + 1, source.at + source.size) else nil
end

-- Long texts of properties are there too.
local function text_of(source: Source): string
	return code_of(source) or error(`cannot read {tree.code}`, 0)
end

-- Compiled when it is first asked for, and once, though every spec file loads its modules anew.
local compiled: { [Source]: any } = {}

-- How often each line ran on which a statement begins, for the files of `job.coverage`.
local counts: { [Source]: { [number]: number } } = {}
for _, path in job.coverage or {} do
	counts[path] = {}
end
-- What the spec that runs has loaded of them: Luau keeps the counts with the function.
local counted: { { run: any, source: Source } } = {}

-- Why a spec runs as one side, and what to do when it should not.
local function note_of(given: any): string
	local who = if given.side == "client" then "a player" else "the server"
	return if given.is_asked
		then `This spec runs as {who}, as \`// @test-side {given.side}\` in its first lines asks. For a test of both sides, write \`both\` there.`
		else `This spec runs as {who}, as its file ends up in {given.service}. If it tests both sides, write \`// @test-side both\` in its first line.`
end

local function place_of(path: string): spec.Place
	local output: { any } = {}
	local given = job.sides and job.sides[path]
	local world = make_world({
		-- Both sides at once is as a place that is open in Studio and does not play.
		is_server = not given or given.side == "server",
		is_client = not given or given.side == "client",
		spec = given and { note = note_of(given), stands_in = given.service },
		now = os.time,
		print = function(kind: string, text: string)
			table.insert(output, { kind = kind, text = text })
		end,
		text_at = text_of,
		layout = { open = machine.layout, solve = machine.solve },
	})
	world.build(tree.root)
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
		visits = world.visits,
		say = function(event: any)
			machine.tell(json.encode(event) .. "\n")
		end,
		printed = function(): { any }
			local all = output
			output = {}
			return all
		end,
		listen = function(thrown_aside: (any, string) -> (), running: () -> any)
			world.on_error, world.whose = thrown_aside, running
		end,
		owner = world.owner,
		module_of = function(): any
			-- The tree has only `/`, on Windows too.
			local is_windows = string.match(path, "^%a:") or string.match(path, "^\\\\")
			return world.find_source(if is_windows then (string.gsub(path, "\\", "/")) else path)
		end,
		file_of = function(module: any): string?
			local source = world.source_of(module)
			return if type(source) == "string" then source else nil
		end,
		text_of = function(module: any): string?
			local source = world.source_of(module)
			return if source then code_of(source) else nil
		end,
		load = function(module: any, name: string): any
			local source = world.source_of(module)
			if not source then
				error(`{name} has no source to load`, 0)
			end
			local text = code_of(source)
			if not text then
				error(`cannot read {if type(source) == "string" then source else tree.code}`, 0)
			end
			-- On the first line, so that every line keeps its number.
			compiled[source] = compiled[source] or machine.compile(opening(text) .. text, counts[source] ~= nil)
			local run, why = machine.load(compiled[source], "=" .. name, env)
			if not run then
				failure.raise(why, nil, nil, string.match(why, "^(.-:%d+): ") or `{name}:1`)
			end
			if counts[source] then
				table.insert(counted, { run = run, source = source })
			end
			return run
		end,
		runtime = tree.runtime and world.find_source(tree.runtime),
		has_around = tree.has_around,
	}
end

for _, path in job.specs do
	spec.run(place_of(path), job, path)
	for _, one in counted do
		machine.counts(one.run, counts[one.source])
	end
	table.clear(counted)
end

for _, path in job.coverage or {} do
	-- What no spec loads is compiled and never run, so all its lines are there with a zero.
	local text = if compiled[path] then nil else text_at(path)
	local run = text and machine.load(machine.compile(text, true), "=" .. path, {})
	if run then
		machine.counts(run, counts[path])
	end
	local lines = {}
	for line, count in counts[path] do
		table.insert(lines, { line, count })
	end
	machine.tell(json.encode({ kind = "coverage", file = path, lines = lines }) .. "\n")
end
