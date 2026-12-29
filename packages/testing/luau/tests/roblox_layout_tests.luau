-- Places and sizes: that the world tells `packages/layout` what it has to know, and when. The rules themselves are tested there.

local help = require("./roblox_world")

local same, list = help.same, help.list
local tests = {}

local function world(): any
	return help.world(true, { layout = { open = host.layout, solve = host.solve } })
end

-- A frame of 200 by 100 in a screen, and a maker of objects.
local function begin(): (any, any, any)
	local all = world()
	local env = all.env
	local function make(class: string, properties: any, parent: any): any
		local object = env.Instance.new(class)
		for name, value in properties do
			object[name] = value
		end
		object.Parent = parent
		return object
	end
	local screen = make("ScreenGui", {}, env.game:GetService("Players").LocalPlayer.PlayerGui)
	return all, make, make("Frame", { Size = env.UDim2.fromOffset(200, 100) }, screen)
end

local function size(object: any): string
	return `{object.AbsoluteSize.X}x{object.AbsoluteSize.Y}`
end

local function refused(work: () -> any): string
	local ok, why = pcall(work)
	same(ok, false)
	return why
end

tests["a size is right in the line after the change"] = function()
	local all, make, frame = begin()
	local UDim2 = all.env.UDim2
	local child = make("Frame", { Size = UDim2.fromScale(0.5, 0.5), Position = UDim2.fromOffset(7, 9) }, frame)
	same(size(child), "100x50")
	frame.Size = UDim2.fromOffset(300, 80)
	same(size(child), "150x40")
	frame.Position = UDim2.fromOffset(10, 20)
	same(child.AbsolutePosition - frame.AbsolutePosition, all.env.Vector2.new(7, 9))
	frame.BackgroundTransparency = 1
	same(size(child), "150x40")
end

tests["an object that comes, moves and goes"] = function()
	local all, make, frame = begin()
	local UDim2 = all.env.UDim2
	local child = make("Frame", { Size = UDim2.fromScale(0.5, 0.5) }, frame)
	same(size(child), "100x50")
	local inner = make("Frame", { Size = UDim2.fromScale(0.5, 0.5) }, child)
	local deep = make("Frame", { Size = UDim2.fromScale(0.5, 0.5) }, inner)
	same(size(deep), "25x12.5")
	deep.Parent = frame
	same(size(deep), "100x50")
	child:Destroy()
	local late = make("Frame", { Size = UDim2.fromScale(1, 1) }, frame)
	same(size(late), "200x100")
	same(size(deep), "100x50")
end

tests["a list places its objects in the order they came, also when one comes back"] = function()
	local all, make, frame = begin()
	local UDim2 = all.env.UDim2
	local layout = make("UIListLayout", { SortOrder = "LayoutOrder" }, frame)
	local rows = {}
	for at = 1, 3 do
		rows[at] = make("Frame", { Size = UDim2.fromOffset(10, 10 * at) }, frame)
	end
	local function places()
		local found = {}
		for at, row in rows do
			found[at] = row.AbsolutePosition.Y - frame.AbsolutePosition.Y
		end
		return found
	end
	list(places(), "0 10 30")
	same(layout.AbsoluteContentSize, all.env.Vector2.new(10, 60))
	rows[1].Parent = nil
	rows[1].Parent = frame
	list(places(), "50 0 20")
	rows[3].LayoutOrder = -1
	list(places(), "50 30 0")
end

tests["a frame that stood in nothing gets its share when it is put in"] = function()
	local all, make, frame = begin()
	local folder = make("Folder", {}, nil)
	local child = make("Frame", { Size = all.env.UDim2.new(0.5, 4, 0.5, 6) }, folder)
	same(size(child), "4x6")
	folder.Parent = frame
	same(size(child), "104x56")
end

tests["who listens hears of a size when the code gives way, or when it is read"] = function()
	local all, make, frame = begin()
	local env, seen = all.env, {}
	local child = make("Frame", { Size = env.UDim2.fromScale(0.5, 0.5) }, frame)
	child:GetPropertyChangedSignal("AbsoluteSize"):Connect(function()
		table.insert(seen, size(child))
	end)
	same(help.run(all, function()
		frame.Size = env.UDim2.fromOffset(100, 100)
		frame.Size = env.UDim2.fromOffset(120, 100)
		same(#seen, 0)
		env.task.wait()
		list(seen, "60x50")
		-- Reading it before the frame ends takes nothing away.
		frame.Size = env.UDim2.fromOffset(20, 20)
		same(size(child), "10x10")
		list(seen, "60x50 10x10")
		env.task.wait()
		same(#seen, 2)
		frame.Position = env.UDim2.fromOffset(5, 5)
		env.task.wait()
		same(#seen, 2)
	end), "done")
	-- A listener alone is nothing to wait for.
	same(all.wait_for(function()
		return false
	end, 5), "stuck")
end

tests["those above hear first, and of all that a listener changes"] = function()
	local all, make, frame = begin()
	local env, seen = all.env, {}
	local child = make("Frame", { Size = env.UDim2.fromScale(0.5, 0.5) }, frame)
	local other = make("Frame", { Size = env.UDim2.fromOffset(1, 1) }, frame)
	for name, object in { child = child, other = other } do
		object:GetPropertyChangedSignal("AbsoluteSize"):Connect(function()
			table.insert(seen, name)
		end)
	end
	frame:GetPropertyChangedSignal("AbsoluteSize"):Connect(function()
		table.insert(seen, "frame")
		other.Size = env.UDim2.fromOffset(frame.AbsoluteSize.X, 1)
	end)
	same(help.run(all, function()
		frame.Size = env.UDim2.fromOffset(100, 100)
		env.task.wait()
		list(seen, "frame child other")
	end), "done")
end

tests["Changed tells of sizes too, and each once"] = function()
	local all, make, frame = begin()
	local env, seen = all.env, {}
	local label = make("TextLabel", { Size = env.UDim2.fromScale(0.5, 0.5) }, frame)
	label.Changed:Connect(function(name: string)
		table.insert(seen, name)
	end)
	label:GetPropertyChangedSignal("AbsoluteSize"):Connect(function()
		table.insert(seen, "own")
	end)
	same(help.run(all, function()
		frame.Size = env.UDim2.fromOffset(100, 100)
		env.task.wait()
		list(seen, "AbsoluteSize own")
		-- Something above the screen's object goes.
		frame.Parent.Parent = nil
		env.task.wait()
		local count = #seen
		assert(count > 1, "it stands in no screen any more")
		label:Destroy()
		frame.Size = env.UDim2.fromOffset(50, 50)
		env.task.wait()
		same(#seen, count)
	end), "done")
end

tests["a property that raises works again when the cause is gone"] = function()
	local all, make, frame = begin()
	local env = all.env
	local label = make("TextLabel", { Text = "<b>a</b>", RichText = true, Font = "GothamMedium", Size = env.UDim2.fromOffset(50, 20) }, frame)
	assert(string.find(refused(function()
		return label.TextBounds
	end), "rich text with tags"))
	same(size(label), "50x20")
	label.RichText = false
	assert(label.TextBounds.X > 0)
end

tests["who listens before it is put into the screen hears how large it became there"] = function()
	local all, make, frame = begin()
	local env, seen = all.env, {}
	local box = make("Frame", { AutomaticSize = "XY" }, nil)
	make("Frame", { Size = env.UDim2.fromOffset(150, 24) }, box)
	box:GetPropertyChangedSignal("AbsoluteSize"):Connect(function()
		table.insert(seen, size(box))
	end)
	same(size(box), "0x0")
	same(help.run(all, function()
		box.Parent = frame
		env.task.wait()
		list(seen, "150x24")
	end), "done")
end

tests["two players with an interface each"] = function()
	local all = help.world(false, { layout = { open = host.layout, solve = host.solve } })
	local env = all.env
	local rows = {}
	for at = 1, 2 do
		local screen = env.Instance.new("ScreenGui")
		screen.Parent = all.add_player(`Cat{at}`).PlayerGui
		rows[at] = env.Instance.new("Frame")
		rows[at].Size = env.UDim2.new(0.5, at, 0, 10)
		rows[at].Parent = screen
	end
	same(size(rows[1]), "641x10")
	same(size(rows[2]), "642x10")
	rows[1].Parent = rows[2]
	same(size(rows[1]), "322x10")
	rows[2].Parent.Parent.Parent:Destroy()
	same(all.wait_for(function() return true end, 1), "done")
end

tests["an object that moves into one that is new, and two that change places"] = function()
	local all, make, frame = begin()
	local env = all.env
	local off = env.UDim2.fromOffset
	local layout = make("UIListLayout", {}, frame)
	local a = make("Frame", { Size = off(30, 20) }, frame)
	same(layout.AbsoluteContentSize, env.Vector2.new(30, 20))
	local b = make("Frame", { Size = off(100, 50) }, frame)
	a.Parent = b
	same(layout.AbsoluteContentSize, env.Vector2.new(100, 50))
	a:Destroy()
	same(layout.AbsoluteContentSize, env.Vector2.new(100, 50))
	local c = make("Frame", { Size = env.UDim2.fromScale(1, 1) }, b)
	same(size(c), "100x50")
	b.Parent = nil
	c.Parent = frame
	b.Parent = c
	same(size(c), "200x100")
	same(size(b), "100x50")
end

tests["IgnoreGuiInset gives a screen the whole window"] = function()
	local _, _, frame = begin()
	local screen = frame.Parent
	same(size(screen), "1280x662")
	screen.IgnoreGuiInset = true
	same(size(screen), "1280x720")
	same(screen.AbsolutePosition.Y, -58)
end

tests["a size that nobody can say keeps no other from being told"] = function()
	local all, make, frame = begin()
	local env, seen = all.env, {}
	local board = make("BillboardGui", { Size = env.UDim2.fromScale(1, 1) }, nil)
	local on_board = make("Frame", { Size = env.UDim2.fromOffset(5, 5) }, board)
	frame:GetPropertyChangedSignal("AbsoluteSize"):Connect(function()
		table.insert(seen, size(frame))
	end)
	for _, object in { board, on_board } do
		assert(string.find(refused(function()
			return object.AbsoluteSize
		end), "a BillboardGui whose Size has a scale", 1, true))
	end
	same(help.run(all, function()
		frame.Size = env.UDim2.fromOffset(60, 50)
		env.task.wait()
		list(seen, "60x50")
	end), "done")
	board.Size = env.UDim2.fromOffset(60, 50)
	same(size(board), "60x50")
	same(size(on_board), "5x5")
end

tests["a screen in a screen, whose size nobody can say"] = function()
	local all, make, frame = begin()
	local env = all.env
	local screen = frame.Parent
	local board = make("BillboardGui", { Size = env.UDim2.fromScale(1, 1) }, screen)
	local on_board = make("Frame", { Size = env.UDim2.fromScale(1, 1) }, board)
	for _, object in { on_board, board } do
		assert(string.find(refused(function()
			return object.AbsoluteSize
		end), "a BillboardGui whose Size has a scale", 1, true))
		same(size(screen), "1280x662")
		same(size(frame), "200x100")
	end
	board.Size = env.UDim2.fromOffset(60, 50)
	same(size(on_board), "60x50")
end

tests["a value that is not known here, and then the default"] = function()
	local all = begin()
	local screen = all.build({ class = "ScreenGui", name = "s", properties = { ScreenInsets = { Enum = 99999 } } })
	refused(function()
		return screen.AbsoluteSize
	end)
	screen.ScreenInsets = "CoreUISafeInsets"
	same(size(screen), "1280x662")
end

tests["a canvas is scrolled no further than it goes"] = function()
	local all, make, frame = begin()
	local env = all.env
	local V, off = env.Vector2.new, env.UDim2.fromOffset
	local scroll = make("ScrollingFrame", { Size = off(100, 100), CanvasSize = off(0, 300), CanvasPosition = V(0, 50) }, frame)
	same(scroll.CanvasPosition, V(0, 0))
	scroll.CanvasPosition = V(0, 150)
	same(scroll.CanvasPosition, V(0, 150))
	scroll.CanvasPosition = V(50, 900)
	same(scroll.CanvasPosition, V(0, 200))
	same(help.run(all, function()
		scroll.CanvasSize = off(0, 150)
		same(scroll.CanvasPosition, V(0, 200))
		env.task.wait()
		same(scroll.CanvasPosition, V(0, 50))
	end), "done")
end

tests["a text, and a font that is not there"] = function()
	local all, make, frame = begin()
	local env = all.env
	local label = make("TextLabel", { Text = "Boutique", TextSize = 16, Font = "GothamMedium", AutomaticSize = "XY" }, frame)
	same(label.TextBounds, label.AbsoluteSize)
	same(label.TextBounds.Y, 16)
	same(label.TextFits, true)
	same(env.game:GetService("TextService"):GetTextSize("Boutique", 16, env.Enum.Font.GothamMedium, env.Vector2.new(1000, 1000)), label.TextBounds)
	label.Font = "BuilderSans"
	assert(string.find(refused(function()
		return label.AbsoluteSize
	end), "the font BuilderSans Regular is not in it, which .*TextLabel has"))
	-- Only what depends on it.
	same(size(frame), "200x100")
	label.AutomaticSize = "None"
	same(size(label), "0x0")
end

tests["without a layout these properties are absent"] = function()
	local env = help.world(true).env
	assert(string.find(refused(function()
		return env.Instance.new("Frame").AbsoluteSize
	end), "does not exist in bloodmoon test"))
end

return tests
