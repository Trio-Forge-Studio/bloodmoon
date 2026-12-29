-- A game for a test: a world of our test machine, and the modules of this package loaded in it.
local make = require("../../testing/luau/roblox")

local here = string.match(host.read("script") :: string, "^(.*)/") or "."
-- The core of `bloodmoon/state`.
local CORE = "../../library/modules/state/init.luau"

local LANGUAGE = {
	"assert", "error", "getmetatable", "ipairs", "newproxy", "next", "pairs", "pcall", "rawequal", "rawget", "rawlen", "rawset", "select",
	"setmetatable", "tonumber", "tostring", "type", "xpcall", "bit32", "buffer", "math", "string", "table", "utf8", "debug", "coroutine",
}

local help = {}

local function read(path: string): string
	return host.read(`{here}/{path}`) or error(`cannot read {here}/{path}`, 0)
end

-- `functions`: give all that the module declares, as nothing is cut away here.
local function load(name: string, source: string, env: any, requires: { [string]: any }, functions: boolean): any
	if functions then
		local names = {}
		for found in string.gmatch("\n" .. source, "\nlocal function (%w+)") do
			table.insert(names, `{found} = {found}`)
		end
		source ..= `\nreturn \{ {table.concat(names, ", ")} \}`
		source = string.gsub(source, "require%(script%.([%w%.]+)%)", 'require("%1")')
	end
	local own = setmetatable({
		require = function(path: string)
			return requires[path] or error(`{name} asks for {path}`, 0)
		end,
	}, { __index = env })
	local run, why = host.load(host.compile(source), "=" .. name, own)
	return (run or error(why, 0))()
end

-- `said`: what was printed and warned. `reports`: the errors that came to `core.report`. `thrown`: those of coroutines nobody waits for.
function help.new(options: { [string]: any }?): any
	local said, thrown, reports = {}, {}, {}
	local given: any = {
		is_server = true,
		now = function()
			return 1_700_000_000
		end,
		print = function(kind, text)
			table.insert(said, `{kind}: {text}`)
		end,
	}
	for name, value in options or {} do
		given[name] = value
	end
	local world: any = make(given)
	world.on_error = function(value)
		table.insert(thrown, tostring(value))
	end
	local env = world.env
	for _, name in LANGUAGE do
		if rawget(env, name) == nil then
			env[name] = getfenv()[name]
		end
	end
	local core = load("state", read(CORE), env, {}, false)
	core.report = function(err, scope, trace)
		table.insert(reports, { text = tostring(err), scope = scope, trace = trace })
	end
	local effect = load("effect", read("../modules/framework/effect.luau"), env, { ["Parent.Parent.state"] = core }, true)
	if not effect.suspend then
		-- Until `effect.luau` has its own: a wait that a stop ends.
		local asleep: { [thread]: boolean } = setmetatable({}, { __mode = "k" }) :: any
		local stopped = {}
		function effect.suspend(): (any, any)
			local thread = coroutine.running()
			asleep[thread] = true
			return coroutine.yield()
		end
		function effect.wake(thread: thread, value: any)
			if asleep[thread] and coroutine.status(thread) == "suspended" then
				asleep[thread] = nil
				env.task.spawn(thread, nil, value)
			end
		end
		effect.stopped = stopped
	end
	local it: any = load("structure", read("../modules/framework/structure.luau"), env, { ["Parent.Parent.state"] = core, ["Parent.effect"] = effect }, true)
	local game: any = { world = world, env = env, core = core, effect = effect, it = it, said = said, thrown = thrown, reports = reports, log = {}, task = env.task }
	function game.note(text: any)
		table.insert(game.log, tostring(text))
	end
	-- Lets `seconds` go by.
	function game.pass(seconds: number)
		local isOver = false
		env.task.delay(seconds, function()
			isOver = true
		end)
		world.wait_for(function()
			return isOver
		end, seconds + 1)
	end
	-- Lets what is deferred run, and a frame go by.
	function game.settle()
		game.pass(1 / 60)
	end
	-- Runs `run` as the code of a test does, in a session of its own.
	function game.test(run: () -> (), from: any?): any
		local session = it.newSession("the test", from)
		env.task.spawn(function()
			core.runIn(session.scope, run)
		end)
		return session
	end
	function game.finish(session: any)
		local isOver = false
		env.task.spawn(function()
			it.endSession(session)
			isOver = true
		end)
		return function()
			return isOver
		end
	end
	-- Closes the server, as Roblox does: what `BindToClose` was given runs.
	local onClose: { () -> () } = {}
	game.close = function()
		for _, run in onClose do
			env.task.spawn(function()
				run()
				game.note("closed")
			end)
		end
	end
	local real = env.game
	local stand = setmetatable({}, {
		__index = function(_, key)
			if key == "BindToClose" then
				return function(_, run)
					table.insert(onClose, run)
				end
			elseif key == "GetService" then
				return function(_, name)
					return real:GetService(name)
				end
			end
			return real[key]
		end,
	})
	env.game = stand
	return game
end

function help.raises(work: () -> (), text: string)
	local ok, thrown = pcall(work)
	if ok then
		error(`expected an error with "{text}", got none`, 2)
	elseif not string.find(tostring(thrown), text, 1, true) then
		error(`expected an error with "{text}", got "{tostring(thrown)}"`, 2)
	end
end

function help.same(got: any, wanted: any)
	if got ~= wanted then
		error(`expected {tostring(wanted)}, got {tostring(got)}`, 2)
	end
end

-- What happened, in one line. Empties the log.
function help.log(game: any, wanted: string)
	local text = table.concat(game.log, ", ")
	table.clear(game.log)
	if text ~= wanted then
		error(`expected "{wanted}"\n     got "{text}"`, 2)
	end
end

-- The errors that were reported, each a line. Empties the list.
function help.reported(game: any, wanted: string)
	local lines = {}
	for _, one in game.reports do
		table.insert(lines, (string.gsub(one.text, "[%w_/%.%-]+:%d+: ", "")))
	end
	for _, one in game.thrown do
		table.insert(lines, `THROWN {one}`)
	end
	table.clear(game.reports)
	table.clear(game.thrown)
	local text = table.concat(lines, "\n")
	if text ~= wanted then
		error(`expected reports:\n{wanted}\ngot:\n{text}`, 2)
	end
end

return help
