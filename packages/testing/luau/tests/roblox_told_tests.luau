-- What the files of a project say of its instances: properties, attributes and tags, as `packages/testing/src/told.blood` writes them.

local help = require("./roblox_world")

local world, same, list, raises = help.world, help.same, help.list, help.raises

local tests: { [string]: () -> () } = {}

-- A place whose ReplicatedStorage has these, with a world for it.
local function storage(children: { any }, more: any?): (any, any)
	local w = world(false, more)
	local game = w.build({
		name = "Game",
		class = "DataModel",
		children = { { name = "ReplicatedStorage", class = "ReplicatedStorage", children = children } },
	})
	return game:GetService("ReplicatedStorage"), w
end

tests["a value is that of the file, of the type Roblox has"] = function()
	local from, w = storage({
		{ name = "text", class = "StringValue", properties = { Value = { String = "hello" } } },
		{
			name = "part",
			class = "Part",
			properties = {
				Size = { Vector3 = { 4, 0.1, 2 } },
				Material = { Enum = 512 },
				Anchored = { Bool = true },
				Color = { Color3 = { 1, 0.5, 0 } },
				Transparency = { Float32 = 0.1 },
				CFrame = { CFrame = { position = { 1, 2, 3 }, orientation = { { 1, 0, 0 }, { 0, 1, 0 }, { 0, 0, 1 } } } },
			},
		},
	})
	local env = w.env
	same(from.text.Value, "hello")
	same(from.part.Size, env.Vector3.new(4, 0.1, 2))
	same(env.typeof(from.part.Size), "Vector3")
	same(from.part.Material, env.Enum.Material.Wood)
	same(from.part.Anchored, true)
	-- As Roblox keeps it: a color in bytes, a number in 32 bits.
	same(from.part.Color, env.Color3.fromRGB(255, 128, 0))
	same(from.part.Transparency, vector.create(0.1, 0, 0).x)
	same(from.part.Position, env.Vector3.new(1, 2, 3))
	-- Nobody said it, so it is the default.
	same(from.part.CanCollide, true)
end

tests["what the stand-ins lack raises when it is read, and only then"] = function()
	local from = storage({
		{
			name = "part",
			class = "MeshPart",
			properties = {
				TextureContent = { Content = "None" },
				Material = { Enum = 99999 },
				NewOne = { Unknown = true },
				PrimaryAxis = { Unknown = true },
			},
			children = { { name = "odd", class = "NewClass", properties = { Size = { Vector3 = { 1, 1, 1 } } } } },
		},
	})
	local part = from.part
	same(part.Name, "part")
	same(#from:GetDescendants(), 2)
	raises(function()
		return part.TextureContent
	end, "The value of MeshPart.TextureContent does not exist in bloodmoon test (it is a Content)")
	for _ = 1, 2 do
		raises(function()
			return part.Material
		end, "The value of MeshPart.Material does not exist in bloodmoon test (the enum Material has no item 99999 here)")
	end
	raises(function()
		return part.NewOne
	end, "The value of MeshPart.NewOne")
	raises(function()
		return part.odd.Size
	end, "The value of NewClass.Size")
	part.Material = "Wood"
	same(part.Material.Name, "Wood")
	same(part:Clone().Material.Name, "Wood")
	raises(function()
		return part:Clone().TextureContent
	end, "it is a Content")
end

tests["what a place file does not hold, and what follows from it, raises until it is set"] = function()
	local from, w = storage({
		{
			name = "part",
			class = "Part",
			properties = { Position = { Unstored = "CFrame" }, CFrame = { Follows = "Position" } },
		},
	})
	local part = from.part
	raises(function()
		return part.Position
	end, "The value of Part.Position does not exist in bloodmoon test (the project sets it")
	raises(function()
		return part.CFrame
	end, "it follows from Position")
	part.CFrame = w.env.CFrame.new(1, 2, 3)
	same(part.Position, w.env.Vector3.new(1, 2, 3))
end

tests["setting one of what no place file holds makes known what it can"] = function()
	local function part(properties: any): (any, any)
		local from, w = storage({ { name = "part", class = "Part", properties = properties } })
		return from.part, w.env
	end
	local unstored = { Unstored = "CFrame" }
	local one, env = part({ Position = unstored, CFrame = { Follows = "Position" } })
	one.Position = env.Vector3.new(1, 2, 3)
	same(one.CFrame, env.CFrame.new(1, 2, 3))

	local function both(): (any, any)
		return part({ Position = unstored, Orientation = unstored, CFrame = { Follows = "Position" } })
	end
	one, env = both()
	one.CFrame = env.CFrame.new(1, 2, 3)
	same(one.Position, env.Vector3.new(1, 2, 3))
	same(one.Orientation, env.Vector3.zero)
	one, env = both()
	raises(function()
		one.Position = env.Vector3.new(1, 2, 3)
	end, "it follows from Orientation")
end

tests["a value of the file is changed as any other"] = function()
	local from, w = storage({
		{ name = "n", class = "IntValue", properties = { Value = { Int64 = 5 } } },
		{ name = "human", class = "Humanoid", properties = { Health = { Float32 = 40 } } },
	})
	local seen = {}
	from.n.Changed:Connect(function(value)
		table.insert(seen, value)
	end)
	-- The same is no change.
	from.n.Value = 5
	from.n.Value = 6
	list(seen, "6")
	same(from.human.Health, 40)
	from.human:TakeDamage(10)
	same(from.human.Health, 30)
	same(#w.thrown, 0)
end

tests["what files keep under another name has its default"] = function()
	local env = help.world().env
	same(env.Instance.new("Frame").InputSink, env.Enum.InputSink:FromValue(0))
	same(env.Instance.new("TextButton").InputSink, env.Enum.InputSink:FromValue(1))
	same(env.Instance.new("TrussPart").Style, env.Enum.Style:FromValue(0))
	same(env.Instance.new("IntConstrainedValue").Value, 0)
	same(env.Instance.new("StringValue").Value, "")
	local from = storage({ { name = "f", class = "Frame", properties = { InputSink = { Enum = 1 } } } })
	same(from.f.InputSink.Value, 1)
end

tests["a script of the project and whether it runs"] = function()
	local from = storage({ { name = "s", class = "Script", properties = { Disabled = { Bool = true } } } })
	same(from.s.Enabled, false)
	from.s.Enabled = true
	same(from.s.Disabled, false)
end

tests["the time of day of a project"] = function()
	local function hours(properties: any): (number, string)
		local w = help.world()
		w.build({
			name = "Game",
			class = "DataModel",
			children = { { name = "Lighting", class = "Lighting", properties = properties } },
		})
		local lighting = w.env.game:GetService("Lighting")
		return lighting.ClockTime, lighting.TimeOfDay
	end
	same(hours({ TimeOfDay = { String = "07:30:00" } }), 7.5)
	local clock, text = hours({ ClockTime = { Float32 = 3 }, TimeOfDay = { Follows = "ClockTime" } })
	same(clock, 3)
	same(text, "03:00:00")
end

tests["attributes and tags are there from the beginning"] = function()
	local from, w = storage({
		{
			name = "a",
			class = "Folder",
			properties = {
				Attributes = {
					Attributes = {
						speed = { Float32 = 0.5 },
						home = { Vector3 = { 1, 2, 3 } },
						key = { EnumItem = { type = "Material", value = 512 } },
						paint = { BrickColor = 21 },
						later = { NewKind = 21 },
					},
				},
				Tags = { Tags = { "Lava", "Hot" } },
			},
			children = { { name = "b", class = "Folder", properties = { Tags = { Tags = { "Hot" } } } } },
		},
	})
	local tags = w.env.game:GetService("CollectionService")
	local came = {}
	tags:GetInstanceAddedSignal("Hot"):Connect(function(one)
		table.insert(came, one)
	end)
	-- Nobody has looked at these yet.
	list(tags:GetTagged("Hot"), "a b")
	list(tags:GetTagged("Lava"), "a")
	list(came, "")
	local a = from.a
	same(a:HasTag("Lava"), true)
	same(a:GetAttribute("speed"), 0.5)
	same(a:GetAttribute("home"), w.env.Vector3.new(1, 2, 3))
	same(a:GetAttribute("key"), w.env.Enum.Material.Wood)
	same(a:GetAttribute("none"), nil)
	same(a:GetAttribute("paint"), w.env.BrickColor.new("Bright red"))
	raises(function()
		a:GetAttribute("later")
	end, 'The value of the attribute "later" of a does not exist in bloodmoon test (it is a NewKind)')
	raises(function()
		a:GetAttributes()
	end, 'attribute "later"')
	a:SetAttribute("later", nil)
	same(a:GetAttributes().speed, 0.5)
	same(a:Clone():GetAttribute("speed"), 0.5)
	a:RemoveTag("Hot")
	list(tags:GetTagged("Hot"), "b")
	a.Parent = nil
	list(tags:GetTagged("Hot"), "")
	list(tags:GetTagged("Lava"), "")
	a.Parent = from
	list(tags:GetTagged("Hot"), "b")
	list(came, "b")
end

tests["one instance points at another, also after a move and in a copy"] = function()
	local function place(): any
		return storage({
			{
				name = "model",
				class = "Model",
				properties = { PrimaryPart = { Ref = 1 } },
				children = { { name = "root", class = "Part", id = 1 } },
			},
			{ name = "gone", class = "ObjectValue", properties = { Value = { Ref = 2 } } },
			{ name = "far", class = "ObjectValue", properties = { Value = { Ref = 1 } } },
		})
	end
	local from = place()
	local copied = from.model:Clone()
	same(copied.PrimaryPart, copied.root)
	same(from.model.PrimaryPart, from.model.root)
	raises(function()
		return from.gone.Value
	end, "it is an instance that is not there")

	from = place()
	local root = from.model.root
	root.Parent = from
	same(from.far.Value, root)
	from.far.Value = nil
	same(from.far.Value, nil)
end

tests["the address of an asset is read by its old name"] = function()
	local from = storage({
		{ name = "a", class = "ImageLabel", properties = { ImageContent = { Content = { Uri = "rbxassetid://1" } } } },
		{ name = "b", class = "ImageLabel" },
		{ name = "c", class = "ImageLabel", properties = { ImageContent = { Content = { Object = 3 } } } },
	})
	same(from.a.Image, "rbxassetid://1")
	same(from.b.Image, "")
	raises(function()
		return from.c.Image
	end, "The value of ImageLabel.Image")
	raises(function()
		return from.a.ImageContent
	end, "it is a Content")
	from.a.Image = "x"
	same(from.a.Image, "x")
end

tests["a long text is fetched when somebody reads it"] = function()
	local asked = 0
	local from = storage({
		{ name = "a", class = "StringValue", properties = { Value = { String = { at = 1, size = 2 } } } },
	}, {
		text_at = function(where: any): string
			asked += 1
			return string.sub("abcd", where.at + 1, where.at + where.size)
		end,
	})
	same(from.a.Name, "a")
	same(asked, 0)
	same(from.a.Value .. from.a.Value, "bcbc")
	same(asked, 1)
end

return tests
