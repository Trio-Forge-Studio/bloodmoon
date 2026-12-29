-- Runs spec files in Roblox Studio, in Run mode or in Play mode: the counterpart of `host.luau`, with the real Roblox in
-- the place of the stand-ins. `studio_run.server.luau` is the script that calls it.
--
-- What the place needs, besides the user's tree with its scripts disabled:
--   a folder of ours in ServerScriptService with the script and the modules it needs, side by side
--   ServerScriptService.LoadStringEnabled, as modules are loaded anew for each spec file
--   on each ModuleScript the attribute BloodmoonFile, its Luau file; `studio_start.luau` adds BloodmoonSource
--   on the script the attribute BloodmoonJob: { specs = { run = { files }, play = { files } }, name = text?, seconds = number? }
--
-- Says the same lines of JSON as `host.luau`, each after a mark, with the number of its tests in that of a file, and some of
-- its own:
--   { kind = "session", mode }     the specs of this mode begin
--   { kind = "begins", file, name }   a file, or a test in it: the one to blame when nothing follows
--   { kind = "pulse" }             once a second. Without it a loop that never waits has stopped everything
--   { kind = "end", mode }         all are done
local HttpService = game:GetService("HttpService")
local Players = game:GetService("Players")
local ScriptContext = game:GetService("ScriptContext")

local failure = require("./failure")
-- Roblox does not tell what was thrown in a connection to a signal, unless it is a text. So the last failure is kept.
local last_failure: any = nil
local new_failure = failure.new
function failure.new(...: any): any
	last_failure = new_failure(...)
	return last_failure
end
function failure.raise(...: any): never
	return error(failure.new(...), 0)
end

local opening = require("./modules").opening
local spec = require("./spec")

-- Lines are cut at 100,000 bytes, so a long one is said in pieces: `+` after the mark when more follows.
local MARK = "@bloodmoon"
local PIECE = 50000
-- The output file is written 4096 bytes at a time. This many blanks bring out what was said before them.
local BLANKS = string.rep(" ", 4096)

-- Only ASCII, so that a piece never ends within a letter.
local function escaped(letter: string): string
	local code = utf8.codepoint(letter)
	if code < 0x10000 then
		return string.format("\\u%04x", code)
	end
	return string.format("\\u%04x\\u%04x", 0xD800 + (code - 0x10000) // 0x400, 0xDC00 + (code - 0x10000) % 0x400)
end

local function say(event: any)
	local text = string.gsub(HttpService:JSONEncode(event), "[\194-\244][\128-\191]+", escaped)
	while #text > PIECE do
		print(MARK .. "+" .. string.sub(text, 1, PIECE))
		text = string.sub(text, PIECE + 1)
	end
	print(MARK .. " " .. text)
end

local function bring_out()
	print(BLANKS)
end

-- When Roblox ends a thread, what looks at errors in it does not get to run, and a bare text is left.
local function make_whole(event: any)
	for i, wrong in event.failures do
		if type(wrong) ~= "table" then
			local text = if event.seconds > 1
				then string.format("Roblox stopped this after %.0f seconds without a wait. Is there a loop that never ends?", event.seconds)
				else tostring(wrong)
			event.failures[i] = new_failure(text, nil, nil, event.trace)
		end
	end
end

-- What `spec.luau` needs to run the file at `path`. Called in a script of its own, `own`: when that is destroyed, the threads and
-- connections that the spec has left end with it.
local function place_of(own: Script, path: string): spec.Place
	local output: { any } = {}
	local tests = 0
	local by_file: { [string]: ModuleScript } = {}
	local runtime: ModuleScript? = nil
	local has_around = false
	for _, module in game:QueryDescendants("ModuleScript") do
		local file = module:GetAttribute("BloodmoonFile")
		if type(file) == "string" then
			by_file[file] = by_file[file] or module
			if string.find(file, "/RuntimeLib%.luau?$") then
				runtime = runtime or module
			end
		end
		has_around = has_around or module.Name == "init.spec"
	end
	local function text_of(module: Instance): string?
		return module:GetAttribute("BloodmoonSource") :: any
	end

	local env: any = setmetatable({ _G = {}, shared = {} }, { __index = getfenv() })
	local function printed(kind: string)
		return function(...: any)
			local parts = table.pack(...)
			for i = 1, parts.n do
				parts[i] = tostring(parts[i])
			end
			table.insert(output, { kind = kind, text = table.concat(parts, " ") })
		end
	end
	env.print, env.warn = printed("print"), printed("warn")

	-- A thread that nobody waits for: the `coroutine` that `spec.luau` puts there tells what it throws, whole.
	local function started(run: any): any
		return if type(run) == "function" then env.coroutine.create(run) else run
	end
	local theirs = table.freeze(setmetatable({
		spawn = function(run: any, ...: any): any
			return task.spawn(started(run), ...)
		end,
		defer = function(run: any, ...: any): any
			return task.defer(started(run), ...)
		end,
		delay = function(seconds: any, run: any, ...: any): any
			return task.delay(seconds, started(run), ...)
		end,
	}, { __index = task }) :: any)
	env.task = theirs

	-- Roblox ends a loop that runs for ten seconds without waiting, and with it every thread that would run later in the
	-- same moment, also a deferred one. So a test never runs within a thread of ours, and a thread of ours that waits for
	-- it is woken twice: at once, so that a test does not cost a frame, and in the next frame, should the first be lost.
	local frame_began = os.clock()
	local function pass()
		if os.clock() - frame_began > 0.1 then
			-- Many short tests together must not reach the ten seconds.
			task.wait()
			frame_began = os.clock()
			return
		end
		local thread, is_waiting = coroutine.running(), true
		task.defer(function()
			if os.clock() - frame_began < 1 then
				is_waiting = false
				task.spawn(thread)
			end
		end)
		task.delay(0, function()
			if is_waiting then
				frame_began = os.clock()
				task.spawn(thread)
			end
		end)
		coroutine.yield()
	end

	return {
		env = env,
		typeof = typeof,
		task = { spawn = theirs.defer },
		now = os.clock,
		wait_for = function(done: () -> boolean, seconds: number): any
			local till = os.clock() + seconds
			if not done() then
				pass()
			end
			while not done() do
				if os.clock() > till then
					return "late"
				end
				task.wait()
				frame_began = os.clock()
			end
			return "done"
		end,
		-- Only asked of a test that is stuck, which nobody can know here.
		waiting = function(): { string }
			return {}
		end,
		say = function(event: any)
			make_whole(event)
			if event.kind == "file" then
				-- So that one that did not arrive is missed.
				event.tests = tests
				say(event)
				bring_out()
			else
				say(event)
				tests += 1
			end
		end,
		printed = function(): { any }
			local all = output
			output = {}
			return all
		end,
		-- Errors in connections to signals, and in what else no function of ours has started.
		listen = function(thrown_aside: (any, string) -> ())
			ScriptContext.Error:Connect(function(message: string, trace: string, from: Instance?)
				if from ~= own then
					return
				end
				-- "NAME, line 5 - function f", where a traceback has "NAME:5 function f".
				local at = string.gsub(string.gsub(trace, ", line (%d+)", ":%1"), " %- function", " function")
				local thrown: any = message
				if message == "Error occurred, no output from Luau." then
					-- The outermost place, as within `expect` the two are made on different lines.
					local where = string.match(at, "([^\n]+:%d+)[^\n]*%s*$")
					local is_that = last_failure and where and string.find(last_failure.trace, where, 1, true)
					thrown = if is_that then last_failure else "an error that is not a text, which Roblox does not show"
				end
				thrown_aside(thrown, at)
			end)
		end,
		in_roblox = true,
		module_of = function(file: string): any
			return by_file[file]
		end,
		file_of = function(module: any): string?
			return module:GetAttribute("BloodmoonFile")
		end,
		text_of = text_of,
		load = function(module: any, name: string): any
			local source = text_of(module)
			if not source then
				-- One that Roblox itself has put there.
				return function()
					return (require :: any)(module)
				end
			end
			-- On the first line, so that every line keeps its number.
			local run, why = loadstring(opening(source) .. source, "=" .. name)
			if not run then
				failure.raise(why, nil, nil, string.match(why, "^(.-:%d+): ") or `{name}:1`)
			end
			return setfenv(run, env)
		end,
		runtime = runtime,
		has_around = has_around,
		begins = function(name: string?)
			say({ kind = "begins", file = path, name = name })
			bring_out()
		end,
		-- With deferred signals, an error in a connection is told a little later.
		settle = function()
			for _ = 1, 3 do
				pass()
			end
		end,
	}
end

-- What a spec may change, but for the services themselves: it is put back before each file.
local SERVICES = {
	"Workspace", "Lighting", "ReplicatedFirst", "ReplicatedStorage", "ServerScriptService", "ServerStorage",
	"StarterGui", "StarterPack", "SoundService", "Teams",
}

-- Takes the tree of the place away, and gives a function that puts a new copy of it in the place of what is there. It is
-- copied as one, so that what leads from one service to another, as an ObjectValue does, still leads into the copy.
local function keep_tree(ours: Instance): () -> ()
	local function is_theirs(child: Instance): boolean
		return child ~= ours
			and not child:IsA("Terrain")
			and not child:IsA("Camera")
			and not (child:IsA("Model") and Players:GetPlayerFromCharacter(child))
	end
	local kept = Instance.new("Folder")
	for _, name in SERVICES do
		local folder = Instance.new("Folder")
		folder.Name, folder.Parent = name, kept
		for _, child in game:GetService(name):GetChildren() do
			if is_theirs(child) then
				child.Parent = folder
			end
		end
	end
	for _, any in kept:GetDescendants() do
		any.Archivable = true
	end
	return function()
		local copy = kept:Clone()
		for _, folder in copy:GetChildren() do
			local service = game:GetService(folder.Name)
			for _, child in service:GetChildren() do
				if is_theirs(child) then
					-- Some that Roblox has put there cannot be taken away.
					pcall(child.Destroy, child)
				end
			end
			for _, child in folder:GetChildren() do
				child.Parent = service
			end
		end
	end
end

-- The first frames of a session take up to two seconds each, which would count for the first test.
local function settle()
	local quick, till = 0, os.clock() + 10
	while quick < 5 and os.clock() < till do
		quick = if task.wait() < 0.1 then quick + 1 else 0
	end
end

-- Runs all spec files of this session, each in a copy of the script `own`.
local function run_all(own: Script)
	local mode = own:GetAttribute("BloodmoonMode") :: string
	local job = HttpService:JSONDecode(own:GetAttribute("BloodmoonJob") :: string)
	local ours = own.Parent :: Instance
	say({ kind = "session", mode = mode })
	task.spawn(function()
		while true do
			say({ kind = "pulse" })
			bring_out()
			task.wait(1)
		end
	end)
	local player: Player? = nil
	if mode == "play" then
		player = Players:GetPlayers()[1] or Players.PlayerAdded:Wait()
	end
	settle()
	local put_back = keep_tree(ours)
	for _, path in job.specs[mode] do
		put_back()
		if player and Players.CharacterAutoLoads then
			player:LoadCharacterAsync()
		end
		local one = own:Clone()
		one:SetAttribute("BloodmoonSpec", path)
		one.Parent = ours
		-- It may have run to its end already, so an event would be missed.
		while not one:GetAttribute("BloodmoonDone") do
			task.wait()
		end
		one:Destroy()
	end
	say({ kind = "end", mode = mode })
	bring_out()
	game:GetService("StudioTestService"):EndTest({ mode = mode })
end

return {
	run = function(own: Script)
		local path = own:GetAttribute("BloodmoonSpec") :: string?
		if not path then
			return run_all(own)
		end
		local job = HttpService:JSONDecode(own:GetAttribute("BloodmoonJob") :: string)
		spec.run(place_of(own, path), job, path)
		own:SetAttribute("BloodmoonDone", true)
	end,
}
