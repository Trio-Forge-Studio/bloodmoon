-- The Roblox of `bloodmoon test` for a fixture that runs as Luau. On JavaScript's side stands `roblox.js`.
local lune_task = require("@lune/task")

local make_world = require("../../testing/luau/roblox")

local FIELDS = {
	Vector2 = { "X", "Y" },
	Vector3 = { "X", "Y", "Z" },
	UDim = { "Scale", "Offset" },
	UDim2 = { "X", "Y" },
	Color3 = { "R", "G", "B" },
	NumberRange = { "Min", "Max" },
	NumberSequenceKeypoint = { "Time", "Value", "Envelope" },
	ColorSequenceKeypoint = { "Time", "Value" },
	NumberSequence = { "Keypoints" },
	ColorSequence = { "Keypoints" },
	Rect = { "Min", "Max" },
	Vector2int16 = { "X", "Y" },
	Vector3int16 = { "X", "Y", "Z" },
	Region3 = { "CFrame", "Size" },
	Ray = { "Origin", "Direction" },
	PhysicalProperties = { "Density", "Friction", "Elasticity", "FrictionWeight", "ElasticityWeight" },
	TweenInfo = { "Time", "EasingStyle", "EasingDirection", "RepeatCount", "Reverses", "DelayTime" },
}
local LUAU = { "nil", "boolean", "number", "string", "table", "function", "thread", "buffer", "userdata" }

return function(options: any, print: (...any) -> (), say: (string) -> ())
	local world = make_world({
		is_server = options.server ~= false,
		is_client = options.client ~= false,
		now = function()
			return 1700000000
		end,
		print = function(_, text)
			say(text)
		end,
	})
	world.on_error = function(thrown)
		print("error in a thread:", if type(thrown) == "string" then (string.gsub(thrown, "^%[string .-%]:%d+: ", "")) else thrown)
	end
	world.build({ name = "Game", class = "DataModel", children = {} })
	local env = table.clone(world.env)
	env.print, env.warn = print, print
	env.os = { clock = env.time, time = env.os.time, date = env.os.date }
	local game = env.game

	-- The last instance of each class that the program made.
	local last = {}
	env.Instance = setmetatable({
		new = function(class, parent)
			local made = world.env.Instance.new(class, parent)
			last[class] = made
			return made
		end,
	}, { __index = world.env.Instance })

	local roblox = { env = env }

	function roblox.find(path: string): any
		local at = game
		for name in string.gmatch(path, "[^.]+") do
			local child = at:FindFirstChild(name)
			if not child and at == game then
				child = game:GetService(name)
			end
			at = child or error(`no {name} in {path}`, 0)
		end
		return at
	end

	-- A service that `bloodmoon test` has not, as a run gives it.
	local services = {}
	function roblox.set_service(name: string, value: any)
		if next(services) == nil then
			env.game = setmetatable({
				GetService = function(_, asked)
					return services[asked] or game:GetService(asked)
				end,
			}, {
				__index = function(_, key)
					local found = services[key] or game[key]
					return if type(found) == "function" then function(_, ...)
						return found(game, ...)
					end else found
				end,
			})
		end
		services[name] = value
	end

	function roblox.is_own(v: any): boolean
		return v["$new"] ~= nil or v["$enum"] ~= nil or v["$at"] ~= nil or v["$instance"] ~= nil
	end

	function roblox.make(v: any, inner: (any) -> any): any
		if type(v) ~= "table" then
			return v
		end
		if v["$new"] then
			local args = {}
			for i = 2, #v["$new"] do
				args[i - 1] = inner(v["$new"][i])
			end
			return env[v["$new"][1]].new(table.unpack(args))
		elseif v["$enum"] then
			return env.Enum[v["$enum"][1]][v["$enum"][2]]
		elseif v["$at"] then
			return roblox.find(v["$at"])
		end
		local made = world.create(v["$instance"])
		for _, child in v["$children"] or {} do
			roblox.make(child, inner).Parent = made
		end
		for name, value in v do
			if string.sub(name, 1, 1) ~= "$" then
				made[name] = if type(value) == "table" and value["$child"] then made:FindFirstChild(value["$child"]) else inner(value)
			end
		end
		for name, value in v["$attributes"] or {} do
			made:SetAttribute(name, inner(value))
		end
		for _, tag in v["$tags"] or {} do
			made:AddTag(tag)
		end
		return made
	end

	function roblox.fire(path: string, event: string, ...: any)
		world.fire(roblox.find(path), event, ...)
	end

	-- How `print` writes a value of Roblox: five digits, for the last ones hang on the order of a sum.
	function roblox.show(v: any, show: (any) -> string): string?
		local kind = world.typeof(v)
		if kind == "number" and v % 1 ~= 0 and math.abs(v) ~= math.huge then
			return tostring(tonumber(string.format("%.5g", v)))
		elseif kind == "thread" then
			return kind
		elseif table.find(LUAU, kind) then
			return nil
		elseif kind == "Instance" then
			return `{v.ClassName} {v:GetFullName()}`
		elseif kind == "EnumItem" or kind == "Enum" then
			return tostring(v)
		end
		local parts = {}
		if kind == "CFrame" then
			parts = { v:GetComponents() }
		elseif FIELDS[kind] then
			for i, name in FIELDS[kind] do
				parts[i] = v[name]
			end
		else
			return kind
		end
		for i, part in parts do
			parts[i] = if type(part) == "number" then tostring(tonumber(string.format("%.5g", part))) else show(part)
		end
		return `{kind}({table.concat(parts, ", ")})`
	end

	-- Runs `body` until it ends, or until nothing can wake it any more.
	function roblox.run(body: () -> ()): (boolean, any)
		local ok, why
		local thread = coroutine.create(function()
			ok, why = pcall(body)
		end)
		coroutine.resume(thread)
		local function done()
			return coroutine.status(thread) == "dead"
		end
		-- Lune's own `coroutine.resume`, which generators use, can put the thread off to Lune's next turn.
		for _ = 1, 20 do
			if world.wait_for(done, 600) == "done" then
				break
			end
			local arrived = table.remove(options.arrives or {}, 1)
			if arrived then
				local args = {}
				for i = 3, #arrived do
					args[i - 2] = roblox.make(arrived[i], function(x)
						return x
					end)
				end
				world.fire(last[arrived[1]], arrived[2], table.unpack(args))
			end
			lune_task.wait()
		end
		if not done() then
			say("waits for ever")
			return true, nil
		end
		return ok, why
	end

	return roblox
end
