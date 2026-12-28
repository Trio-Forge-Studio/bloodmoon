-- TweenService and Tween: properties that go to their goals with the frames of the clock.

local easing = require("./easing")
local enum = require("./enum")
local kind = require("./kind")
local missing = require("./missing")
local ranges = require("./range")
local udims = require("./udim")
local value = require("./value")

local STATE = enum.library.PlaybackState

local function mix(a: number, b: number, t: number): number
	return a + (b - a) * t
end

local function lerp(a: any, b: any, t: number): any
	return a:Lerp(b, t)
end

local MIX: { [string]: (any, any, number) -> any } = {
	number = mix,
	CFrame = lerp,
	Color3 = lerp,
	UDim2 = lerp,
	Vector2 = lerp,
	Vector3 = lerp,
	UDim = function(a, b, t)
		return udims.UDim.new(mix(a.Scale, b.Scale, t), mix(a.Offset, b.Offset, t))
	end,
	Rect = function(a, b, t)
		return ranges.Rect.new(a.Min:Lerp(b.Min, t), a.Max:Lerp(b.Max, t))
	end,
}

-- What the message calls a kind of property.
local NAMES: { [string]: string } = {
	Float32 = "float",
	Float64 = "double",
	Int32 = "int",
	Int64 = "int64",
}

-- parts: instances, clock, on_frame(point, run, count)
return function(parts: any)
	local instances, clock = parts.instances, parts.clock
	-- Those that go on, in the order they were played.
	local active: { any } = {}

	local function stop(tween: any, state: any)
		local at = table.find(active, tween)
		if at then
			table.remove(active, at)
		end
		instances.set(tween.object, "PlaybackState", state)
	end

	local function finish(tween: any, state: any)
		tween.start = nil
		tween.elapsed = 0
		stop(tween, state)
		instances.fire(tween.object, "Completed", state)
	end

	-- The first tween of a property ends when another one takes it. Who hears of that end may play a third one, which
	-- ends this one: so this one has to be among the active already.
	local function take(tween: any)
		for _, other in table.clone(active) do
			if other ~= tween and other.target == tween.target then
				for name in tween.goals do
					if other.goals[name] ~= nil then
						finish(other, STATE.Cancelled)
						break
					end
				end
			end
		end
	end

	local function begin(tween: any)
		instances.set(tween.object, "PlaybackState", STATE.Playing)
		if not tween.start then
			tween.start = {}
			for name in tween.goals do
				tween.start[name] = tween.target[name]
			end
		end
	end

	local function put(tween: any, alpha: number)
		for name, goal in tween.goals do
			local start = tween.start[name]
			tween.target[name] = if alpha == 0
				then start
				elseif alpha == 1 then goal
				else MIX[kind.typeof(goal)](start, goal, alpha)
		end
	end

	local function step(tween: any)
		local info = tween.info
		tween.elapsed += clock.now() - tween.seen
		tween.seen = clock.now()
		-- It waits before each turn, not only before the first.
		local turn = info.DelayTime + if info.Reverses then info.Time * 2 else info.Time
		local last = if info.Reverses then 0 else 1
		-- A hair less than the whole is the whole: frames do not add up to round numbers.
		local turns = if turn > 0 then (tween.elapsed + 1e-6) // turn else math.huge
		local along = if turn > 0 then math.max(tween.elapsed - turns * turn, 0) - info.DelayTime else 0
		if tween.elapsed + 1e-6 < info.DelayTime then
			return
		elseif not tween.start then
			begin(tween)
		end
		if info.RepeatCount >= 0 and turns >= info.RepeatCount + 1 then
			put(tween, last)
			if table.find(active, tween) then
				finish(tween, STATE.Completed)
			end
			return
		end
		if along < -1e-6 then
			put(tween, last)
			if table.find(active, tween) then
				instances.set(tween.object, "PlaybackState", STATE.Delayed)
			end
			return
		end
		instances.set(tween.object, "PlaybackState", STATE.Playing)
		local at = math.max(along, 0)
		if at > info.Time then
			at = info.Time * 2 - at
		end
		put(tween, easing.value(if info.Time > 0 then at / info.Time else 1, info.EasingStyle, info.EasingDirection))
	end

	parts.on_frame("PreAnimation", function()
		for _, tween in table.clone(active) do
			-- One before it may have ended it.
			if table.find(active, tween) then
				step(tween)
			end
		end
	end, function(): (number, number)
		-- One that never ends is no reason to believe that something will happen.
		local endless = 0
		for _, tween in active do
			if tween.info.RepeatCount < 0 then
				endless += 1
			end
		end
		return endless, #active - endless
	end)

	local function of(self: any, method: string): any
		if not instances.is_instance(self) or not instances.is_a(self, "TweenBase") then
			error(`Expected ':' not '.' calling member function {method}`, 0)
		end
		return instances.kept(self).tween
	end

	instances.define("TweenBase", {
		methods = {
			Play = function(self: any)
				local tween = of(self, "Play")
				if table.find(active, tween) then
					return
				end
				tween.seen = clock.now()
				table.insert(active, tween)
				take(tween)
				if not table.find(active, tween) then
					return
				end
				if tween.start or tween.info.DelayTime <= 0 then
					begin(tween)
				else
					instances.set(self, "PlaybackState", STATE.Delayed)
				end
			end,
			Pause = function(self: any)
				local tween = of(self, "Pause")
				-- One that still waits for its delay is not stopped, as the documentation says.
				if self.PlaybackState == STATE.Playing then
					stop(tween, STATE.Paused)
				end
			end,
			Cancel = function(self: any)
				local tween = of(self, "Cancel")
				local state = self.PlaybackState
				if state == STATE.Playing or state == STATE.Paused or state == STATE.Delayed then
					finish(tween, STATE.Cancelled)
				end
			end,
		},
		get = {
			PlaybackState = function(self: any): any
				return instances.get(self, "PlaybackState") or STATE.Begin
			end,
		},
	})
	instances.define("Tween", {
		get = {
			Instance = function(self: any): any
				return instances.kept(self).tween.target
			end,
			TweenInfo = function(self: any): any
				return instances.kept(self).tween.info
			end,
		},
	})

	local function create(_: any, target: any, info: any, goals: any): any
		kind.argument(target, "Instance", 1, "Create")
		kind.argument(info, "TweenInfo", 2, "Create")
		kind.argument(goals, "table", 3, "Create")
		if not easing.has(info.EasingStyle) then
			missing.raise(`The easing style {info.EasingStyle.Name}`, nil, 2)
		end
		for name, goal in goals do
			local of, access = nil, nil
			if type(name) == "string" then
				of, access = instances.kind_of(target, name)
			end
			if not of then
				error(`TweenService:Create no property named '{tostring(name)}' for object '{target.Name}'`, 0)
			elseif access == "r" then
				error(`TweenService:Create property named '{name}' on object '{target.Name}' is read only`, 0)
			end
			local has, given = kind.typeof(target[name]), kind.typeof(goal)
			if has == "boolean" or has == "EnumItem" then
				missing.raise(`A tween of a {has}`, "when it changes on the way is not known", 2)
			elseif not MIX[has] then
				error(
					`TweenService:Create property named '{name}' on object '{target.Name}' is not a data type that can be tweened`,
					0
				)
			elseif has ~= given then
				error(
					`TweenService:Create property named '{name}' cannot be tweened due to type mismatch `
						.. `(property is a '{NAMES[of] or has}', but given type is '{given}')`,
					0
				)
			end
		end
		local object = instances.create("Tween")
		instances.kept(object).tween = {
			object = object,
			target = target,
			info = info,
			goals = table.clone(goals),
			start = nil,
			elapsed = 0,
			seen = 0,
		}
		return object
	end

	instances.define("TweenService", {
		methods = {
			Create = create,
			GetValue = function(_: any, alpha: any, style: any, direction: any): number
				return value.float(
					easing.value(
						value.number(alpha, 1, "GetValue"),
						enum.item(style, "EasingStyle", 2, "GetValue"),
						enum.item(direction, "EasingDirection", 3, "GetValue")
					)
				)
			end,
		},
	})
end
