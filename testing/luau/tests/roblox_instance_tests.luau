local help = require("./roblox_world")
local world, run, same, list, raises = help.world, help.run, help.same, help.list, help.raises

local tests = {}

local function named(env: any, class: string, name: string, parent: any?): any
	local made = env.Instance.new(class)
	made.Name = name
	made.Parent = parent
	return made
end

tests["a project's tree goes into game, with its services"] = function()
	local w = world()
	local storage = w.env.game:GetService("ReplicatedStorage")
	local top = w.build({
		name = "Game",
		class = "DataModel",
		children = {
			{
				name = "ReplicatedStorage",
				class = "ReplicatedStorage",
				children = { { name = "a", class = "ModuleScript", source = 7 } },
			},
			{ name = "TextService", class = "TextService" },
		},
	})
	same(top, w.env.game)
	same(w.env.game.ReplicatedStorage, storage)
	same(w.source_of(storage.a), 7)
	same(w.source_of(storage), nil)
	same(storage.a:GetFullName(), "ReplicatedStorage.a")
	same(storage.a:FindFirstAncestorOfClass("DataModel"), top)
	same(#storage:GetChildren(), 1)
end

tests["services"] = function()
	local env = world().env
	local game = env.game
	same(env.workspace, game.Workspace)
	same(game:GetService("Workspace"), env.workspace)
	same(game:FindService("HttpService"), nil)
	local http = game:GetService("HttpService")
	same(game:FindService("HttpService"), http)
	same(http.Parent, game)
	same(game:GetService("RunService"):IsServer(), true)
	same(game:IsLoaded(), true)
	raises(function()
		game:GetService("Part")
	end, "'Part' is not a valid Service name")
	raises(function()
		game:DefineFastFlag("Any", true)
	end, "The current thread cannot call 'DefineFastFlag'")
	raises(function()
		http.Parent = nil
	end, "The Parent property of HttpService is locked, current parent: Game, new parent NULL")
	raises(function()
		return http:PostAsync("")
	end, "HttpService:PostAsync does not exist in bloodmoon test")
end

tests["children are found by name, class and depth"] = function()
	local env = world().env
	local top = named(env, "Folder", "top")
	local a = named(env, "Model", "a", top)
	local b = named(env, "Part", "b", a)
	local c = named(env, "Part", "a", top)
	same(top.a, a)
	same(top:FindFirstChild("a"), a)
	same(top:FindFirstChild("b"), nil)
	same(top:FindFirstChild("b", true), b)
	same(top:FindFirstChildOfClass("Part"), c)
	same(top:FindFirstChildOfClass("BasePart"), nil)
	same(top:FindFirstChildWhichIsA("BasePart"), c)
	same(b:FindFirstAncestor("top"), top)
	same(b:FindFirstAncestorWhichIsA("PVInstance"), a)
	same(top:IsAncestorOf(b), true)
	same(b:IsDescendantOf(c), false)
	list(top:GetDescendants(), "a b a")
	same(b:GetFullName(), "top.a.b")
	same(b:IsA("BasePart"), true)
	same(b:IsA("Model"), false)
	same(b:IsA("Instance"), true)
	same(env.typeof(b), "Instance")
	same(env.type(b), "userdata")
end

tests["errors have Roblox's words"] = function()
	local env = world().env
	local folder = named(env, "Folder", "box", env.workspace)
	local inner = named(env, "Folder", "inner", folder)
	raises(function()
		return folder.Foo
	end, 'Foo is not a valid member of Folder "Workspace.box"')
	raises(function()
		folder.Foo = 1
	end, 'Foo is not a valid member of Folder "Workspace.box"')
	raises(function()
		folder.ClassName = "a"
	end, "Unable to assign property ClassName. Property is read only")
	raises(function()
		folder.Name = nil
	end, "Unable to assign property Name. string expected, got nil")
	raises(function()
		folder.Parent = inner
	end, "Attempt to set parent of Workspace.box to Workspace.box.inner would result in circular reference")
	raises(function()
		folder.Parent = folder
	end, "Attempt to set Workspace.box as its own parent")
	raises(function()
		folder.IsA("Folder")
	end, "Expected ':' not '.' calling member function IsA")
	raises(function()
		env.Instance.new("Workspace")
	end, 'Unable to create an Instance of type "Workspace"')
	raises(function()
		return folder:QueryDescendants("Part")
	end, "Instance:QueryDescendants does not exist in bloodmoon test. Mock it, or run this spec in Roblox.")
	raises(function()
		return env.PathWaypoint.new()
	end, "PathWaypoint.new does not exist in bloodmoon test")
end

tests["Destroy takes it out for good"] = function()
	local env = world().env
	local folder = named(env, "Folder", "box", env.workspace)
	local inner = named(env, "Folder", "inner", folder)
	local heard = {}
	folder.Destroying:Connect(function()
		table.insert(heard, `destroying in {folder.Parent}`)
	end)
	local connection = inner.ChildAdded:Connect(function() end)
	folder:Destroy()
	folder:Destroy()
	list(heard, "destroying in Workspace")
	same(folder.Parent, nil)
	same(inner.Parent, nil)
	same(connection.Connected, false)
	raises(function()
		folder.Parent = env.workspace
	end, "The Parent property of box is locked, current parent: NULL, new parent Workspace")
end

tests["moving one tells the old and the new parents"] = function()
	local env = world().env
	local from, to = named(env, "Folder", "from"), named(env, "Folder", "to")
	local model = named(env, "Model", "model", from)
	local part = named(env, "Part", "part", model)
	local heard = {}
	local function hear(object: any, event: string)
		object[event]:Connect(function(...)
			table.insert(heard, `{object}.{event}({(select(1, ...))})`)
		end)
	end
	hear(from, "DescendantRemoving")
	hear(from, "ChildRemoved")
	hear(to, "ChildAdded")
	hear(to, "DescendantAdded")
	hear(part, "AncestryChanged")
	hear(model, "Changed")
	model:GetPropertyChangedSignal("Parent"):Connect(function(...)
		table.insert(heard, `signal {select("#", ...)}`)
	end)
	model.Parent = to
	list(
		heard,
		"from.DescendantRemoving(model) from.DescendantRemoving(part) from.ChildRemoved(model) to.ChildAdded(model)"
			.. " to.DescendantAdded(model) to.DescendantAdded(part) part.AncestryChanged(model) signal 0"
			.. " model.Changed(Parent)"
	)
	model.Name = "model"
	same(#heard, 9)
end

tests["WaitForChild waits, for a new child or a new name"] = function()
	local w = world()
	local env = w.env
	same(
		run(w, function()
			env.task.delay(1, function()
				named(env, "Folder", "late", env.workspace)
			end)
			same(env.workspace:WaitForChild("late").Name, "late")
			env.task.delay(1, function()
				env.workspace.late.Name = "later"
			end)
			same(env.workspace:WaitForChild("later").Name, "later")
			same(env.workspace:WaitForChild("never", 3), nil)
			help.near(env.time(), 5)
		end),
		"done"
	)
	list(w.said, "")
end

tests["WaitForChild for what never comes is stuck and says for what"] = function()
	local w = world()
	same(
		run(w, function()
			w.env.workspace:WaitForChild("never")
		end),
		"stuck"
	)
	list(w.waiting(), 'Workspace:WaitForChild("never")')
end

tests["it warns after five seconds as Roblox does"] = function()
	local w = world()
	w.env.task.delay(10, function() end)
	run(w, function()
		w.env.workspace:WaitForChild("never")
	end)
	list(w.said, `warn: Infinite yield possible on 'Workspace:WaitForChild("never")'`)
end

tests["a class we do not know is not guessed about"] = function()
	local w = world()
	local made = w.build({ name = "odd", class = "SomeNewClass" })
	same(made:IsA("SomeNewClass"), true)
	same(made:IsA("Instance"), true)
	raises(function()
		made:IsA("BasePart")
	end, "The class SomeNewClass does not exist in bloodmoon test")
end

tests["a server has no RenderStepped"] = function()
	raises(function()
		world().env.game:GetService("RunService").RenderStepped:Connect(print)
	end, "RenderStepped event can only be used from local scripts")
	world(true).env.game:GetService("RunService").RenderStepped:Connect(print)
end

-- The tree is made when somebody looks at it ------------------------------------------------------------------------

local function place(): any
	return {
		name = "Game",
		class = "DataModel",
		children = {
			{ name = "Workspace", class = "Workspace", children = { { name = "Map", class = "Folder" } } },
			{
				name = "ReplicatedStorage",
				class = "ReplicatedStorage",
				children = {
					{ name = "a", class = "Folder", children = { { name = "m", class = "ModuleScript", source = "1" } } },
					{ name = "a", class = "Folder", children = { { name = "m", class = "ModuleScript", source = "2" } } },
				},
			},
		},
	}
end

tests["the module of a source is found, also in the second of two folders with one name"] = function()
	local tree = place()
	for _ = 1, 2 do
		local w = world()
		local game = w.build(tree)
		local module, folders = w.find_source("2"), game:GetService("ReplicatedStorage"):GetChildren()
		same(#folders, 2)
		same(module.Parent, folders[2])
		same(module, folders[2].m)
		same(w.source_of(module), "2")
		same(module:GetFullName(), "ReplicatedStorage.a.m")
		same(w.find_source("3"), nil)
		folders[2]:Destroy()
		same(w.find_source("2"), nil)
	end
end

tests["a tree nobody looked at is as whole as any"] = function()
	local w = world()
	local game = w.build(place())
	local new = w.env.Instance.new("Folder")
	new.Name, new.Parent = "Later", w.env.workspace
	list(w.env.workspace:GetChildren(), "Camera Map Later")
	same(#game:GetService("ReplicatedStorage"):GetDescendants(), 4)
	local copied = w.build(place()):GetService("ReplicatedStorage").a:Clone()
	same(w.source_of(copied.m), "1")
	run(w, function()
		same(game.Workspace:WaitForChild("Map").Name, "Map")
	end)
end

tests["what an empty instance gives can be written to"] = function()
	local part = world().env.Instance.new("Folder")
	for _, given in { part:GetChildren(), part:GetDescendants(), part:GetTags(), part:GetAttributes() } do
		given[1] = true
	end
	list(part:GetChildren(), "")
	list(part:GetTags(), "")
	same(part:GetAttribute("1"), nil)
end

tests["a world nobody holds is freed"] = function()
	local held = setmetatable({}, { __mode = "v" })
	for at = 1, 40 do
		local w = world()
		w.build(place())
		run(w, function()
			w.env.workspace.ChildAdded:Connect(print)
			w.env.task.wait(1)
		end)
		held[at] = w
	end
	-- Luau cannot be told to collect, so this makes garbage until it has.
	local limit = gcinfo() * 3
	for _ = 1, 200 do
		if next(held) == nil or gcinfo() > limit then
			break
		end
		for _ = 1, 100 do
			table.create(1000, 0)
		end
	end
	local count = 0
	for _ in held do
		count += 1
	end
	if count > 20 then
		error(`{count} of 40 worlds are still there`)
	end
end

tests["what is destroyed cannot be put back by those who hear of it"] = function()
	local env = world().env
	local folder, other = env.Instance.new("Folder"), env.Instance.new("Folder")
	local part = env.Instance.new("Part", folder)
	local said = nil
	folder.DescendantRemoving:Connect(function(one)
		local _, why = pcall(function()
			one.Parent = other
		end)
		said = why
	end)
	part:Destroy()
	same(part.Parent, nil)
	same(#other:GetChildren(), 0)
	same(string.find(said, "The Parent property of Part is locked", 1, true) ~= nil, true)
end

tests["a move inside a folder removes nothing from it"] = function()
	local env = world().env
	local root, seen = env.Instance.new("Folder"), {}
	local from, to = env.Instance.new("Folder", root), env.Instance.new("Folder", root)
	local part = env.Instance.new("Part", from)
	for name, folder in { root = root, from = from, to = to } do
		folder.DescendantRemoving:Connect(function()
			table.insert(seen, `{name}-`)
		end)
		folder.DescendantAdded:Connect(function()
			table.insert(seen, `{name}+`)
		end)
	end
	part.Parent = to
	list(seen, "from- to+")
	part.Parent = root
	list(seen, "from- to+ to-")
	part.Parent = nil
	list(seen, "from- to+ to- root-")
end

tests["FindFirstDescendant is disabled, as in Roblox"] = function()
	raises(function()
		world().env.workspace:FindFirstDescendant("Part")
	end, "Use FindFirstChild with true")
end

return tests
