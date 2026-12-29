-- Where parts and models are: `CFrame` and what follows from it. Nothing moves by itself, and nothing touches. And the
-- color of a part, which has two names as well.

local brickcolor = require("./brickcolor")
local cframe = require("./cframe")
local kind = require("./kind")
local missing = require("./missing")
local vectors = require("./vector")

local IDENTITY = cframe.identity

-- parts: instances, on_frame(point, run, count)
return function(parts: any)
	local instances = parts.instances

	-- These four are one value for Roblox too: setting one changes all.
	local TOLD = { "CFrame", "Position", "Orientation", "Rotation" }

	local function place(object: any, at: any)
		if object.CFrame ~= at then
			instances.set_quiet(object, "CFrame", at)
			for _, name in TOLD do
				instances.changed(object, name)
			end
		end
	end

	-- What a pivot moves tells of `CFrame` alone.
	local function carry(object: any, at: any)
		if object.CFrame ~= at then
			instances.set_quiet(object, "CFrame", at)
			instances.changed(object, "CFrame")
		end
	end

	local function in_degrees(x: number, y: number, z: number): any
		return vectors.Vector3.new(math.deg(x), math.deg(y), math.deg(z))
	end

	local function angles(object: any): any
		return in_degrees(object.CFrame:ToOrientation())
	end

	local function turn(object: any, degrees: any)
		local turned = cframe.fromOrientation(math.rad(degrees.X), math.rad(degrees.Y), math.rad(degrees.Z))
		place(object, turned + object.CFrame.Position)
	end

	-- `Rotation` turns about X first, then Y, then Z. The documentation names no order; this is that of CFrame.Angles.
	local function rotation(object: any): any
		return in_degrees(object.CFrame:ToEulerAnglesXYZ())
	end

	local function set_rotation(object: any, degrees: any)
		local turned = cframe.Angles(math.rad(degrees.X), math.rad(degrees.Y), math.rad(degrees.Z))
		place(object, turned + object.CFrame.Position)
	end

	-- `BrickColor` is the named color closest to `Color`.
	local function paint(object: any, color: any)
		if object.Color ~= color then
			instances.set_quiet(object, "Color", color)
			instances.changed(object, "Color")
			instances.changed(object, "BrickColor")
		end
	end

	local function named(object: any): any
		return brickcolor.new(object.Color)
	end

	local function paint_named(object: any, named_color: any)
		paint(object, named_color.Color)
	end

	instances.define("BasePart", {
		get = {
			BrickColor = named,
			brickColor = named,
			Position = function(object: any): any
				return object.CFrame.Position
			end,
			Orientation = angles,
			Rotation = rotation,
		},
		set = {
			Color = paint,
			BrickColor = paint_named,
			brickColor = paint_named,
			CFrame = place,
			Position = function(object: any, at: any)
				place(object, object.CFrame.Rotation + at)
			end,
			Orientation = turn,
			Rotation = set_rotation,
		},
	})

	local function pivot(object: any): any
		if instances.is_a(object, "BasePart") then
			return object.CFrame * object.PivotOffset
		elseif not instances.is_a(object, "Model") then
			missing.raise(`{object.ClassName}:GetPivot`, nil, 3)
		end
		local primary = object.PrimaryPart
		if primary then
			return pivot(primary)
		end
		local set = instances.get(object, "WorldPivot")
		if set then
			return set
		elseif object:FindFirstChildWhichIsA("BasePart", true) then
			missing.raise(
				"The pivot of a Model without PrimaryPart or WorldPivot",
				"Roblox takes the middle of all its parts",
				3
			)
		end
		return IDENTITY
	end

	instances.define("PVInstance", {
		methods = {
			GetPivot = function(self: any): any
				kind.itself(self, "GetPivot")
				return pivot(self)
			end,
			PivotTo = function(self: any, target: any)
				kind.itself(self, "PivotTo")
				kind.argument(target, "CFrame", 1, "PivotTo")
				local is_part = instances.is_a(self, "BasePart")
				local from = pivot(self):Inverse()
				if is_part then
					carry(self, target * self.PivotOffset:Inverse())
				end
				for _, one in self:GetDescendants() do
					if one:IsA("BasePart") then
						carry(one, target * (from * one.CFrame))
					elseif one:IsA("Model") and instances.get(one, "WorldPivot") then
						one.WorldPivot = target * (from * one.WorldPivot)
					end
				end
				if not is_part and not self.PrimaryPart then
					instances.set(self, "WorldPivot", target)
				end
			end,
		},
	})

	-- The models whose `PrimaryPart` somebody set or read, in that order.
	local watched: { any } = {}
	local is_watched: { [any]: boolean } = {}

	local function watch(model: any)
		if not is_watched[model] then
			is_watched[model] = true
			table.insert(watched, model)
		end
	end

	local function is_stray(model: any): boolean
		local part = instances.get(model, "PrimaryPart")
		return part ~= nil and not part:IsDescendantOf(model)
	end

	-- One that is not in the model stays until the next step of the physics.
	parts.on_frame("PreSimulation", function()
		for _, model in table.clone(watched) do
			if is_stray(model) then
				instances.set(model, "PrimaryPart", nil)
			end
		end
	end, function(): (number, number)
		local strays = 0
		for _, model in watched do
			if is_stray(model) then
				strays += 1
			end
		end
		return 0, strays
	end)

	instances.define("Model", {
		get = {
			WorldPivot = pivot,
			PrimaryPart = function(self: any): any
				local part = instances.get(self, "PrimaryPart")
				if part then
					watch(self)
				end
				return part
			end,
		},
		set = {
			PrimaryPart = function(self: any, part: any)
				if part then
					watch(self)
				end
				instances.set(self, "PrimaryPart", part)
			end,
		},
	})
end
