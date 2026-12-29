-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local jsx_runtime = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "ui", "jsx-runtime")
-- Elements of `bloodmoon/ui`: each becomes the lines that make the instance. `fire` is of the Roblox that `run.mjs` runs this in.
local function one()
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	return _frame
end
local as = function(made)
	return made
end
-- What Studio gives a new one, not what `Instance.new` does.
local _textlabel = Instance.new("TextLabel")
_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
_textlabel.BorderSizePixel = 0
_textlabel.Font = Enum.Font.SourceSans
_textlabel.Text = ""
_textlabel.TextColor3 = Color3.new(0, 0, 0)
local plain = as(_textlabel)
assert(plain.ClassName == "TextLabel" and plain.Parent == nil)
assert(plain.Text == "" and plain.Font == Enum.Font.SourceSans and plain.BorderSizePixel == 0)
assert(plain.TextColor3 == Color3.new(0, 0, 0) and plain.BackgroundColor3 == Color3.new(1, 1, 1))
local _screengui = Instance.new("ScreenGui")
_screengui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
_screengui.DisplayOrder = 3
_screengui.ResetOnSpawn = true
local screen = as(_screengui)
assert(screen.ZIndexBehavior == Enum.ZIndexBehavior.Sibling and screen.ResetOnSpawn and screen.DisplayOrder == 3)
local _uilistlayout = Instance.new("UIListLayout")
_uilistlayout.SortOrder = Enum.SortOrder.LayoutOrder
_uilistlayout.Padding = UDim.new(0, 4)
local list = as(_uilistlayout)
assert(list.SortOrder == Enum.SortOrder.LayoutOrder and list.Padding.Offset == 4)
-- What the element says itself is written once.
local _textlabel_1 = Instance.new("TextLabel")
_textlabel_1.BackgroundColor3 = Color3.new(1, 1, 1)
_textlabel_1.TextColor3 = Color3.new(0, 0, 0)
_textlabel_1.Text = "Swords & bows"
_textlabel_1.BorderSizePixel = 2
_textlabel_1.FontFace = Font.fromEnum(Enum.Font.Gotham)
local title = as(_textlabel_1)
assert(title.Text == "Swords & bows" and title.BorderSizePixel == 2)
-- Children, in braces and in fragments too.
local _frame = Instance.new("Frame")
_frame.BackgroundColor3 = Color3.new(1, 1, 1)
_frame.BorderSizePixel = 0
_frame.Name = "card"
_frame.Size = UDim2.fromOffset(200, 80)
do
	local _uicorner = Instance.new("UICorner")
	_uicorner.CornerRadius = UDim.new(0, 8)
	_uicorner.Parent = _frame
end
do
	local _textlabel_2 = Instance.new("TextLabel")
	_textlabel_2.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel_2.BorderSizePixel = 0
	_textlabel_2.Font = Enum.Font.SourceSans
	_textlabel_2.TextColor3 = Color3.new(0, 0, 0)
	_textlabel_2.Name = "name"
	_textlabel_2.Text = "Cat"
	_textlabel_2.Parent = _frame
end
do
	local _textlabel_2 = Instance.new("TextLabel")
	_textlabel_2.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel_2.BorderSizePixel = 0
	_textlabel_2.Font = Enum.Font.SourceSans
	_textlabel_2.TextColor3 = Color3.new(0, 0, 0)
	_textlabel_2.Name = "price"
	_textlabel_2.Text = "40"
	do
		local _uipadding = Instance.new("UIPadding")
		_uipadding.PaddingLeft = UDim.new(0, 2)
		_uipadding.Parent = _textlabel_2
	end
	_textlabel_2.Parent = _frame
end
do
	local _textbutton = Instance.new("TextButton")
	_textbutton.BackgroundColor3 = Color3.new(1, 1, 1)
	_textbutton.BorderSizePixel = 0
	_textbutton.Font = Enum.Font.SourceSans
	_textbutton.Text = ""
	_textbutton.TextColor3 = Color3.new(0, 0, 0)
	_textbutton.Name = "buy"
	_textbutton.Parent = _frame
end
local card = as(_frame)
assert(card.Parent == nil)
local _exp = card:GetChildren()
local _arg0 = function(c)
	return c.Name
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
assert(table.concat(_newValue, " ") == "UICorner name price buy")
assert(card:FindFirstChild("price"):FindFirstChildOfClass("UIPadding").PaddingLeft.Offset == 2)
-- Everything runs in the order it is written.
local seen = {}
local function say(name, value)
	table.insert(seen, name)
	return value
end
local _exp_1 = say("before", 1)
local _frame_1 = Instance.new("Frame")
_frame_1.BackgroundColor3 = Color3.new(1, 1, 1)
_frame_1.BorderSizePixel = 0
local _name
jsx_runtime.follow(function()
	local _value = say("name", "a")
	if _value ~= _name then
		_frame_1.Name = _value
		_name = _value
	end
end)
local _visible
jsx_runtime.follow(function()
	local _value = say("visible", false)
	if _value ~= _visible then
		_frame_1.Visible = _value
		_visible = _value
	end
end)
do
	local _textlabel_2 = Instance.new("TextLabel")
	_textlabel_2.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel_2.BorderSizePixel = 0
	_textlabel_2.Font = Enum.Font.SourceSans
	_textlabel_2.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _value = say("first", "b")
		if _value ~= _text then
			_textlabel_2.Text = _value
			_text = _value
		end
	end)
	_textlabel_2.Parent = _frame_1
end
do
	local _textlabel_2 = Instance.new("TextLabel")
	_textlabel_2.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel_2.BorderSizePixel = 0
	_textlabel_2.Font = Enum.Font.SourceSans
	_textlabel_2.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _value = say("second", "c")
		if _value ~= _text then
			_textlabel_2.Text = _value
			_text = _value
		end
	end)
	_textlabel_2.Parent = _frame_1
end
local pair = { _exp_1, _frame_1, say("after", 2) }
assert(table.concat(seen, " ") == "before name visible first second after" and pair[1] == 1 and pair[3] == 2)
assert(as(pair[2]).Name == "a" and not as(pair[2]).Visible)
-- `undefined` counts as not given.
local function label(text, order, touched)
	local _textbutton = Instance.new("TextButton")
	_textbutton.BackgroundColor3 = Color3.new(1, 1, 1)
	_textbutton.BorderSizePixel = 0
	_textbutton.Font = Enum.Font.SourceSans
	_textbutton.Text = ""
	_textbutton.TextColor3 = Color3.new(0, 0, 0)
	if text ~= nil then
		_textbutton.Text = text
	end
	if order ~= nil then
		_textbutton.LayoutOrder = order
	end
	local _Activated = touched
	if _Activated ~= nil then
		_textbutton.Activated:Connect(_Activated)
	end
	return as(_textbutton)
end
assert(label().Text == "" and label().LayoutOrder == 0)
assert(label("x", 5).Text == "x" and label("x", 5).LayoutOrder == 5)
-- Events, with what listened when the element was made.
local count = 0
local step = function()
	count += 1
end
local _textbutton = Instance.new("TextButton")
_textbutton.BackgroundColor3 = Color3.new(1, 1, 1)
_textbutton.BorderSizePixel = 0
_textbutton.Font = Enum.Font.SourceSans
_textbutton.TextColor3 = Color3.new(0, 0, 0)
local _Activated = step
local _text
jsx_runtime.follow(function()
	local _value = say("text", "Buy")
	if _value ~= _text then
		_textbutton.Text = _value
		_text = _value
	end
end)
_textbutton.Activated:Connect(_Activated)
_textbutton.MouseEnter:Connect(function(x, y)
	count += x * y
	return count
end)
local button = as(_textbutton)
step = function()
	count = -100
end
fire(button, "Activated")
fire(button, "MouseEnter", 2, 5)
assert(count == 11)
local touched = 0
local other = label("y", nil, function()
	local _original = touched
	touched += 1
	return _original
end)
fire(other, "Activated")
fire(label("z"), "Activated")
assert(touched == 1)
-- Nobody hears of how the element itself was made.
local heard = {}
local _frame_2 = Instance.new("Frame")
_frame_2.BackgroundColor3 = Color3.new(1, 1, 1)
_frame_2.BorderSizePixel = 0
do
	local _frame_3 = Instance.new("Frame")
	_frame_3.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame_3.BorderSizePixel = 0
	_frame_3.Parent = _frame_2
end
_frame_2.ChildAdded:Connect(function(child)
	table.insert(heard, child)
	return #heard
end)
local box = as(_frame_2)
assert(#heard == 0)
as(one()).Parent = box
assert(#heard == 1)
-- Any class that a script can make.
local _folder = Instance.new("Folder")
_folder.Name = "things"
do
	local _numbervalue = Instance.new("NumberValue")
	_numbervalue.Name = "coins"
	_numbervalue.Value = 12
	_numbervalue.Parent = _folder
end
local model = as(_folder)
assert((model:FindFirstChild("coins")).Value == 12)
return nil
