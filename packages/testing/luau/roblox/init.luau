-- A new, empty Roblox: the globals of one, with its own tree and its own time. Each spec file gets one of these.
-- What is here and what is not: `docs/testing/standins.md`.

local kind = require("@self/kind")
local missing = require("@self/missing")
local classes = require("@self/classes")
local members = require("@self/members")
local make_clock = require("@self/clock")
local make_instances = require("@self/instance")
local make_datamodel = require("@self/datamodel")
local make_debris = require("@self/debris")
local make_lighting = require("@self/lighting")
local make_scripts = require("@self/scripts")
local make_runservice = require("@self/runservice")
local make_collection = require("@self/collection")
local make_bindables = require("@self/bindable")
local make_spatial = require("@self/spatial")
local make_text = require("@self/text")
local make_layout = require("@self/layout")
local make_httpservice = require("@self/httpservice")
local make_players = require("@self/players")
local make_character = require("@self/character")
local make_visits = require("@self/visits")
local make_reflection = require("@self/reflection")
local make_input = require("@self/input")
local make_tweens = require("@self/tween")
local enum = require("@self/enum")
local vectors = require("@self/vector")
local udims = require("@self/udim")
local colors = require("@self/color")
local ranges = require("@self/range")
local brickcolors = require("@self/brickcolor")
local grid = require("@self/grid")
local params = require("@self/params")
local physical = require("@self/physical")
local volumes = require("@self/volume")
local cframe = require("@self/cframe")
local tweeninfo = require("@self/tweeninfo")
local font = require("@self/font")
local make_random = require("@self/random")
local make_datetime = require("@self/datetime")
local make_cloud = require("@self/cloud")
local make_pages = require("@self/pages")
local make_datastores = require("@self/datastore")
local make_memorystores = require("@self/memorystore")

export type Options = {
	is_server: boolean,
	-- Unless it says otherwise, a world is one of the two. One that is both is as a place open in Studio that is not playing,
	-- which is where most tests run: there a remote reaches its own computer.
	is_client: boolean?,
	-- For a world of one side that runs a spec, whose test plays the other side as well: remotes go both ways, and it knows that it
	-- runs in Studio. What only the server sees is there for a client, but empty, unless the spec itself stands in it. `note`
	-- goes with the errors that come from the side.
	spec: { note: string, stands_in: string? }?,
	-- "Immediate" when absent, which is what a place without the setting has. Studio's templates have "Deferred".
	signal_behavior: ("Immediate" | "Deferred")?,
	-- Seconds since 1970, asked once: the world's time goes on from there by itself.
	now: () -> number,
	print: (kind: "print" | "warn" | "error", text: string) -> (),
	-- The text that a tree has elsewhere: `build` says where in a tree.
	text_at: ((where: any) -> string)?,
	-- The stores, for worlds that are servers of one game. Without it a world has its own.
	cloud: make_cloud.Cloud?,
	-- What works out places and sizes. Without it `AbsoluteSize` and the like are absent.
	layout: make_layout.Engine?,
	-- The size of the window, a Vector2. 1280 by 720 when absent.
	window: any?,
}

export type World = {
	env: { [string]: any },
	typeof: (any) -> string,
	build: (any) -> any,
	source_of: (any) -> any?,
	-- The instance `build` made for a source. Asking for it is much cheaper than looking through the tree.
	find_source: (any) -> any?,
	wait_for: (done: () -> boolean, seconds: number) -> "done" | "late" | "stuck",
	waiting: () -> { string },
	-- For what only Roblox itself does: a player joins, an event fires (`InputBegan`, `Touched`), an instance is made that
	-- `Instance.new` refuses (`InputObject`).
	add_player: (name: string?, user_id: number?) -> any,
	-- What a test does with players, `visits.luau`.
	visits: any,
	fire: (object: any, event: string, ...any) -> (),
	create: (class: string) -> any,
	on_error: ((thrown: any, trace: string) -> ())?,
	-- Whose code runs, for an error that comes late: `whose` says it when a thread is made or a handler connected, and
	-- `owner`, asked in `on_error`, what it said then for the code that has thrown.
	whose: (() -> any)?,
	owner: () -> any,
}

-- Globals Roblox has and we do not, yet or ever. Naming one is harmless, using one raises.
local ABSENT = {
	"CatalogSearchParams",
	"Content",
	"DockWidgetPluginGuiInfo",
	"FloatCurveKey",
	"PathWaypoint",
	"PluginManager",
	"RotationCurveKey",
	"SharedTable",
	"UserSettings",
	"settings",
	"stats",
	"version",
}

local function join(...: any): string
	local texts = table.create(select("#", ...))
	for at = 1, select("#", ...) do
		texts[at] = tostring((select(at, ...)))
	end
	return table.concat(texts, " ")
end

return function(options: Options): World
	local world: World = {} :: any

	local clock = make_clock(function(thrown: any, trace: string)
		if world.on_error then
			world.on_error(thrown, trace)
		else
			options.print("error", `{tostring(thrown)}\n{trace}`)
		end
	end, options.now)

	function clock.say(text: string)
		options.print("error", text)
	end

	function clock.whose(): any
		return if world.whose then world.whose() else nil
	end

	local function warn(...: any)
		options.print("warn", join(...))
	end

	local is_server = options.is_server
	local is_client = if options.is_client == nil then not is_server else options.is_client
	assert(is_server or is_client, "a world is a server or a client, or both")
	local spec = options.spec
	-- An error of Roblox's that a spec gets because of its side.
	local function by_side(text: string): string
		local player = clock.player()
		return if player
			then `{text}\nThis runs as {player.Name}, inside \`asPlayer\`.`
			elseif spec then `{text}\n{spec.note}`
			else text
	end
	local function at_server(): boolean
		return is_server and clock.player() == nil
	end
	local function is_empty(class: string): boolean
		return spec ~= nil
			and not is_server
			and (class == "ServerStorage" or class == "ServerScriptService")
			and class ~= spec.stands_in
	end
	local deferred = options.signal_behavior == "Deferred"
	local function is_deferred(): boolean
		return deferred
	end

	local collection: any
	local datamodel: any
	local instances = make_instances({
		classes = classes,
		members = members,
		clock = clock,
		is_deferred = is_deferred,
		warn = warn,
		tagged = function(object: any, tag: string, is_in: boolean, is_quiet: boolean?)
			collection.tagged(object, tag, is_in, is_quiet)
		end,
		text_at = options.text_at,
		is_empty = is_empty,
		by_side = by_side,
		find_id = function(id: number): any
			return datamodel.find_id(id)
		end,
	})
	collection = make_collection({
		instances = instances,
		clock = clock,
		is_deferred = is_deferred,
		find_tagged = function()
			-- The parts below make a few instances before there is a game.
			if datamodel then
				datamodel.find_tagged()
			end
		end,
	})
	local on_frame = make_runservice({
		instances = instances,
		clock = clock,
		is_server = is_server,
		is_client = is_client,
		is_spec = spec ~= nil,
		by_side = by_side,
	})
	local new_random = make_random()
	-- Its own numbers, so that a GUID more does not change those of a `Random` of the program.
	make_httpservice({ instances = instances, random = new_random.new(1) })
	local window = make_input({ instances = instances, window = options.window })
	make_tweens({ instances = instances, clock = clock, on_frame = on_frame })
	local players =
		make_players({ instances = instances, clock = clock, on_frame = on_frame, is_server = at_server })
	make_bindables({
		instances = instances,
		clock = clock,
		is_server = is_server or spec ~= nil,
		is_client = is_client or spec ~= nil,
		all = players.all,
		client = players.client,
		sender = players.sender,
	})
	make_spatial({ instances = instances, on_frame = on_frame })
	make_lighting({ instances = instances })
	make_text({ instances = instances })
	if options.layout then
		make_layout({ instances = instances, clock = clock, engine = options.layout, window = window })
	end
	make_scripts({ instances = instances })
	make_debris({ instances = instances, clock = clock })
	make_reflection({ instances = instances })
	local stores = {
		instances = instances,
		clock = clock,
		cloud = options.cloud or make_cloud(),
		pages = make_pages({ instances = instances }),
		is_server = at_server,
		by_side = by_side,
		player_count = players.count,
	}
	make_datastores(stores)
	make_memorystores(stores)
	datamodel = make_datamodel({ classes = classes, instances = instances, is_empty = is_empty })
	local around = {
		instances = instances,
		clock = clock,
		players = players,
		character = nil :: any,
		service = datamodel.get_service,
	}
	around.character = make_character(around)

	local env: { [string]: any } = {}
	for _, name in ABSENT do
		env[name] = missing.global(name)
	end
	env.game = datamodel.game
	env.workspace = datamodel.get_service("Workspace")
	local camera = instances.create("Camera")
	camera.Parent = env.workspace
	env.workspace.CurrentCamera = camera
	if not is_server then
		players.add(nil, nil, true)
	end
	env.Instance = instances.library
	env.Enum = enum.library
	env.Vector2 = vectors.Vector2
	env.Vector3 = vectors.Vector3
	env.vector = vectors.vector
	env.UDim = udims.UDim
	env.UDim2 = udims.UDim2
	env.Color3 = colors.Color3
	env.CFrame = cframe
	env.TweenInfo = tweeninfo
	env.Font = font
	env.Random = new_random
	env.DateTime = make_datetime(clock.date)
	-- Its own numbers too.
	env.BrickColor = brickcolors.library(new_random.new(2))
	env.PhysicalProperties = physical
	for _, libraries in { ranges, grid, volumes, params } :: { any } do
		for name, library in libraries do
			env[name] = library
		end
	end
	env._G = {}
	env.shared = {}

	env.typeof = kind.typeof
	env.type = kind.type
	env.getmetatable = kind.getmetatable
	env.print = function(...: any)
		options.print("print", join(...))
	end
	env.warn = warn

	env.task = table.freeze(setmetatable(table.clone(clock.task), {
		__index = function(_, key: any): any
			if key == "synchronize" or key == "desynchronize" then
				missing.raise(`task.{key}`, "there are no Actors", 2)
			end
			return nil
		end,
	}))
	env.wait = clock.legacy_wait
	env.delay = clock.legacy_delay
	env.spawn = clock.legacy_spawn
	env.tick = clock.tick
	env.time = clock.now
	env.elapsedTime = clock.read
	env.os = table.freeze({
		clock = clock.read,
		time = function(date: any): number
			return if date == nil then math.floor(clock.date()) else os.time(date)
		end,
		date = function(format: string?, seconds: number?): any
			return os.date(format, seconds or math.floor(clock.date()))
		end,
		difftime = os.difftime,
	})

	world.env = env
	world.typeof = kind.typeof
	world.build = datamodel.build
	world.source_of = datamodel.source_of
	world.find_source = datamodel.find_source
	world.wait_for = clock.wait_for :: any
	world.waiting = clock.waiting
	world.owner = function(): any
		local test = clock.owner().test
		return if test == clock.nobody then nil else test
	end
	world.add_player = function(name: string?, user_id: number?): any
		return players.add(name, user_id)
	end
	world.visits = make_visits(around)
	world.fire = function(object: any, event: string, ...: any)
		-- Raises for a name that is no event of it.
		assert(kind.typeof(object[event]) == "RBXScriptSignal", `{event} is not an event`)
		instances.fire(object, event, ...)
	end
	world.create = instances.create
	return world
end
