-- Attributes, tags, CollectionService, Clone, and the properties of the class database.

local help = require("./roblox_world")

local same, list, raises, world = help.same, help.list, help.raises, help.world
local tests = {}

tests["an attribute tells when it changes, and only then"] = function()
	local env = world().env
	local part, seen = env.Instance.new("Folder"), {}
	part.AttributeChanged:Connect(function(name)
		table.insert(seen, `any {name}`)
	end)
	part:GetAttributeChangedSignal("Health"):Connect(function(...)
		table.insert(seen, `Health {select("#", ...)}`)
	end)
	part:SetAttribute("Health", 5)
	part:SetAttribute("Health", 5)
	part:SetAttribute("Other", true)
	part:SetAttribute("Health", nil)
	list(seen, "Health 0 any Health any Other Health 0 any Health")
	same(part:GetAttribute("Health"), nil)
	same(part:GetAttributes().Other, true)
	same(part:GetAttributeChangedSignal("Health"), part:GetAttributeChangedSignal("Health"))
end

tests["GetAttributes is a copy"] = function()
	local part = world().env.Instance.new("Folder")
	part:SetAttribute("a", 1)
	part:GetAttributes().a = 2
	same(part:GetAttribute("a"), 1)
end

tests["what cannot be an attribute is refused"] = function()
	local part = world().env.Instance.new("Folder")
	raises(function()
		part:SetAttribute("a", {})
	end, "Array is not a supported attribute type")
	part:SetAttribute("a", part)
	same(part:GetAttribute("a"), part)
	raises(function()
		part:SetAttribute("a b", 1)
	end, "a b")
	raises(function()
		part:SetAttribute("RBXa", 1)
	end, "RBX")
end

tests["tags are kept in order and once"] = function()
	local part = world().env.Instance.new("Folder")
	part:AddTag("b")
	part:AddTag("a")
	part:AddTag("b")
	list(part:GetTags(), "b a")
	part:RemoveTag("b")
	part:RemoveTag("b")
	same(part:HasTag("b"), false)
	same(part:HasTag("a"), true)
end

tests["CollectionService knows only what is in the game"] = function()
	local env = world().env
	local service, seen = env.game:GetService("CollectionService"), {}
	local function hear(signal, text)
		signal:Connect(function(object)
			table.insert(seen, `{text}{object}`)
		end)
	end
	hear(service:GetInstanceAddedSignal("t"), "+")
	hear(service:GetInstanceRemovedSignal("t"), "-")
	hear(service.TagAdded, "first:")
	hear(service.TagRemoved, "last:")
	local folder, part = env.Instance.new("Folder"), env.Instance.new("Part")
	part.Parent = folder
	service:AddTag(part, "t")
	list(service:GetTagged("t"), "")
	folder.Parent = env.workspace
	list(service:GetTagged("t"), "Part")
	list(service:GetAllTags(), "t")
	folder:AddTag("t")
	list(service:GetTagged("t"), "Part Folder")
	-- Moving inside the game is neither.
	folder.Parent = env.game:GetService("ReplicatedStorage")
	service:RemoveTag(folder, "t")
	folder:Destroy()
	list(service:GetTagged("t"), "")
	list(seen, "first:t +Part +Folder -Folder last:t -Part")
end

tests["a clone is the same, apart, and points at its own"] = function()
	local env = world().env
	local model, part = env.Instance.new("Model"), env.Instance.new("Part")
	part.Name, part.Parent, part.Transparency = "Root", model, 0.5
	model.PrimaryPart = part
	model:SetAttribute("a", 1)
	model:AddTag("t")
	local lost = env.Instance.new("Folder")
	lost.Archivable, lost.Parent = false, model
	local outside = env.Instance.new("ObjectValue")
	outside.Value, outside.Parent = env.workspace, model
	model.Parent = env.workspace
	local heard = 0
	model.ChildAdded:Connect(function()
		heard += 1
	end)

	local made = model:Clone()
	same(made.Parent, nil)
	list(made:GetChildren(), "Root Value")
	same(made.PrimaryPart, made.Root)
	same(made.PrimaryPart ~= part, true)
	same(made.Root.Transparency, 0.5)
	same(made.Value.Value, env.workspace)
	same(made:GetAttribute("a"), 1)
	list(made:GetTags(), "t")
	made:SetAttribute("a", 2)
	made.Root.Name = "Other"
	env.Instance.new("Folder").Parent = made
	same(model:GetAttribute("a"), 1)
	same(part.Name, "Root")
	same(heard, 0)
	same(lost:Clone(), nil)
end

tests["the clone of a module has its source"] = function()
	local w = world()
	local folder = w.build({ name = "f", class = "Folder", children = { { name = "m", class = "ModuleScript", source = "x" } } })
	same(w.source_of(folder:Clone().m), "x")
end

tests["properties have Roblox's defaults and types"] = function()
	local env = world().env
	local part = env.Instance.new("Part")
	same(part.Anchored, false)
	same(part.Size, env.Vector3.new(4, 1.2, 2))
	same(part.Material, env.Enum.Material.Plastic)
	part.Material = "Wood"
	same(part.Material, env.Enum.Material.Wood)
	part.Anchored = 1
	same(part.Anchored, true)
	raises(function()
		part.Material = "Nothing"
	end, 'Unable to assign property Material. Invalid value "Nothing" for enum Material')
	raises(function()
		return part:getMass()
	end, "BasePart:getMass does not exist in bloodmoon test")
	raises(function()
		return part.DataCost
	end, "only Roblox itself or plugins may use it")
	raises(function()
		part.ClassName = "x"
	end, "Unable to assign property ClassName. Property is read only")
	raises(function()
		part.Nothing = 1
	end, "Nothing is not a valid member of Part")
end

tests["what the engine works out is not guessed"] = function()
	local frame = world().env.Instance.new("Frame")
	raises(function()
		return frame.AbsoluteSize
	end, "AbsoluteSize does not exist in bloodmoon test")
end

tests["a value tells what it is now"] = function()
	local env = world().env
	local value, seen = env.Instance.new("IntValue"), {}
	value.Changed:Connect(function(now)
		table.insert(seen, now)
	end)
	value.Value = 3
	value.Value = 3
	value.Name = "n"
	list(seen, "3")
end

tests["a part is where it was put"] = function()
	local env = world().env
	local part, seen = env.Instance.new("Part"), {}
	for _, name in { "CFrame", "Position" } do
		part:GetPropertyChangedSignal(name):Connect(function()
			table.insert(seen, name)
		end)
	end
	part.Position = env.Vector3.new(1, 2, 3)
	list(seen, "CFrame Position")
	same(part.CFrame, env.CFrame.new(1, 2, 3))
	part.Orientation = env.Vector3.new(0, 90, 0)
	same(part.Position, env.Vector3.new(1, 2, 3))
	help.near(part.CFrame.LookVector.X, -1, 1e-5)
	help.near(part.Orientation.Y, 90, 1e-3)
end

tests["a model goes with its pivot"] = function()
	local env = world().env
	local model, a, b = env.Instance.new("Model"), env.Instance.new("Part"), env.Instance.new("Part")
	a.Parent, b.Parent = model, model
	b.Position = env.Vector3.new(5, 0, 0)
	raises(function()
		model:GetPivot()
	end, "The pivot of a Model without PrimaryPart")
	model.PrimaryPart = a
	model:PivotTo(env.CFrame.new(0, 10, 0))
	same(a.Position, env.Vector3.new(0, 10, 0))
	same(b.Position, env.Vector3.new(5, 10, 0))
	same(model:GetPivot(), env.CFrame.new(0, 10, 0))
end

tests["a tag given or taken by those who hear of the instance counts once"] = function()
	local env = world().env
	local service, heard = env.game:GetService("CollectionService"), {}
	service:GetInstanceAddedSignal("T"):Connect(function()
		table.insert(heard, "in")
	end)
	service:GetInstanceRemovedSignal("T"):Connect(function()
		table.insert(heard, "out")
	end)
	local folder = env.Instance.new("Folder", env.workspace)
	folder.ChildAdded:Connect(function(child)
		child:AddTag("T")
	end)
	local part = env.Instance.new("Part", folder)
	same(#service:GetTagged("T"), 1)
	part:RemoveTag("T")
	same(#service:GetTagged("T"), 0)

	folder.ChildRemoved:Connect(function(child)
		child:RemoveTag("T")
	end)
	part.Parent = nil
	part.Parent = folder
	part.Parent = nil
	same(#service:GetTagged("T"), 0)
	list(heard, "in out in out")
end

tests["one that is sent away as it comes is not in the list of its tag"] = function()
	local env = world().env
	local service = env.game:GetService("CollectionService")
	local folder = env.Instance.new("Folder", env.workspace)
	folder.ChildAdded:Connect(function(child)
		child.Parent = nil
	end)
	local part = env.Instance.new("Part")
	part:AddTag("T")
	part.Parent = folder
	same(#service:GetTagged("T"), 0)
end

return tests
