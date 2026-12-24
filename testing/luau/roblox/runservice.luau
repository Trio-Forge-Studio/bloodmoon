-- RunService: which side runs, and the signals of a frame.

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

-- parts: instances, clock, is_server
return function(parts: any)
	local instances, clock = parts.instances, parts.clock
	local is_server: boolean = parts.is_server
	local service: any = nil

	local function answer(value: boolean)
		return function(): boolean
			return value
		end
	end

	-- A server has no screen: Roblox refuses these there.
	local function client_only(name: string)
		return function()
			if is_server then
				error(`{name} event can only be used from local scripts`, 4)
			end
		end
	end

	instances.define("RunService", {
		methods = {
			IsServer = answer(is_server),
			IsClient = answer(not is_server),
			IsRunning = answer(true),
			IsStudio = answer(false),
			IsRunMode = answer(false),
			IsEdit = answer(false),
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
			fire("PreRender", FRAME)
			fire("RenderStepped", FRAME)
		end,
		PreAnimation = function()
			fire("PreAnimation", FRAME)
		end,
		PreSimulation = function()
			fire("PreSimulation", FRAME)
			fire("Stepped", clock.now(), FRAME)
		end,
		PostSimulation = function()
			fire("PostSimulation", FRAME)
		end,
		Heartbeat = function()
			fire("Heartbeat", FRAME)
		end,
	}, function(): (number, number)
		local functions, threads = 0, 0
		if service then
			for _, name in EVENTS do
				local some, more = signal.count(instances.event(service, name))
				functions += some
				threads += more
			end
		end
		return functions, threads
	end)

end
