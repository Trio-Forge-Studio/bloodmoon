-- Where parts and models are: `CFrame` and what follows from it. Nothing moves by itself, and nothing touches. And the
-- color of a part, which has two names as well.

local brickcolor = require("./brickcolor")
local cframe = require("./cframe")
local kind = require("./kind")
local missing = require("./missing")
local vectors = require("./vector")

local IDENTITY = cframe.identity

-- parts: instances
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

	local function angles(object: any): any
		local x, y, z = object.CFrame:ToOrientation()
		return vectors.Vector3.new(math.deg(x), math.deg(y), math.deg(z))
	end

	local function turn(object: any, degrees: any)
		local turned = cframe.fromOrientation(math.rad(degrees.X), math.rad(degrees.Y), math.rad(degrees.Z))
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
				if instances.is_a(self, "BasePart") then
					self.CFrame = target * self.PivotOffset:Inverse()
					return
				end
				local from = pivot(self):Inverse()
				for _, one in self:GetDescendants() do
					if one:IsA("BasePart") then
						one.CFrame = target * (from * one.CFrame)
					elseif one:IsA("Model") and instances.get(one, "WorldPivot") then
						one.WorldPivot = target * (from * one.WorldPivot)
					end
				end
				if not self.PrimaryPart then
					instances.set(self, "WorldPivot", target)
				end
			end,
		},
	})
	instances.define("Model", { get = { WorldPivot = pivot } })
end
