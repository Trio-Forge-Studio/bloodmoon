-- A world for a test, and what the tests of the stand-ins ask of it.

local make = require("../roblox")

local help = {}

-- `said` has what was printed, `thrown` the errors of threads nobody waits for. `more` are other options of the world.
function help.world(client: boolean?, more: { [string]: any }?): any
	local said, thrown = {}, {}
	local options: any = {
		is_server = not client,
		now = function()
			return 1_700_000_000
		end,
		print = function(kind, text)
			table.insert(said, `{kind}: {text}`)
		end,
	}
	for name, value in more or {} do
		options[name] = value
	end
	local world: any = make(options)
	world.on_error = function(value)
		table.insert(thrown, tostring(value))
	end
	world.said, world.thrown = said, thrown
	return world
end

-- Runs `work` in a thread of its own until it ends, and gives how the wait ended.
function help.run(world: any, work: () -> (), seconds: number?): string
	local thread = coroutine.create(work)
	local ok, thrown = coroutine.resume(thread)
	if not ok then
		error(thrown, 0)
	end
	return world.wait_for(function()
		return coroutine.status(thread) == "dead"
	end, seconds or 60)
end

function help.same(got: any, wanted: any)
	if got ~= wanted then
		error(`expected {tostring(wanted)}, got {tostring(got)}`, 2)
	end
end

function help.near(got: number, wanted: number, within: number?)
	if not (math.abs(got - wanted) <= (within or 1e-6)) then
		error(`expected about {wanted}, got {got}`, 2)
	end
end

function help.list(got: { any }, wanted: string)
	local texts = {}
	for at, value in got do
		texts[at] = tostring(value)
	end
	local text = table.concat(texts, " ")
	if text ~= wanted then
		error(`expected "{wanted}", got "{text}"`, 2)
	end
end

-- The text must be in the error, or be all of it when `whole`.
function help.raises(work: () -> (), text: string)
	local ok, thrown = pcall(work)
	if ok then
		error(`expected an error with "{text}", got none`, 2)
	elseif not string.find(tostring(thrown), text, 1, true) then
		error(`expected an error with "{text}", got "{tostring(thrown)}"`, 2)
	end
end

return help
