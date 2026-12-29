-- The TextBox with the focus, and what GuiService says of the top bar and of what is selected.

local help = require("./roblox_world")

local same, list, raises = help.same, help.list, help.raises
local tests = {}

-- A box in the game, and what is heard of it and of UserInputService.
local function box(w: any, name: string, seen: { string }): any
	local gui = w.env.Instance.new("ScreenGui", w.env.game:GetService("CoreGui"))
	local made = w.env.Instance.new("TextBox")
	made.Name, made.Parent = name, gui
	made.Focused:Connect(function()
		table.insert(seen, `{name}.Focused`)
	end)
	made.FocusLost:Connect(function(entered, input)
		table.insert(seen, `{name}.FocusLost({entered},{input})`)
	end)
	return made
end

local function input_of(w: any, seen: { string }): any
	local input = w.env.game:GetService("UserInputService")
	input.TextBoxFocused:Connect(function(one)
		table.insert(seen, `focused:{one}`)
	end)
	input.TextBoxFocusReleased:Connect(function(one)
		table.insert(seen, `released:{one}`)
	end)
	return input
end

tests["a box takes the focus and gives it back"] = function()
	local w = help.world(true)
	local seen = {}
	local input = input_of(w, seen)
	local a = box(w, "A", seen)
	a:CaptureFocus()
	a:CaptureFocus()
	same(a:IsFocused(), true)
	same(input:GetFocusedTextBox(), a)
	a:ReleaseFocus(true)
	a:ReleaseFocus()
	same(a:IsFocused(), false)
	same(input:GetFocusedTextBox(), nil)
	list(seen, "A.Focused focused:A A.FocusLost(true,nil) released:A")
	raises(function()
		a.CaptureFocus()
	end, "Expected ':' not '.' calling member function CaptureFocus")
end

tests["only one box has the focus"] = function()
	local w = help.world(true)
	local seen = {}
	local input = input_of(w, seen)
	local a, b = box(w, "A", seen), box(w, "B", seen)
	a:CaptureFocus()
	table.clear(seen)
	b:CaptureFocus()
	-- UserInputService says nothing of the first.
	list(seen, "A.FocusLost(false,nil) B.Focused focused:B")
	same(a:IsFocused(), false)
	same(input:GetFocusedTextBox(), b)
end

tests["a box that hears it has lost the focus can take it back"] = function()
	local w = help.world(true)
	local seen = {}
	local a, b = box(w, "A", seen), box(w, "B", seen)
	local once = false
	a.FocusLost:Connect(function()
		if not once then
			once = true
			a:CaptureFocus()
		end
	end)
	a:CaptureFocus()
	b:CaptureFocus()
	same(a:IsFocused(), true)
	same(b:IsFocused(), false)
end

tests["a box that clears on focus is cleared"] = function()
	local w = help.world(true)
	local a = box(w, "A", {})
	a.Text = "héllo"
	a.ClearTextOnFocus = false
	a:CaptureFocus()
	same(a.Text, "héllo")
	a:ReleaseFocus()
	a.ClearTextOnFocus = true
	a.TextEditable = false
	a.Visible = false
	a:CaptureFocus()
	same(a:IsFocused(), true)
	same(a.Text, "")
end

tests["the cursor counts bytes, with and without the focus"] = function()
	local w = help.world(true)
	local a = box(w, "A", {})
	a.ClearTextOnFocus = false
	same(a.CursorPosition, 1)
	same(a.SelectionStart, -1)
	a.Text = "héllo"
	-- The third byte is in the middle of a letter.
	a.CursorPosition, a.SelectionStart = 3, 1
	same(a.CursorPosition, 2)
	same(a.SelectionStart, 1)
	a:CaptureFocus()
	same(a.CursorPosition, 7)
	same(a.SelectionStart, -1)
	for _, pair in { { 3, 2 }, { 4, 4 }, { 100, 7 }, { 0, 1 } } do
		a.CursorPosition = pair[1]
		same(a.CursorPosition, pair[2])
	end
	a.CursorPosition, a.SelectionStart = 5, 2
	local moved = 0
	a:GetPropertyChangedSignal("CursorPosition"):Connect(function()
		moved += 1
	end)
	a:ReleaseFocus()
	same(a.CursorPosition, -1)
	same(a.SelectionStart, -1)
	same(moved, 1)
end

tests["a box whose cursor is nowhere has no focus until it is somewhere"] = function()
	local w = help.world(true)
	local seen = {}
	local input = input_of(w, seen)
	local a = box(w, "A", seen)
	a.ClearTextOnFocus, a.Text = false, "hi"
	a:CaptureFocus()
	table.clear(seen)
	a.CursorPosition = -1
	same(a:IsFocused(), false)
	same(input:GetFocusedTextBox(), nil)
	a.CursorPosition = 2
	same(a:IsFocused(), true)
	same(input:GetFocusedTextBox(), a)
	list(seen, "")
end

tests["a box that another takes the focus from keeps its cursor"] = function()
	local w = help.world(true)
	local a, b = box(w, "A", {}), box(w, "B", {})
	a.ClearTextOnFocus, a.Text = false, "something"
	a:CaptureFocus()
	a.CursorPosition, a.SelectionStart = 3, 2
	b:CaptureFocus()
	same(a.CursorPosition, 3)
	same(a.SelectionStart, 2)
end

tests["a shorter text takes the cursor along, and is told after it"] = function()
	local w = help.world(true)
	local a = box(w, "A", {})
	a.ClearTextOnFocus, a.Text = false, "something"
	a:CaptureFocus()
	a.SelectionStart = 6
	local seen = {}
	a.Changed:Connect(function(name)
		table.insert(seen, name)
	end)
	a.Text = "hi"
	same(a.CursorPosition, 3)
	same(a.SelectionStart, 3)
	list(seen, "CursorPosition SelectionStart Text ContentText")
	table.clear(seen)
	a.Text = "a longer one"
	a.Text = "a longer one"
	same(a.CursorPosition, 3)
	list(seen, "Text ContentText")
end

tests["ContentText is the text without tags"] = function()
	local w = help.world(true)
	for _, class in { "TextLabel", "TextButton", "TextBox" } do
		local label = w.env.Instance.new(class)
		local seen = {}
		label.Changed:Connect(function(name)
			table.insert(seen, name)
		end)
		label.Text = "a < b"
		same(label.ContentText, "a < b")
		list(seen, "Text ContentText")
		label.RichText = true
		raises(function()
			return label.ContentText
		end, "ContentText of a RichText with tags does not exist in bloodmoon test")
		label.Text = "plain"
		same(label.ContentText, "plain")
	end
end

tests["a box that leaves the game loses the focus, and none outside takes it"] = function()
	local w = help.world(true)
	for _, how in { "Parent", "Destroy", "above" } do
		local seen = {}
		local a = box(w, "A", seen)
		local gui = a.Parent
		a:CaptureFocus()
		table.clear(seen)
		if how == "Parent" then
			a.Parent = nil
		elseif how == "Destroy" then
			a:Destroy()
		else
			gui:Destroy()
		end
		list(seen, "A.FocusLost(false,nil)")
		same(a:IsFocused(), false)
	end
	local seen = {}
	local a = box(w, "A", seen)
	local gui = a.Parent
	a:CaptureFocus()
	table.clear(seen)
	a.Parent = w.env.Instance.new("Frame", gui)
	same(a:IsFocused(), true)
	a.Parent = nil
	-- Outside, it says `Focused` all the same.
	a:CaptureFocus()
	same(a:IsFocused(), false)
	same(w.env.game:GetService("UserInputService"):GetFocusedTextBox(), nil)
	list(seen, "A.FocusLost(false,nil) A.Focused")
end

tests["each player's computer has a focus of its own"] = function()
	local w = help.world(false, { spec = { note = "THE NOTE" } })
	local anna, bob = w.visits.add("Anna"), w.visits.add("Bob")
	local input = w.env.game:GetService("UserInputService")
	local seen = {}
	local a, b = box(w, "A", {}), box(w, "B", {})
	local function at(player: any, work: () -> ())
		w.visits.run_as(player, function(thrown)
			return thrown
		end, work)
	end
	at(bob, function()
		input.TextBoxFocused:Connect(function(one)
			table.insert(seen, `bob:{one}`)
		end)
	end)
	a:CaptureFocus()
	at(bob, function()
		same(input:GetFocusedTextBox(), nil)
		b:CaptureFocus()
		same(b:IsFocused(), true)
		same(a:IsFocused(), false)
	end)
	same(a:IsFocused(), true)
	same(b:IsFocused(), false)
	-- The first player is at the world's own computer.
	at(anna, function()
		same(input:GetFocusedTextBox(), a)
	end)
	list(seen, "bob:B")
end

tests["a player who leaves takes only their own focus along"] = function()
	local w = help.world(false)
	local input = w.env.game:GetService("UserInputService")
	local seen = {}
	local own, a, b = box(w, "Own", {}), box(w, "A", {}), box(w, "B", {})
	local function at(player: any, work: () -> ())
		w.visits.run_as(player, function(thrown)
			return thrown
		end, work)
	end
	own:CaptureFocus()
	local anna, bob = w.visits.add("Anna"), w.visits.add("Bob")
	-- Who comes first is at the computer that was the world's own.
	at(anna, function()
		same(input:GetFocusedTextBox(), own)
		a:CaptureFocus()
	end)
	at(bob, function()
		input.TextBoxFocusReleased:Connect(function(one)
			table.insert(seen, `released:{one}`)
		end)
		same(input:GetFocusedTextBox(), nil)
		b:CaptureFocus()
	end)
	w.visits.remove(anna)
	at(bob, function()
		same(b:IsFocused(), true)
		same(input:GetFocusedTextBox(), b)
	end)
	w.visits.remove(bob)
	same(input:GetFocusedTextBox(), nil)
	local carl = w.visits.add("Carl")
	at(carl, function()
		same(input:GetFocusedTextBox(), nil)
		same(a:IsFocused(), false)
	end)
	list(seen, "")
end

tests["two players can have the focus in one box"] = function()
	local w = help.world(false)
	local anna, bob = w.visits.add("Anna"), w.visits.add("Bob")
	local sign = box(w, "Sign", {})
	local function at(player: any, work: () -> ())
		w.visits.run_as(player, function(thrown)
			return thrown
		end, work)
	end
	at(anna, function()
		sign:CaptureFocus()
	end)
	at(bob, function()
		sign:CaptureFocus()
		sign:ReleaseFocus()
		same(sign:IsFocused(), false)
	end)
	at(anna, function()
		same(sign:IsFocused(), true)
	end)
end

tests["the top bar leaves room beside Roblox's buttons"] = function()
	local w = help.world(true)
	local gui = w.env.game:GetService("GuiService")
	local inset = gui.TopbarInset
	list({ inset.Min.X, inset.Min.Y, inset.Max.X, inset.Max.Y }, "164 0 1280 58")
	local top, bottom = gui:GetGuiInset()
	list({ top, bottom }, "0, 58 0, 0")
	local areas = {}
	for _, item in w.env.Enum.ScreenInsets:GetEnumItems() do
		table.insert(areas, `{item.Name}:{gui:GetInsetArea(item)}`)
	end
	same(
		table.concat(areas, " "),
		"None:0, -58, 1280, 662 DeviceSafeInsets:0, -58, 1280, 662 CoreUISafeInsets:0, 0, 1280, 662 TopbarSafeInsets:164, -58, 1280, 0"
	)
	raises(function()
		gui:GetInsetArea("None")
	end, "Unable to cast string to ScreenInsets in GetInsetArea")
end

-- As Roblox Studio 0.751 showed: for 18 seconds and more, until something else was set.
tests["a destroyed object stays selected"] = function()
	local w = help.world(true)
	local gui = w.env.game:GetService("GuiService")
	local one = w.env.Instance.new("TextButton", w.env.Instance.new("ScreenGui", w.env.game:GetService("CoreGui")))
	gui.SelectedObject = one
	one:Destroy()
	same(gui.SelectedObject, one)
	gui.SelectedObject = nil
	same(gui.SelectedObject, nil)
end

return tests
