-- RunService: which side runs, and the signals of a frame.

local kind = require("./kind")
local signal = require("./signal")

local FRAME = 1 / 60
local EVENTS = {
	"PreRender",
	"RenderStepped",
	"PreAnimation",
	"PreSimulation",
	"Stepped",
	"PostSimulation",
	"Heartbeat",
}

-- parts: instances, clock, is_server, is_client, is_spec, by_side(text)
return function(parts: any)
	local instances, clock = parts.instances, parts.clock
	local is_server: boolean, is_client: boolean = parts.is_server, parts.is_client
	-- Both at once is a place open in Studio, not playing.
	local is_edit = is_server and is_client
	-- A spec of one side is as a place that plays in Studio.
	local is_studio = is_edit or parts.is_spec
	local service: any = nil

	-- `at_player` is what holds at the computer of a player whom `asPlayer` stands for: that of a client while the game runs.
	local function answer(value: boolean, at_player: boolean?)
		return function(): boolean
			return if at_player ~= nil and clock.player() then at_player else value
		end
	end
	local function at_client(): boolean
		return is_client or clock.player() ~= nil
	end

	-- A server has no screen: Roblox refuses these there.
	local function client_only(name: string)
		return function()
			if not at_client() then
				error(parts.by_side(`{name} event can only be used from local scripts`), 0)
			end
		end
	end

	-- What BindToRenderStep was given, sorted by priority and then by the order it came.
	type Step = { name: string, priority: number, work: (number) -> (), owner: any }
	local steps: { Step } = {}

	local function check_client(method: string)
		if not at_client() then
			error(parts.by_side(`RunService:{method} can only be called from the client`), 0)
		end
	end

	local function bind(_: any, name: any, priority: any, work: any)
		check_client("BindToRenderStep")
		kind.argument(name, "string", 1, "BindToRenderStep")
		kind.argument(work, "function", 3, "BindToRenderStep")
		-- An item of Enum.RenderPriority does not do, only its Value.
		kind.argument(priority, "number", 2, "BindToRenderStep")
		local at = #steps + 1
		while at > 1 and steps[at - 1].priority > priority do
			at -= 1
		end
		table.insert(steps, at, { name = name, priority = priority, work = work, owner = clock.owner() })
	end

	local function unbind(_: any, name: any)
		check_client("UnbindFromRenderStep")
		kind.argument(name, "string", 1, "UnbindFromRenderStep")
		for at = #steps, 1, -1 do
			if steps[at].name == name then
				table.remove(steps, at)
			end
		end
	end

	-- What other parts do in each frame.
	local extras: { any } = {}
	local function run(point: string)
		for _, extra in extras do
			if extra.point == point then
				extra.run()
			end
		end
	end

	instances.define("RunService", {
		methods = {
			BindToRenderStep = bind,
			UnbindFromRenderStep = unbind,
			IsServer = answer(is_server, false),
			IsClient = answer(is_client, true),
			IsRunning = answer(not is_edit, true),
			IsStudio = answer(is_studio),
			IsRunMode = answer(false),
			IsEdit = answer(is_edit, false),
		},
		guard = {
			PreRender = client_only("PreRender"),
			RenderStepped = client_only("RenderStepped"),
		},
		begin = function(made: any)
			service = made
		end,
	})

	-- Nobody can listen before the service is asked for.
	local function fire(name: string, ...: any)
		if service then
			instances.fire(service, name, ...)
		end
	end

	clock.set_points({
		PreRender = function()
			for _, step in table.clone(steps) do
				if table.find(steps, step) and not clock.is_over(step.owner) then
					clock.run_for(step.owner, function()
						clock.resume(clock.create(step.work), FRAME)
					end)
				end
			end
			fire("PreRender", FRAME)
			fire("RenderStepped", FRAME)
		end,
		PreAnimation = function()
			run("PreAnimation")
			fire("PreAnimation", FRAME)
		end,
		PreSimulation = function()
			run("PreSimulation")
			fire("PreSimulation", FRAME)
			fire("Stepped", clock.now(), FRAME)
		end,
		PostSimulation = function()
			run("PostSimulation")
			fire("PostSimulation", FRAME)
		end,
		Heartbeat = function()
			fire("Heartbeat", FRAME)
		end,
	}, function(): (number, number)
		local functions, threads = 0, 0
		for _, step in steps do
			functions += if clock.is_over(step.owner) then 0 else 1
		end
		for _, extra in extras do
			local some, more = extra.count()
			functions += some
			threads += more
		end
		if service then
			for _, name in EVENTS do
				local some, more = signal.count(instances.event(service, name))
				functions += some
				threads += more
			end
		end
		return functions, threads
	end)

	-- `count` gives how many of them may go on for ever, and how many are sure to end.
	return function(point: string, work: () -> (), count: () -> (number, number))
		table.insert(extras, { point = point, run = work, count = count })
	end
end
