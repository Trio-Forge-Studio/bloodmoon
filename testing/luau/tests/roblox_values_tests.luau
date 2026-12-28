-- The value types that are seldom used: whole numbers of 16 bits, regions, rays, sets of faces, named colors, what a part is
-- made of, and what a query asks for. All from Roblox's documentation.

local help = require("./roblox_world")
local same, near, raises = help.same, help.near, help.raises

local world = help.world()
local env = world.env
local Vector3, Enum, Color3 = env.Vector3, env.Enum, env.Color3
local Vector2int16, Vector3int16 = env.Vector2int16, env.Vector3int16

local tests = {}

tests["int16: whole numbers that go around"] = function()
	local v = Vector2int16.new(1.9, -1.1)
	same(v.X, 1)
	same(v.Y, -2)
	same(v.x, 1)
	same(Vector2int16.new(32768, -32769), Vector2int16.new(-32768, 32767))
	same(Vector2int16.new(), Vector2int16.new(0, 0))
	same(tostring(Vector3int16.new(1, 2, 3)), "1, 2, 3")
	same(env.typeof(v), "Vector2int16")
	same(Vector2int16.new(1, 2) == Vector2int16.new(1, 3), false)
	same(Vector3int16.new(1, 2, 3).Z, 3)
	raises(function()
		v.X = 2
	end, "X member of Vector2int16 is read-only and cannot be assigned to")
end

tests["int16: arithmetic"] = function()
	local a, b = Vector3int16.new(7, -7, 5), Vector3int16.new(2, 2, 2)
	same(a + b, Vector3int16.new(9, -5, 7))
	same(a - b, Vector3int16.new(5, -9, 3))
	same(a * b, Vector3int16.new(14, -14, 10))
	same(a * 2, 2 * a)
	-- Two vectors round down, a vector and a number round to zero.
	same(a / b, Vector3int16.new(3, -4, 2))
	same(a / 2, Vector3int16.new(3, -3, 2))
	same(Vector2int16.new(32767, 0) + Vector2int16.new(1, 0), Vector2int16.new(-32768, 0))
	raises(function()
		return a / 0
	end, "Dividing a Vector3int16 by 0 does not exist in bloodmoon test")
	raises(function()
		return a + 1
	end, "Vector3int16 expected, got number")
end

tests["Region3 and Region3int16"] = function()
	local region = env.Region3.new(Vector3.new(1, 2, 3), Vector3.new(5, 10, 4))
	same(region.Size, Vector3.new(4, 8, 1))
	same(region.CFrame, env.CFrame.new(3, 6, 3.5))
	local wide = region:ExpandToGrid(4)
	same(wide.Size, Vector3.new(8, 12, 4))
	same(wide.CFrame.Position, Vector3.new(4, 6, 2))
	same(wide, env.Region3.new(Vector3.zero, Vector3.new(8, 12, 4)))
	raises(function()
		region:ExpandToGrid(0)
	end, "positive")
	raises(function()
		env.Region3.new(1, 2)
	end, "Vector3 expected, got number")
	local whole = env.Region3int16.new(Vector3int16.new(1, 2, 3), Vector3int16.new(4, 5, 6))
	same(whole.Min, Vector3int16.new(1, 2, 3))
	same(whole.Max, Vector3int16.new(4, 5, 6))
end

tests["Ray"] = function()
	local ray = env.Ray.new(Vector3.new(0, 1, 0), Vector3.new(0, 0, 5))
	same(ray.Origin, Vector3.new(0, 1, 0))
	same(ray.Direction, Vector3.new(0, 0, 5))
	same(ray.Unit.Direction, Vector3.zAxis)
	same(ray.Unit.Origin, ray.Origin)
	same(ray.Unit:ClosestPoint(Vector3.new(3, 1, 2)), Vector3.new(0, 1, 2))
	same(ray.Unit:Distance(Vector3.new(3, 1, 2)), 3)
	-- Behind it, the origin is the closest.
	same(ray.Unit:ClosestPoint(Vector3.new(3, 1, -2)), ray.Origin)
end

tests["Faces and Axes"] = function()
	local faces = env.Faces.new(Enum.NormalId.Top, Enum.NormalId.Left, 5, Enum.Material.Wood)
	same(faces.Top, true)
	same(faces.Left, true)
	same(faces.Right, false)
	same(faces, env.Faces.new(Enum.NormalId.Left, Enum.NormalId.Top))
	local axes = env.Axes.new(Enum.Axis.X, Enum.NormalId.Top)
	same(axes.X, true)
	same(axes.Y, true)
	same(axes.Z, false)
	same(axes.Bottom, true)
	same(axes.Front, false)
end

tests["PhysicalProperties"] = function()
	local made = env.PhysicalProperties.new(200, 0.5, -1)
	same(made.Density, 100)
	same(made.Friction, 0.5)
	same(made.Elasticity, 0)
	same(made.FrictionWeight, 1)
	near(env.PhysicalProperties.new(Enum.Material.Plastic).Density, 0.7)
	near(env.PhysicalProperties.new(Enum.Material.Ice).Friction, 0.02)
	same(made == env.PhysicalProperties.new(100, 0.5, 0, 1, 1), true)
	raises(function()
		return made.AcousticAbsorption
	end, "PhysicalProperties.AcousticAbsorption does not exist in bloodmoon test")
	same(env.PhysicalProperties.new(1, 1, 1, 1, 1, 0.5).AcousticAbsorption, 0.5)
end

tests["BrickColor: by number, name and color"] = function()
	local red = env.BrickColor.new("Bright red")
	same(red.Number, 21)
	same(red.Name, "Bright red")
	same(red.Color, Color3.fromRGB(196, 40, 28))
	same(red.r, red.Color.R)
	same(tostring(red), "Bright red")
	same(env.BrickColor.new(21), red)
	same(env.BrickColor.Red(), red)
	same(env.BrickColor.new(Color3.fromRGB(195, 41, 28)), red)
	same(env.BrickColor.new(0, 0, 0).Name, "Really black")
	-- What does not exist is grey, not an error.
	same(env.BrickColor.new("No such color").Name, "Medium stone grey")
	same(env.BrickColor.new(99999).Number, 194)
	same(env.BrickColor.palette(0).Name, "Earth green")
	raises(function()
		env.BrickColor.palette(128)
	end, "out of bounds")
	same(env.typeof(env.BrickColor.random()), "BrickColor")
end

tests["a part has the named color closest to its own"] = function()
	local part = env.Instance.new("Part")
	same(part.BrickColor.Name, "Medium stone grey")
	local seen = {}
	part.Changed:Connect(function(name)
		table.insert(seen, name)
	end)
	part.BrickColor = env.BrickColor.new("Bright red")
	same(part.Color, Color3.fromRGB(196, 40, 28))
	same(table.concat(seen, " "), "Color BrickColor")
	part.Color = Color3.new(0, 0, 0)
	same(part.BrickColor.Name, "Really black")
	raises(function()
		part.BrickColor = "Bright red"
	end, "Unable to assign property BrickColor. BrickColor expected, got string")
end

tests["properties and attributes of these types"] = function()
	local part = env.Instance.new("Part")
	-- Those of the material.
	same(part.CustomPhysicalProperties, nil)
	local heavy = env.PhysicalProperties.new(50, 1, 0)
	part.CustomPhysicalProperties = heavy
	same(part.CustomPhysicalProperties, heavy)
	same(part:Clone().CustomPhysicalProperties, heavy)
	part.CustomPhysicalProperties = nil
	same(part.CustomPhysicalProperties, nil)
	same(env.Instance.new("Team").TeamColor.Name, "White")
	local value = env.Instance.new("RayValue")
	same(value.Value, env.Ray.new())
	value.Value = env.Ray.new(Vector3.zero, Vector3.xAxis)
	same(value.Value.Direction, Vector3.xAxis)
	part:SetAttribute("paint", env.BrickColor.new(21))
	same(part:GetAttribute("paint").Number, 21)
end

tests["what a project says of these types"] = function()
	local property = require("../roblox/property")
	same(property.make("", { Faces = { "Top", "Left" } }), env.Faces.new(Enum.NormalId.Top, Enum.NormalId.Left))
	same(property.make("", { Axes = { "X" } }), env.Axes.new(Enum.Axis.X))
	same(property.make("", { Vector2int16 = { 1, 2 } }), Vector2int16.new(1, 2))
	same(property.make("", { Region3 = { { 0, 0, 0 }, { 1, 1, 1 } } }).Size, Vector3.one)
	same(property.make("", { Region3int16 = { { 0, 0, 0 }, { 1, 1, 1 } } }).Max, Vector3int16.new(1, 1, 1))
	same(property.make("", { Ray = { origin = { 0, 0, 0 }, direction = { 1, 0, 0 } } }).Direction, Vector3.xAxis)
	local told, why = property.told("PhysicalProperties", "=", { PhysicalProperties = "Default" })
	same(told, nil)
	same(why, nil)
	local given = { density = 2, friction = 1, elasticity = 0, frictionWeight = 3, elasticityWeight = 4 }
	same(property.told("PhysicalProperties", "=", { PhysicalProperties = given }).FrictionWeight, 3)
end

tests["RaycastParams hold what is put in"] = function()
	local params = env.RaycastParams.new()
	same(params.FilterType, Enum.RaycastFilterType.Exclude)
	same(#params.FilterDescendantsInstances, 0)
	same(params.IgnoreWater, false)
	same(params.CollisionGroup, "Default")
	same(params.IncludeInstances, nil)
	local part, other = env.Instance.new("Part"), env.Instance.new("Part")
	params.FilterType = Enum.RaycastFilterType.Include
	params.FilterDescendantsInstances = { part }
	params:AddToFilter(other)
	params:AddToFilter({ part })
	params.IgnoreWater = true
	same(#params.FilterDescendantsInstances, 3)
	same(params.FilterDescendantsInstances[2], other)
	same(params.FilterType, Enum.RaycastFilterType.Include)
	same(params.IgnoreWater, true)
	-- What is read is a copy.
	table.insert(params.FilterDescendantsInstances, part)
	same(#params.FilterDescendantsInstances, 3)
	same(env.typeof(params), "RaycastParams")
	-- Each has its own.
	same(#env.RaycastParams.new().FilterDescendantsInstances, 0)
	raises(function()
		params.FilterDescendantsInstances = { 1 }
	end, "Instance expected")
	raises(function()
		params.CollisionGroup = {}
	end, "Unable to assign property CollisionGroup. string expected, got table")
	raises(function()
		params.MaxParts = 1
	end, "MaxParts is not a valid member of RaycastParams")
end

tests["OverlapParams hold what is put in"] = function()
	local params = env.OverlapParams.new()
	same(params.MaxParts, 0)
	params.MaxParts = 5
	params.Tolerance = 1
	same(params.MaxParts, 5)
	near(params.Tolerance, 0.05)
	params.ExcludeInstances = { env.workspace }
	same(params.ExcludeInstances[1], env.workspace)
	params.ExcludeInstances = nil
	same(params.ExcludeInstances, nil)
	same(string.sub(tostring(params), 1, 14), "OverlapParams{")
end

return tests
