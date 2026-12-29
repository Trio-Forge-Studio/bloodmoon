-- HttpService, Players, Humanoid, input, tweens, render steps, and deferred signals.

local help = require("./roblox_world")

local same, near, list, raises, run, world = help.same, help.near, help.list, help.raises, help.run, help.world
local tests = {}

tests["the place was never published"] = function()
	local game = world().env.game
	same(game.PlaceId, 0)
	same(game.GameId, 0)
	same(game.JobId, "")
end

tests["BindToClose takes a function and never calls it"] = function()
	local w = world()
	local game, called = w.env.game, false
	game:BindToClose(function()
		called = true
	end)
	run(w, function()
		w.env.task.wait(60)
	end)
	same(called, false)
	raises(function()
		game:BindToClose(1)
	end, "function expected, got number")
end

-- Debris and Lighting ---------------------------------------------------------------------------------------------

tests["Debris destroys after a time"] = function()
	local w = world()
	local env = w.env
	local debris = env.game:GetService("Debris")
	local short, usual = env.Instance.new("Part"), env.Instance.new("Part")
	short.Parent, usual.Parent = env.workspace, env.workspace
	debris:AddItem(short, 2)
	debris:AddItem(usual)
	run(w, function()
		env.task.wait(1)
		same(short.Parent, env.workspace)
		env.task.wait(1.5)
		same(short.Parent, nil)
		same(usual.Parent, env.workspace)
		env.task.wait(8)
		same(usual.Parent, nil)
	end)
	raises(function()
		debris:AddItem(nil, 1)
	end, "Argument 1 missing or nil")
end

tests["Debris holds a thousand, then the oldest goes at once"] = function()
	local env = world().env
	local debris = env.game:GetService("Debris")
	local folder = env.Instance.new("Folder")
	for at = 1, 1001 do
		local one = env.Instance.new("Folder", folder)
		one.Name = tostring(at)
		debris:AddItem(one, 60)
	end
	same(#folder:GetChildren(), 1000)
	same(folder:FindFirstChild("1"), nil)
	assert(folder:FindFirstChild("2"))
end

tests["the time of day has three names"] = function()
	local w = world()
	local lighting = w.env.game:GetService("Lighting")
	same(lighting.ClockTime, 14)
	same(lighting.TimeOfDay, "14:00:00")
	same(lighting:GetMinutesAfterMidnight(), 840)
	local seen = {}
	lighting.Changed:Connect(function(name)
		table.insert(seen, name)
	end)
	lighting.ClockTime = 6.5
	same(lighting.TimeOfDay, "06:30:00")
	list(seen, "ClockTime TimeOfDay")
	lighting.TimeOfDay = "18:15"
	same(lighting.ClockTime, 18.25)
	lighting:SetMinutesAfterMidnight(25 * 60)
	same(lighting.ClockTime, 1)
	raises(function()
		lighting.TimeOfDay = "noon"
	end, "Unable to assign property TimeOfDay")
end

tests["a tween of the time of day"] = function()
	local w = world()
	local env = w.env
	local lighting = env.game:GetService("Lighting")
	run(w, function()
		local info = env.TweenInfo.new(2, env.Enum.EasingStyle.Linear)
		env.game:GetService("TweenService"):Create(lighting, info, { ClockTime = 20 }):Play()
		env.task.wait(1)
		near(lighting.ClockTime, 17, 0.2)
		env.task.wait(1.5)
	end)
	same(lighting.ClockTime, 20)
	same(lighting.TimeOfDay, "20:00:00")
end

tests["an Accessory can be made"] = function()
	local env = world().env
	local hat = env.Instance.new("Accessory")
	same(hat.AccessoryType, env.Enum.AccessoryType.Unknown)
	same(hat:IsA("Accoutrement"), true)
	same(hat.Name, "Accessory")
	-- Another that people name, though no class here has it.
	same(env.Enum.AnimationPriority.Action.Value, 2)
end

-- ReflectionService -----------------------------------------------------------------------------------------------

-- As React does it for the names of its tags.
tests["ReflectionService names the classes"] = function()
	local service = help.world().env.game:GetService("ReflectionService")
	local tags, count = {}, 0
	for _, class in service:GetClasses() do
		tags[string.lower(class.Name)] = class.Name
		count += 1
	end
	for _, name in { "Frame", "TextLabel", "ScreenGui", "UIListLayout", "Part", "Instance", "Workspace", "VideoFrame" } do
		help.same(tags[string.lower(name)], name)
	end
	assert(count > 500, count)
	-- Each caller has a list of its own, and each class is in it once.
	table.clear(service:GetClasses())
	help.same(#service:GetClasses(), count)
	local different = 0
	for _ in tags do
		different += 1
	end
	help.same(different, count)
end

tests["what ReflectionService does not tell is an error"] = function()
	local service = help.world().env.game:GetService("ReflectionService")
	help.raises(function()
		return service:GetClasses()[1].Superclass
	end, "ReflectedClass.Superclass does not exist in bloodmoon test")
	help.raises(function()
		for _ in service:GetClasses()[1] do
		end
	end, "Going through a ReflectedClass does not exist in bloodmoon test")
	help.raises(function()
		service:GetClasses({ IsA = "GuiObject" })
	end, "A filter for ReflectionService:GetClasses does not exist in bloodmoon test")
	help.raises(function()
		service:GetClass("Part")
	end, "ReflectionService:GetClass does not exist in bloodmoon test")
end

-- HttpService -----------------------------------------------------------------------------------------------------

tests["a GUID has the form of version 4 and comes once"] = function()
	local http = world().env.game:GetService("HttpService")
	local bare, form = http:GenerateGUID(false), "%x%x%x%x"
	local wanted = `^{form}{form}%-{form}%-4%x%x%x%-[89ab]%x%x%x%-{form}{form}{form}$`
	same(string.match(bare, wanted), bare)
	same(string.lower(bare), bare)
	same(#http:GenerateGUID(), 38)
	same(string.sub(http:GenerateGUID(true), 1, 1), "\{")
	same(http:GenerateGUID(false) ~= bare, true)
	-- The next run of the tests has the same.
	same(world().env.game:GetService("HttpService"):GenerateGUID(false), bare)
end

tests["JSON goes there and back"] = function()
	local http = world().env.game:GetService("HttpService")
	same(http:JSONEncode({ 1, "a\n", true }), '[1,"a\\n",true]')
	same(http:JSONEncode({}), "[]")
	same(http:JSONEncode({ a = { b = 1.5 } }), '{"a":{"b":1.5}}')
	local back = http:JSONDecode('{"a":[1,null,3],"b":"\\u00e9","c":-1e2}')
	same(back.a[3], 3)
	same(back.b, "é")
	same(back.c, -100)
	raises(function()
		http:JSONDecode("{")
	end, "Can't parse JSON")
	raises(function()
		local loop: any = {}
		loop.loop = loop
		http:JSONEncode(loop)
	end, "cyclic")
end

tests["UrlEncode is that of the documentation"] = function()
	same(
		world().env.game:GetService("HttpService"):UrlEncode("https://www.roblox.com/discover#/"),
		"https%3A%2F%2Fwww%2Eroblox%2Ecom%2Fdiscover%23%2F"
	)
end

tests["nothing goes to the network"] = function()
	raises(function()
		world().env.game:GetService("HttpService"):GetAsync("x")
	end, "HttpService:GetAsync does not exist in bloodmoon test")
end

-- Players ---------------------------------------------------------------------------------------------------------

tests["a server has the players the test adds"] = function()
	local w = world()
	local service, seen = w.env.game:GetService("Players"), {}
	same(service.LocalPlayer, nil)
	same(#service:GetPlayers(), 0)
	service.PlayerAdded:Connect(function(player)
		table.insert(seen, `+{player}{player.Parent}`)
	end)
	service.PlayerRemoving:Connect(function(player)
		table.insert(seen, `-{player}{player.Parent}`)
	end)
	local ann = w.add_player("Ann", 12)
	w.add_player("Bob")
	list(service:GetPlayers(), "Ann Bob")
	same(service.NumPlayers, 2)
	same(service:GetPlayerByUserId(12), ann)
	same(service:GetPlayerByUserId(13), nil)
	same(ann.DisplayName, "Ann")
	same(ann.PlayerGui.ClassName, "PlayerGui")
	ann:Kick("no")
	list(service:GetPlayers(), "Bob")
	list(seen, "+AnnPlayers +BobPlayers -AnnPlayers")
end

tests["a client is itself a player"] = function()
	local service = world(true).env.game:GetService("Players")
	same(service.LocalPlayer.Name, "Player1")
	same(service:GetPlayers()[1], service.LocalPlayer)
	same(service.LocalPlayer:WaitForChild("PlayerScripts").ClassName, "PlayerScripts")
	same(service.LocalPlayer.Character, nil)
end

tests["a character comes and goes"] = function()
	local w = world()
	local player, seen, model = w.add_player("Ann"), {}, w.env.Instance.new("Model")
	player.CharacterAdded:Connect(function(it)
		table.insert(seen, `+{it}`)
	end)
	player.CharacterRemoving:Connect(function(it)
		table.insert(seen, `-{it}`)
	end)
	player.Character = model
	same(w.env.game:GetService("Players"):GetPlayerFromCharacter(model), player)
	player.Character = nil
	list(seen, "+Model -Model")
end

tests["FireClient takes a player"] = function()
	local w = world()
	w.env.Instance.new("RemoteEvent"):FireClient(w.add_player("Ann"), 1)
end

tests["a humanoid loses its health"] = function()
	local env = world().env
	local model, seen = env.Instance.new("Model"), {}
	local human = env.Instance.new("Humanoid")
	human.Parent, model.Parent = model, env.workspace
	human.HealthChanged:Connect(function(now)
		table.insert(seen, now)
	end)
	same(human.Health, 100)
	human:TakeDamage(30)
	human.Health = 500
	human.Health = -5
	human.Health = 10
	human.Health = 0
	list(seen, "70 100 0 10 0")
end

-- Input -----------------------------------------------------------------------------------------------------------

tests["nobody touches the mouse until the test says so"] = function()
	local w = world(true)
	local input, seen = w.env.game:GetService("UserInputService"), {}
	same(input:IsKeyDown(w.env.Enum.KeyCode.A), false)
	same(input:GetMouseLocation(), w.env.Vector2.zero)
	same(input.KeyboardEnabled, true)
	same(input.TouchEnabled, false)
	input.InputBegan:Connect(function(object, taken)
		table.insert(seen, `{object.KeyCode.Name} {taken}`)
	end)
	local key = w.create("InputObject")
	key.KeyCode = w.env.Enum.KeyCode.A
	w.fire(input, "InputBegan", key, false)
	list(seen, "A false")
	raises(function()
		w.fire(input, "IsKeyDown")
	end, "IsKeyDown is not an event")
	raises(function()
		input:GetDeviceRotation()
	end, "UserInputService:GetDeviceRotation does not exist in bloodmoon test")
	local box = w.env.Instance.new("TextBox")
	box:ReleaseFocus()
	help.same(box:IsFocused(), false)
	help.raises(function() box:CaptureFocus() end, "TextBox:CaptureFocus does not exist in bloodmoon test")
end

tests["the cursor of a box stays where it was set, without the focus"] = function()
	local w = world()
	local box, seen = w.env.Instance.new("TextBox"), {}
	same(box.CursorPosition, 1)
	same(box.SelectionStart, -1)
	box.Text = "héllo"
	box.Changed:Connect(function(name) table.insert(seen, name) end)
	-- The third byte is in the middle of a letter.
	box.CursorPosition, box.SelectionStart = 3, 1
	same(box.CursorPosition, 2)
	same(box.SelectionStart, 1)
	list(seen, "CursorPosition SelectionStart")
	for _, pair in { { 4, 4 }, { 100, 7 }, { 0, 1 }, { -1, -1 }, { 7, 7 } } do
		box.CursorPosition = pair[1]
		same(box.CursorPosition, pair[2])
	end
	table.clear(seen)
	box.Text = "hi"
	same(box.CursorPosition, 3)
	same(box.SelectionStart, 1)
	box.Text = "a longer one"
	box.Text = "a longer one"
	same(box.CursorPosition, 3)
	list(seen, "CursorPosition Text Text")
end

tests["a property goes back to its default"] = function()
	local w = world()
	local label = w.env.Instance.new("TextLabel")
	local seen = {}
	label.Changed:Connect(function(name) table.insert(seen, name) end)
	label.Rotation = 20
	label:ResetPropertyToDefault("Rotation")
	label:ResetPropertyToDefault("Rotation")
	same(label.Rotation, 0)
	list(seen, "Rotation Rotation")
	label.Text, label.Name = "a", "b"
	label:ResetPropertyToDefault("Text")
	label:ResetPropertyToDefault("Name")
	same(label.Text, w.env.Instance.new("TextLabel").Text)
	same(label.Name, "TextLabel")
	-- `Font` only writes `FontFace`.
	local font = label.FontFace
	label.Font = w.env.Enum.Font.Roboto
	label:ResetPropertyToDefault("Font")
	same(label.FontFace, font)
	local value = w.env.Instance.new("ObjectValue")
	value.Value = label
	value:ResetPropertyToDefault("Value")
	same(value.Value, nil)
	raises(function() label:ResetPropertyToDefault("Nothing") end, "Nothing is not a valid property name.")
	raises(function() label:ResetPropertyToDefault("ClassName") end, "Property is read only")
	raises(function() label:ResetPropertyToDefault() end, "Argument 1 missing or nil")
	-- `Image` only writes `ImageContent`.
	local image = w.env.Instance.new("ImageLabel")
	image.Image = "rbxassetid://1"
	image:ResetPropertyToDefault("Image")
	same(image.Image, "")
	-- Nothing fires when nothing changes, also when nobody read the property before.
	for class, name in { Sound = "SoundId", Decal = "Texture", ImageButton = "HoverImage", Part = "Position" } do
		local made, told = w.env.Instance.new(class), 0
		made.Changed:Connect(function() told += 1 end)
		made:ResetPropertyToDefault(name)
		same(told, 0)
	end
	raises(function() w.env.Instance.new("Model"):ResetPropertyToDefault("WorldPivot") end, "The default of Model.WorldPivot")
	local sound, heard = w.env.Instance.new("Sound"), 0
	sound.Changed:Connect(function() heard += 1 end)
	sound.SoundId = ""
	same(heard, 0)
	sound.SoundId = "rbxassetid://1"
	same(heard, 1)
end

tests["an item of an enum answers to its old name"] = function()
	local enum = world().env.Enum
	same(enum.KeyCode.Unknown, enum.KeyCode.None)
	same(enum.KeyCode.Unknown.Name, "None")
end

-- Tweens ----------------------------------------------------------------------------------------------------------

tests["GetValue has the usual curves"] = function()
	local env = world().env
	local service, styles, ways = env.game:GetService("TweenService"), env.Enum.EasingStyle, env.Enum.EasingDirection
	near(service:GetValue(0.5, styles.Linear, ways.In), 0.5)
	near(service:GetValue(0.5, styles.Quad, ways.In), 0.25)
	near(service:GetValue(0.5, styles.Quad, ways.Out), 0.75)
	near(service:GetValue(0.25, styles.Quad, ways.InOut), 0.125)
	near(service:GetValue(0.5, styles.Sine, ways.In), 1 - math.sqrt(0.5))
	near(service:GetValue(0.5, styles.Bounce, ways.Out), 0.765625)
	for _, style in styles:GetEnumItems() do
		if style.Name ~= "Bezier" and style.Name ~= "Spring" then
			for _, way in ways:GetEnumItems() do
				same(service:GetValue(-1, style, way), 0)
				same(service:GetValue(2, style, way), 1)
				-- No jump at the ends or in the middle.
				near(service:GetValue(1e-6, style, way), 0, 2e-3)
				near(service:GetValue(1 - 1e-6, style, way), 1, 2e-3)
				near(service:GetValue(0.499999, style, way), service:GetValue(0.500001, style, way), 3e-3)
			end
		end
	end
end

tests["a tween goes to its goal with the clock"] = function()
	local w = world()
	local env = w.env
	local part, seen = env.Instance.new("Part"), {}
	local info = env.TweenInfo.new(1, env.Enum.EasingStyle.Linear)
	local tween = env.game:GetService("TweenService"):Create(part, info, { Transparency = 1 })
	tween.Completed:Connect(function(state)
		table.insert(seen, state.Name)
	end)
	same(tween.PlaybackState.Name, "Begin")
	same(
		run(w, function()
			tween:Play()
			same(tween.PlaybackState.Name, "Playing")
			env.task.wait(0.5)
			near(part.Transparency, 0.5, 1e-4)
			tween.Completed:Wait()
			near(env.time(), 1, 1e-6)
		end),
		"done"
	)
	same(part.Transparency, 1)
	same(tween.PlaybackState.Name, "Completed")
	list(seen, "Completed")
end

tests["it pauses, goes on, and cancels"] = function()
	local w = world()
	local env = w.env
	local part, seen = env.Instance.new("Part"), {}
	local info = env.TweenInfo.new(1, env.Enum.EasingStyle.Linear)
	local tween = env.game:GetService("TweenService"):Create(part, info, { Transparency = 1 })
	tween.Completed:Connect(function(state)
		table.insert(seen, state.Name)
	end)
	run(w, function()
		tween:Play()
		env.task.wait(0.5)
		tween:Pause()
		env.task.wait(3)
		near(part.Transparency, 0.5, 1e-4)
		tween:Play()
		env.task.wait(0.25)
		near(part.Transparency, 0.75, 1e-4)
		tween:Cancel()
		env.task.wait(1)
		near(part.Transparency, 0.75, 1e-4)
	end)
	list(seen, "Cancelled")
end

tests["repeats and turns back"] = function()
	local w = world()
	local env = w.env
	local part = env.Instance.new("Part")
	local info = env.TweenInfo.new(1, env.Enum.EasingStyle.Linear, env.Enum.EasingDirection.In, 1, true)
	local tween = env.game:GetService("TweenService"):Create(part, info, { Position = env.Vector3.new(8, 0, 0) })
	run(w, function()
		tween:Play()
		env.task.wait(1.5)
		near(part.Position.X, 4, 1e-3)
		env.task.wait(1)
		near(part.Position.X, 4, 1e-3)
		tween.Completed:Wait()
		near(env.time(), 4, 1e-6)
	end)
	same(part.Position.X, 0)
end

tests["the later tween of a property takes it"] = function()
	local w = world()
	local env = w.env
	local part, service, info = env.Instance.new("Part"), env.game:GetService("TweenService"), env.TweenInfo.new(1)
	local first = service:Create(part, info, { Transparency = 1 })
	local other = service:Create(part, info, { Reflectance = 1 })
	first:Play()
	other:Play()
	service:Create(part, info, { Transparency = 0.5 }):Play()
	same(first.PlaybackState.Name, "Cancelled")
	same(other.PlaybackState.Name, "Playing")
end

tests["a tween without end is no reason to wait"] = function()
	local w = world()
	local env = w.env
	local info = env.TweenInfo.new(1, "Linear", "In", -1)
	env.game:GetService("TweenService"):Create(env.Instance.new("Part"), info, { Transparency = 1 }):Play()
	same(
		run(w, function()
			coroutine.yield()
		end, 5),
		"stuck"
	)
end

tests["Create refuses what cannot be"] = function()
	local env = world().env
	local service, info, part = env.game:GetService("TweenService"), env.TweenInfo.new(1), env.Instance.new("Part")
	raises(function()
		service:Create(part, info, { Nothing = 1 })
	end, "TweenService:Create no property named 'Nothing' for object 'Part'")
	raises(function()
		service:Create(part, info, { Position = 1 })
	end, "TweenService:Create property named 'Position' cannot be tweened due to type mismatch (property is a 'Vector3', but given type is 'number')")
end

-- Render steps ----------------------------------------------------------------------------------------------------

tests["render steps go by priority, before PreRender"] = function()
	local w = world(true)
	local service, seen = w.env.game:GetService("RunService"), {}
	local function say(text)
		return function()
			table.insert(seen, text)
		end
	end
	service.PreRender:Connect(say("event"))
	service:BindToRenderStep("late", 300, say("late"))
	service:BindToRenderStep("early", w.env.Enum.RenderPriority.Input.Value, say("early"))
	run(w, function()
		service.Heartbeat:Wait()
		service:UnbindFromRenderStep("late")
		service:UnbindFromRenderStep("nobody")
		service.Heartbeat:Wait()
	end)
	list(seen, "early late event early event")
	raises(function()
		world().env.game:GetService("RunService"):BindToRenderStep("x", 1, print)
	end, "BindToRenderStep can only be called from the client")
end

-- Deferred signals ------------------------------------------------------------------------------------------------

tests["a deferred world calls later"] = function()
	for behavior, wanted in { Immediate = "heard fired", Deferred = "fired heard" } do
		local w = world(false, { signal_behavior = behavior })
		local event, seen = w.env.Instance.new("BindableEvent"), {}
		event.Event:Connect(function()
			table.insert(seen, "heard")
		end)
		run(w, function()
			event:Fire()
			table.insert(seen, "fired")
			w.env.task.wait()
		end)
		list(seen, wanted)
	end
end

tests["a remote keeps its early words in a deferred world too"] = function()
	local w = world(false, { is_client = true, signal_behavior = "Deferred" })
	local event, seen = w.env.Instance.new("RemoteEvent"), {}
	run(w, function()
		event:FireServer("early")
		w.env.task.wait()
		event.OnServerEvent:Connect(function(_, text)
			table.insert(seen, text)
		end)
		event:FireServer("late")
		w.env.task.wait()
	end)
	list(seen, "early late")
end

-- What a review against the documentation found -------------------------------------------------------------------

tests["PlayerRemoving says whether the player was kicked"] = function()
	local w = world()
	local seen = {}
	w.env.game:GetService("Players").PlayerRemoving:Connect(function(_, reason)
		table.insert(seen, reason.Name)
	end)
	w.add_player():Kick()
	w.add_player():Destroy()
	list(seen, "CreatorKick Unknown")
end

tests["health goes down with MaxHealth"] = function()
	local human, seen = world().env.Instance.new("Humanoid"), {}
	human.HealthChanged:Connect(function(health)
		table.insert(seen, health)
	end)
	human.MaxHealth = 20
	same(human.Health, 20)
	human.MaxHealth = 200
	same(human.Health, 20)
	list(seen, "20")
end

tests["a render step takes a number and no item"] = function()
	local w = world(true)
	raises(function()
		w.env.game:GetService("RunService"):BindToRenderStep("x", w.env.Enum.RenderPriority.Camera, print)
	end, "number expected, got EnumItem")
end

tests["LightingChanged fires once for each change of the light"] = function()
	local w = world()
	local lighting, seen = w.env.game:GetService("Lighting"), {}
	lighting.LightingChanged:Connect(function(is_sky)
		table.insert(seen, is_sky)
	end)
	lighting.LightingChanged:Connect(function() end)
	lighting.ClockTime = 6
	lighting.FogEnd = 50
	lighting.GlobalShadows = false
	list(seen, "false")
	lighting.Brightness = 1.5
	list(seen, "false false")
end

tests["Debris.MaxItems can be read and not set"] = function()
	local debris = world().env.game:GetService("Debris")
	same(debris.MaxItems, 1000)
	raises(function()
		debris.MaxItems = 12
	end, "cannot be set")
end

tests["JSONDecode refuses a number that ends with its point"] = function()
	local http = world().env.game:GetService("HttpService")
	for _, text in { "1.", "[1.]", "1.e5", "-1.", "01" } do
		raises(function()
			http:JSONDecode(text)
		end, "")
	end
	same(http:JSONDecode("1.5e2"), 150)
	same(http:JSONDecode("10.25"), 10.25)
end

tests["the tween that is played last has the property"] = function()
	local w = world()
	local value = w.env.Instance.new("NumberValue")
	local function tween(goal: number): any
		return w.env.game:GetService("TweenService"):Create(value, w.env.TweenInfo.new(1), { Value = goal })
	end
	local a, b, c = tween(1), tween(2), tween(3)
	a.Completed:Connect(function()
		c:Play()
	end)
	a:Play()
	b:Play()
	run(w, function()
		w.env.task.wait(2)
	end)
	list({ a.PlaybackState.Name, b.PlaybackState.Name, c.PlaybackState.Name }, "Cancelled Cancelled Completed")
	same(value.Value, 3)
end

-- Where parts are -------------------------------------------------------------------------------------------------

tests["PivotTo of a part takes the parts in it along, and tells of CFrame alone"] = function()
	local env = world().env
	local root, seen = env.Instance.new("Part"), {}
	local child = env.Instance.new("Part", root)
	child.Position = env.Vector3.new(0, 1, 0)
	for _, part in { root, child } do
		part.Changed:Connect(function(name)
			table.insert(seen, name)
		end)
	end
	root:PivotTo(env.CFrame.new(5, 0, 0))
	same(root.Position, env.Vector3.new(5, 0, 0))
	same(child.Position, env.Vector3.new(5, 1, 0))
	list(seen, "CFrame CFrame")
end

tests["Rotation turns the part"] = function()
	local env = world().env
	local part = env.Instance.new("Part")
	part.Position = env.Vector3.new(1, 2, 3)
	part.Rotation = env.Vector3.new(0, 90, 0)
	near(part.CFrame.LookVector.X, -1, 1e-5)
	near(part.Rotation.Y, 90, 1e-3)
	same(part.Position, env.Vector3.new(1, 2, 3))
	part.CFrame = env.CFrame.Angles(0.5, 0.25, 0.125)
	near(part.Rotation.X, math.deg(0.5), 1e-3)
	near(part.Rotation.Z, math.deg(0.125), 1e-3)
end

tests["a PrimaryPart from outside the model lasts until the next step"] = function()
	local w = world()
	local env = w.env
	local model, stray = env.Instance.new("Model", env.workspace), env.Instance.new("Part", env.workspace)
	local own = env.Instance.new("Part", model)
	model.PrimaryPart = stray
	same(model.PrimaryPart, stray)
	run(w, function()
		env.task.wait()
		same(model.PrimaryPart, nil)
		model.PrimaryPart = own
		env.task.wait()
		same(model.PrimaryPart, own)
		own:Destroy()
		env.task.wait()
		same(model.PrimaryPart, nil)
	end)
end

tests["FontSize and TextSize are one value"] = function()
	local w = world(true)
	local sizes = w.env.Enum.FontSize
	for _, class in { "TextLabel", "TextButton", "TextBox" } do
		local label, seen = w.env.Instance.new(class), {}
		label.Changed:Connect(function(name)
			table.insert(seen, name)
		end)
		same(label.FontSize, sizes.Size8)
		label.FontSize = sizes.Size48
		same(label.TextSize, 48)
		label.TextSize = 12
		same(label.FontSize, sizes.Size12)
		label.TextSize = 12
		same(#seen, 4)
		for size, name in { [7] = "Size8", [13] = "Size14", [15] = "Size18", [50] = "Size60", [97] = "Size96" } do
			label.TextSize = size
			same(label.FontSize, sizes[name])
		end
	end
end

tests["Font and FontFace are one value"] = function()
	local env = world().env
	local fonts, seen = env.Enum.Font, {}
	for _, class in { "TextLabel", "TextButton", "TextBox" } do
		local label = env.Instance.new(class)
		same(label.Font, fonts.Legacy)
		label.Font = fonts.GothamBold
		same(label.FontFace, env.Font.fromEnum(fonts.GothamBold))
		same(label.FontFace.Family, "rbxasset://fonts/families/GothamSSm.json")
		same(label.FontFace.Weight, env.Enum.FontWeight.Bold)
		label.Changed:Connect(function(name)
			table.insert(seen, name)
		end)
		label.FontFace = env.Font.new(
			"rbxasset://fonts/families/SourceSansPro.json",
			env.Enum.FontWeight.Regular,
			env.Enum.FontStyle.Italic
		)
		same(label.Font, fonts.SourceSansItalic)
		label.FontFace = env.Font.fromId(12187365364)
		same(label.Font, fonts.Unknown)
		same(label:Clone().Font, fonts.Unknown)
	end
	list(seen, string.rep("FontFace Font ", 6):sub(1, -2))
end

tests["Font.fromEnum knows every font"] = function()
	local env = world().env
	for _, item in env.Enum.Font:GetEnumItems() do
		if item.Name == "Unknown" then
			raises(function()
				env.Font.fromEnum(item)
			end, "is no font")
		else
			local label = env.Instance.new("TextLabel")
			label.Font = item
			-- Arial is Arimo now.
			same(label.Font.Name, (string.gsub(item.Name, "^Arial", "Arimo")))
		end
	end
end

return tests
