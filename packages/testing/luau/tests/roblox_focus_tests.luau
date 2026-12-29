-- The TextBox with the focus, and what GuiService says of the top bar and of the selected object.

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
	list(seen, "A.FocusLost(false,nil) released:A B.Focused focused:B")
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

tests["the cursor counts bytes, while the box has the focus"] = function()
	local w = help.world(true)
	local a = box(w, "A", {})
	a.ClearTextOnFocus, a.Text = false, "héllo"
	local moved = 0
	a:GetPropertyChangedSignal("CursorPosition"):Connect(function()
		moved += 1
	end)
	a.CursorPosition = 3
	a.SelectionStart = 1
	same(a.CursorPosition, -1)
	same(a.SelectionStart, -1)
	same(moved, 0)
	a:CaptureFocus()
	same(a.CursorPosition, 7)
	same(a.SelectionStart, -1)
	for _, pair in { { 3, 3 }, { 100, 7 }, { 0, 1 }, { -1, -1 }, { -5, -1 } } do
		a.CursorPosition = pair[1]
		same(a.CursorPosition, pair[2])
	end
	a.CursorPosition = 5
	a.SelectionStart = 2
	same(a.SelectionStart, 2)
	moved = 0
	a:ReleaseFocus()
	same(a.CursorPosition, -1)
	same(a.SelectionStart, -1)
	same(moved, 1)
end

tests["a shorter text takes the cursor and the selection along"] = function()
	local w = help.world(true)
	local a = box(w, "A", {})
	a.ClearTextOnFocus, a.Text = false, "something"
	a:CaptureFocus()
	a.SelectionStart = 6
	a.Text = "hi"
	same(a.CursorPosition, 3)
	same(a.SelectionStart, 3)
	a.Text = "a longer one"
	same(a.CursorPosition, 3)
	local texts = 0
	a:GetPropertyChangedSignal("Text"):Connect(function()
		texts += 1
	end)
	a.Text = "a longer one"
	same(texts, 0)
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
	a:CaptureFocus()
	same(a:IsFocused(), false)
	list(seen, "A.FocusLost(false,nil)")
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

tests["the top bar leaves room beside Roblox's buttons"] = function()
	local w = help.world(true)
	local gui = w.env.game:GetService("GuiService")
	local inset = gui.TopbarInset
	list({ inset.Min.X, inset.Min.Y, inset.Max.X, inset.Max.Y }, "164 0 1280 58")
	local top, bottom = gui:GetGuiInset()
	list({ top, bottom }, "0, 58 0, 0")
	gui:GetPropertyChangedSignal("TopbarInset")
end

tests["what is selected is nil once it is gone"] = function()
	local w = help.world(true)
	local gui = w.env.game:GetService("GuiService")
	local screen = w.env.Instance.new("ScreenGui", w.env.game:GetService("CoreGui"))
	local changes = 0
	gui:GetPropertyChangedSignal("SelectedObject"):Connect(function()
		changes += 1
	end)
	local function chosen(): any
		local one = w.env.Instance.new("TextButton", screen)
		gui.SelectedObject = one
		return one
	end
	chosen():Destroy()
	same(gui.SelectedObject, nil)
	chosen().Parent = nil
	same(gui.SelectedObject, nil)
	local folder = w.env.Instance.new("Frame", screen)
	chosen().Parent = folder
	folder:Destroy()
	same(gui.SelectedObject, nil)
	same(changes, 6)
	local stays = chosen()
	stays.Parent = w.env.Instance.new("Frame", screen)
	stays.Visible, stays.Selectable = false, false
	same(gui.SelectedObject, stays)
	-- One that was never in the game.
	local apart = w.env.Instance.new("TextButton")
	gui.SelectedObject = apart
	apart:Destroy()
	same(gui.SelectedObject, nil)
end

return tests
