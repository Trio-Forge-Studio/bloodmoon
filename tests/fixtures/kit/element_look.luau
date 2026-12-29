-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local jsx_runtime = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "ui", "jsx-runtime")
-- The strings that stand for values of Roblox in elements of `bloodmoon/ui`, and its six words for how something looks.
local function one()
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	return _frame
end
local as = function(made)
	return made
end
local part = function(of, name)
	return of:FindFirstChildOfClass(name)
end
local _frame = Instance.new("Frame")
_frame.BorderSizePixel = 0
_frame.Size = UDim2.new(1, 0, 0, 40)
_frame.Position = UDim2.new(1, -20, 0, 0)
_frame.AnchorPoint = Vector2.new(1, 0.5)
_frame.BackgroundColor3 = Color3.fromRGB(242, 169, 0)
_frame.AutomaticSize = Enum.AutomaticSize.Y
local card = as(_frame)
assert(card.Size == UDim2.new(1, 0, 0, 40) and card.Position == UDim2.new(1, -20, 0, 0))
assert(card.AnchorPoint == Vector2.new(1, 0.5) and card.AutomaticSize == Enum.AutomaticSize.Y)
assert(card.BackgroundColor3 == Color3.fromRGB(242, 169, 0))
local _frame_1 = Instance.new("Frame")
_frame_1.BorderSizePixel = 0
_frame_1.Size = UDim2.fromScale(0.333, 0.05)
_frame_1.Position = UDim2.fromOffset(-8, 12)
_frame_1.BackgroundColor3 = Color3.fromRGB(255, 170, 0)
local small = as(_frame_1)
assert(small.Size == UDim2.new(0.333, 0, 0.05, 0) and small.Position == UDim2.new(0, -8, 0, 12))
assert(small.BackgroundColor3 == Color3.fromRGB(255, 170, 0))
local _textlabel = Instance.new("TextLabel")
_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
_textlabel.BorderSizePixel = 0
_textlabel.TextColor3 = Color3.new(0, 0, 0)
_textlabel.Font = Enum.Font.GothamBold
_textlabel.TextXAlignment = Enum.TextXAlignment.Left
_textlabel.Text = "100% 40"
local title = as(_textlabel)
assert(title.Font == Enum.Font.GothamBold and title.TextXAlignment == Enum.TextXAlignment.Left and title.Text == "100% 40")
-- Numbers of the program, in the order they stand.
local seen = {}
local function say(n)
	table.insert(seen, n)
	return n
end
local _frame_2 = Instance.new("Frame")
_frame_2.BackgroundColor3 = Color3.new(1, 1, 1)
_frame_2.BorderSizePixel = 0
local _size
jsx_runtime.follow(function()
	local _value = UDim2.new(say(50) / 100, 0, 0, say(8))
	if _value ~= _size then
		_frame_2.Size = _value
		_size = _value
	end
end)
local _position
jsx_runtime.follow(function()
	local _value = UDim2.new(1, -say(3), -(say(4) / 100), 0)
	if _value ~= _position then
		_frame_2.Position = _value
		_position = _value
	end
end)
local _layoutorder
jsx_runtime.follow(function()
	local _value = say(5)
	if _value ~= _layoutorder then
		_frame_2.LayoutOrder = _value
		_layoutorder = _value
	end
end)
local bar = as(_frame_2)
assert(bar.Size == UDim2.new(0.5, 0, 0, 8) and bar.Position == UDim2.new(1, -3, -0.04, 0))
assert(table.concat(seen, " ") == "50 8 3 4 5")
-- One of several, and a value of Roblox where that is easier.
local WIDE = "100% 40"
local function box(wide, size, color, align)
	local _textlabel_1 = Instance.new("TextLabel")
	_textlabel_1.BorderSizePixel = 0
	_textlabel_1.Font = Enum.Font.SourceSans
	_textlabel_1.Text = ""
	_textlabel_1.TextColor3 = Color3.new(0, 0, 0)
	_textlabel_1.Size = size or (if wide then UDim2.new(1, 0, 0, 40) else UDim2.new(0.5, 0, 0, 40))
	local _TextColor3 = color and Color3.fromHex(color)
	if _TextColor3 ~= nil then
		_textlabel_1.TextColor3 = _TextColor3
	end
	_textlabel_1.TextXAlignment = align and Enum.TextXAlignment[align] or Enum.TextXAlignment.Center
	_textlabel_1.BackgroundColor3 = if wide then Color3.new() else Color3.fromRGB(255, 255, 255)
	return _textlabel_1
end
local wide = as(box(true))
assert(wide.Size == UDim2.new(1, 0, 0, 40) and wide.TextColor3 == Color3.new(0, 0, 0) and wide.TextXAlignment == Enum.TextXAlignment.Center)
local narrow = as(box(false, nil, "#ff0000", "Right"))
assert(narrow.Size == UDim2.new(0.5, 0, 0, 40) and narrow.TextColor3 == Color3.fromRGB(255, 0, 0))
assert(narrow.TextXAlignment == Enum.TextXAlignment.Right and narrow.BackgroundColor3 == Color3.new(1, 1, 1))
assert(as(box(true, UDim2.fromScale(1, 1))).Size == UDim2.fromScale(1, 1))
local HALF = ".5%"
local sizes = {
	big = "10 20",
}
local function mixed(ink, given, weight, hex, plain)
	if weight == nil then
		weight = "Black"
	end
	if hex == nil then
		hex = "ff0000"
	end
	local _textlabel_1 = Instance.new("TextLabel")
	_textlabel_1.BorderSizePixel = 0
	_textlabel_1.Text = ""
	_textlabel_1.TextColor3 = if type(ink) == "string" then Color3.fromHex(ink) else ink
	_textlabel_1.BackgroundColor3 = plain or Color3.fromHex(`#{hex}`)
	_textlabel_1.Font = Enum.Font[`Gotham{weight}`]
	local _Size = given and UDim2.fromOffset(10, 20)
	if _Size ~= nil then
		_textlabel_1.Size = _Size
	end
	_textlabel_1.AnchorPoint = Vector2.new(0.5, 0.25)
	_textlabel_1.Position = UDim2.fromOffset(1, 2)
	do
		local _uicorner = Instance.new("UICorner")
		_uicorner.CornerRadius = UDim.new(0.005, 0)
		_uicorner.Parent = _textlabel_1
	end
	return _textlabel_1
end
local written = as(mixed("#00f"))
assert(written.TextColor3 == Color3.new(0, 0, 1) and written.BackgroundColor3 == Color3.new(1, 0, 0) and written.Font == Enum.Font.GothamBlack)
assert(written.Size == UDim2.new() and written.AnchorPoint == Vector2.new(0.5, 0.25) and written.Position == UDim2.fromOffset(1, 2))
assert(part(written, "UICorner").CornerRadius == UDim.new(0.005, 0))
local values = as(mixed(Color3.new(0, 1, 0), Instance.new("Folder"), "Bold", "fff", Color3.new()))
assert(values.TextColor3 == Color3.new(0, 1, 0) and values.BackgroundColor3 == Color3.new() and values.Font == Enum.Font.GothamBold)
assert(values.Size == UDim2.fromOffset(10, 20))
-- The six words.
local gold = Color3.fromRGB(242, 169, 0)
local _frame_3 = Instance.new("Frame")
_frame_3.BackgroundColor3 = Color3.new(1, 1, 1)
_frame_3.BorderSizePixel = 0
do
	local _uilistlayout = Instance.new("UIListLayout")
	_uilistlayout.SortOrder = Enum.SortOrder.LayoutOrder
	_uilistlayout.FillDirection = Enum.FillDirection.Vertical
	_uilistlayout.Padding = UDim.new(0, 12)
	_uilistlayout.Parent = _frame_3
end
do
	local _padding = UDim.new(0, 20)
	local _uipadding = Instance.new("UIPadding")
	_uipadding.PaddingTop = _padding
	_uipadding.PaddingRight = _padding
	_uipadding.PaddingBottom = _padding
	_uipadding.PaddingLeft = _padding
	_uipadding.Parent = _frame_3
end
do
	local _uicorner = Instance.new("UICorner")
	_uicorner.CornerRadius = UDim.new(0, 16)
	_uicorner.Parent = _frame_3
end
do
	local _uistroke = Instance.new("UIStroke")
	_uistroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	_uistroke.Color = gold
	_uistroke.Parent = _frame_3
end
do
	local _frame_4 = Instance.new("Frame")
	_frame_4.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame_4.BorderSizePixel = 0
	_frame_4.Name = "row"
	jsx_runtime.part(function()
		do
			local _uilistlayout = Instance.new("UIListLayout")
			_uilistlayout.SortOrder = Enum.SortOrder.LayoutOrder
			_uilistlayout.FillDirection = Enum.FillDirection.Horizontal
			_uilistlayout.Padding = UDim.new(0, say(8))
			_uilistlayout.Parent = _frame_4
			return _uilistlayout
		end
	end)
	do
		local _padding = UDim.new(0, 4)
		local _padding_1 = UDim.new(0.1, 0)
		local _uipadding = Instance.new("UIPadding")
		_uipadding.PaddingTop = _padding
		_uipadding.PaddingRight = _padding_1
		_uipadding.PaddingBottom = _padding
		_uipadding.PaddingLeft = _padding_1
		_uipadding.Parent = _frame_4
	end
	do
		local _uicorner = Instance.new("UICorner")
		_uicorner.CornerRadius = UDim.new(0.5, 0)
		_uicorner.Parent = _frame_4
	end
	do
		local _uistroke = Instance.new("UIStroke")
		_uistroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
		_uistroke.Color = Color3.fromRGB(0, 0, 0)
		_uistroke.Parent = _frame_4
	end
	_frame_4.Parent = _frame_3
end
do
	local _frame_4 = Instance.new("Frame")
	_frame_4.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame_4.BorderSizePixel = 0
	_frame_4.Name = "grid"
	do
		local _uigridlayout = Instance.new("UIGridLayout")
		_uigridlayout.SortOrder = Enum.SortOrder.LayoutOrder
		_uigridlayout.CellSize = UDim2.new(0, 80, 0.5, 0)
		_uigridlayout.CellPadding = UDim2.fromOffset(0, 0)
		_uigridlayout.Parent = _frame_4
	end
	do
		local _uipadding = Instance.new("UIPadding")
		_uipadding.PaddingTop = UDim.new(0, 1)
		_uipadding.PaddingRight = UDim.new(0, 2)
		_uipadding.PaddingBottom = UDim.new(0, 3)
		_uipadding.PaddingLeft = UDim.new(0, 4)
		_uipadding.Parent = _frame_4
	end
	do
		local _uistroke = Instance.new("UIStroke")
		_uistroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
		_uistroke.Color = Color3.fromRGB(242, 169, 0)
		_uistroke.Thickness = 2
		_uistroke.Transparency = 0.5
		_uistroke.Parent = _frame_4
	end
	_frame_4.Parent = _frame_3
end
do
	local _screengui = Instance.new("ScreenGui")
	_screengui.ResetOnSpawn = false
	_screengui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
	_screengui.Name = "gaps"
	do
		local _cell = UDim2.fromOffset(80, 90)
		local _uigridlayout = Instance.new("UIGridLayout")
		_uigridlayout.SortOrder = Enum.SortOrder.LayoutOrder
		_uigridlayout.CellSize = _cell
		_uigridlayout.CellPadding = UDim2.fromOffset(6, 6)
		_uigridlayout.Parent = _screengui
	end
	_screengui.Parent = _frame_3
end
local shop = as(_frame_3)
local column = part(shop, "UIListLayout")
assert(column.FillDirection == Enum.FillDirection.Vertical and column.Padding == UDim.new(0, 12) and column.SortOrder == Enum.SortOrder.LayoutOrder)
local around = part(shop, "UIPadding")
assert(around.PaddingTop == UDim.new(0, 20) and around.PaddingLeft == UDim.new(0, 20) and around.PaddingBottom == UDim.new(0, 20))
assert(part(shop, "UICorner").CornerRadius == UDim.new(0, 16) and part(shop, "UIStroke").Color == gold)
assert(part(shop, "UIStroke").ApplyStrokeMode == Enum.ApplyStrokeMode.Border)
local row = shop:FindFirstChild("row")
assert(part(row, "UIListLayout").FillDirection == Enum.FillDirection.Horizontal and part(row, "UIListLayout").Padding == UDim.new(0, 8))
assert(part(row, "UIPadding").PaddingTop == UDim.new(0, 4) and part(row, "UIPadding").PaddingRight == UDim.new(0.1, 0))
assert(part(row, "UICorner").CornerRadius == UDim.new(0.5, 0) and part(row, "UIStroke").Color == Color3.new())
local grid = shop:FindFirstChild("grid")
assert(part(grid, "UIGridLayout").CellSize == UDim2.new(0, 80, 0.5, 0) and part(grid, "UIGridLayout").CellPadding == UDim2.new())
local sides = part(grid, "UIPadding")
assert(sides.PaddingTop.Offset == 1 and sides.PaddingRight.Offset == 2 and sides.PaddingBottom.Offset == 3 and sides.PaddingLeft.Offset == 4)
assert(part(grid, "UIStroke").Thickness == 2 and part(grid, "UIStroke").Transparency == 0.5 and part(grid, "UIStroke").Color == gold)
assert(part(shop:FindFirstChild("gaps"), "UIGridLayout").CellPadding == UDim2.fromOffset(6, 6))
-- Only where there is something.
local soft = function(corner, line)
	local _frame_4 = Instance.new("Frame")
	_frame_4.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame_4.BorderSizePixel = 0
	if corner ~= nil then
		local _uicorner = Instance.new("UICorner")
		_uicorner.CornerRadius = corner
		_uicorner.Parent = _frame_4
	end
	if line ~= nil then
		local _uistroke = Instance.new("UIStroke")
		_uistroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
		_uistroke.Color = line
		_uistroke.Parent = _frame_4
	end
	return as(_frame_4)
end
assert(#soft():GetChildren() == 0 and #soft(UDim.new(0, 4)):GetChildren() == 1)
assert(part(soft(nil, gold), "UIStroke").Color == gold)
local spaced = function(on, wide)
	local _frame_4 = Instance.new("Frame")
	_frame_4.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame_4.BorderSizePixel = 0
	if on then
		do
			local _padding = UDim.new(0, 8)
			local _uipadding = Instance.new("UIPadding")
			_uipadding.PaddingTop = _padding
			_uipadding.PaddingRight = _padding
			_uipadding.PaddingBottom = _padding
			_uipadding.PaddingLeft = _padding
			_uipadding.Parent = _frame_4
		end
	else
		do
			local _padding = UDim.new(0, 4)
			local _padding_1 = UDim.new(0, 2)
			local _uipadding = Instance.new("UIPadding")
			_uipadding.PaddingTop = _padding
			_uipadding.PaddingRight = _padding_1
			_uipadding.PaddingBottom = _padding
			_uipadding.PaddingLeft = _padding_1
			_uipadding.Parent = _frame_4
		end
	end
	jsx_runtime.part(function()
		if wide then
			do
				local _cell = UDim2.fromOffset(80, 80)
				local _gap = say(6)
				local _uigridlayout = Instance.new("UIGridLayout")
				_uigridlayout.SortOrder = Enum.SortOrder.LayoutOrder
				_uigridlayout.CellSize = _cell
				_uigridlayout.CellPadding = UDim2.fromOffset(_gap, _gap)
				_uigridlayout.Parent = _frame_4
				return _uigridlayout
			end
		end
	end)
	return as(_frame_4)
end
table.clear(seen)
local near = spaced(true)
assert(#near:GetChildren() == 1 and part(near, "UIPadding").PaddingLeft == UDim.new(0, 8))
local far = spaced(false, Instance.new("Folder"))
assert(part(far, "UIPadding").PaddingLeft == UDim.new(0, 2) and part(far, "UIGridLayout").CellPadding == UDim2.fromOffset(6, 6) and #seen == 1)
local _frame_4 = Instance.new("Frame")
_frame_4.BackgroundColor3 = Color3.new(1, 1, 1)
_frame_4.BorderSizePixel = 0
do
	local _uilistlayout = Instance.new("UIListLayout")
	_uilistlayout.SortOrder = Enum.SortOrder.LayoutOrder
	_uilistlayout.FillDirection = Enum.FillDirection.Horizontal
	_uilistlayout.Padding = UDim.new(0, 8)
	_uilistlayout.Parent = _frame_4
end
local none = as(_frame_4)
assert(#none:GetChildren() == 1)
local color = gold
local _frame_5 = Instance.new("Frame")
_frame_5.BackgroundColor3 = Color3.new(1, 1, 1)
_frame_5.BorderSizePixel = 0
do
	local _uistroke = Instance.new("UIStroke")
	_uistroke.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	_uistroke.Color = color
	_uistroke.Thickness = 3
	_uistroke.Parent = _frame_5
end
local line = as(_frame_5)
assert(part(line, "UIStroke").Color == gold and part(line, "UIStroke").Thickness == 3 and part(line, "UIStroke").Transparency == 0)
return nil
