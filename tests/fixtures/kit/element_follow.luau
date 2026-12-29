-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local jsx_runtime = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "ui", "jsx-runtime")
-- What an element follows: a value that may have read something alive is worked out again when that has changed.
-- `packages/library/run.mjs` gives these: a state object, a piece of a screen with a function that ends it, and the errors that were reported.
local function one()
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	return _frame
end
local as = function(made)
	return made
end
local save = living({
	coins = 5,
	wide = false,
})
-- Without what TypeScript would know afterwards: it does not see that a change of `save` changes the screen.
local function same(is, wanted)
	if is ~= wanted then
		error(`{is} is not {wanted}`, 2)
	end
end
local runs = 0
local function count(n)
	runs += 1
	return n
end
local label = nil
local box = nil
local stop = piece(function()
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _start = _textlabel.Name
	local _name
	jsx_runtime.follow(function()
		local _value = save.name
		if _value == nil then
			_value = _start
		end
		if _value ~= _name then
			_textlabel.Name = _value
			_name = _value
		end
	end)
	local _text
	jsx_runtime.follow(function()
		local _value = `{save.coins} coins`
		if _value ~= _text then
			_textlabel.Text = _value
			_text = _value
		end
	end)
	local _textsize
	jsx_runtime.follow(function()
		local _value = count(12)
		if _value ~= _textsize then
			_textlabel.TextSize = _value
			_textsize = _value
		end
	end)
	local _layoutorder
	jsx_runtime.follow(function()
		local _value = count(save.coins)
		if _value ~= _layoutorder then
			_textlabel.LayoutOrder = _value
			_layoutorder = _value
		end
	end)
	local _visible
	jsx_runtime.follow(function()
		local _value = not save.wide
		if _value ~= _visible then
			_textlabel.Visible = _value
			_visible = _value
		end
	end)
	label = as(_textlabel)
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	local _size
	jsx_runtime.follow(function()
		local _value = if save.wide then UDim2.new(1, 0, 0, 40) else UDim2.new(0.5, 0, 0, 40)
		if _value ~= _size then
			_frame.Size = _value
			_size = _value
		end
	end)
	local _position
	jsx_runtime.follow(function()
		local _value = UDim2.fromOffset(0, save.coins)
		if _value ~= _position then
			_frame.Position = _value
			_position = _value
		end
	end)
	local _start_1 = _frame.BackgroundColor3
	local _backgroundcolor3
	jsx_runtime.follow(function()
		local _value = save.color
		if _value == nil then
			_value = _start_1
		end
		if _value ~= _backgroundcolor3 then
			_frame.BackgroundColor3 = _value
			_backgroundcolor3 = _value
		end
	end)
	jsx_runtime.part(function()
		local _corner = save.corner
		if _corner ~= nil then
			local _uicorner = Instance.new("UICorner")
			_uicorner.CornerRadius = _corner
			_uicorner.Parent = _frame
			return _uicorner
		end
	end)
	jsx_runtime.part(function()
		do
			local _padding = UDim.new(0, save.coins)
			local _padding_1 = UDim.new(0, 2)
			local _uipadding = Instance.new("UIPadding")
			_uipadding.PaddingTop = _padding
			_uipadding.PaddingRight = _padding_1
			_uipadding.PaddingBottom = _padding
			_uipadding.PaddingLeft = _padding_1
			_uipadding.Parent = _frame
			return _uipadding
		end
	end)
	do
		local _uiscale = Instance.new("UIScale")
		local _scale
		jsx_runtime.follow(function()
			local _value = save.coins / 5
			if _value ~= _scale then
				_uiscale.Scale = _value
				_scale = _value
			end
		end)
		_uiscale.Parent = _frame
	end
	box = as(_frame)
end)
local scale = box:FindFirstChildOfClass("UIScale")
same(label.Text, "5 coins")
same(label.Name, "TextLabel")
same(label.LayoutOrder, 5)
same(label.Visible, true)
same(runs, 2)
same(box.Size, UDim2.fromScale(0.5, 0) + UDim2.fromOffset(0, 40))
same(box.Position, UDim2.fromOffset(0, 5))
same(scale.Scale, 1)
same(box.BackgroundColor3, Color3.new(1, 1, 1))
same(box:FindFirstChildOfClass("UICorner"), nil)
save.coins = 10
same(label.Text, "10 coins")
same(label.LayoutOrder, 10)
same(box.Position, UDim2.fromOffset(0, 10))
same(scale.Scale, 2)
-- What read nothing alive ran once.
same(runs, 3)
local _exp = box:GetChildren()
local _arg0 = function(c)
	return c:IsA("UIPadding")
end
-- ▼ ReadonlyArray.filter ▼
local _newValue = {}
local _length = 0
for _k, _v in _exp do
	if _arg0(_v, _k - 1, _exp) == true then
		_length += 1
		_newValue[_length] = _v
	end
end
-- ▲ ReadonlyArray.filter ▲
local paddings = _newValue
same(#paddings, 1)
same((paddings[1]).PaddingTop, UDim.new(0, 10))
same((paddings[1]).PaddingLeft, UDim.new(0, 2))
-- What becomes `undefined` is as it was before.
save.name = "coins"
save.color = Color3.new()
save.corner = UDim.new(0, 4)
save.wide = true
same(label.Name, "coins")
same(box.BackgroundColor3, Color3.new())
same(box:FindFirstChildOfClass("UICorner").CornerRadius, UDim.new(0, 4))
same(label.Visible, false)
same(box.Size, UDim2.new(1, 0, 0, 40))
save.name = nil
save.color = nil
save.corner = nil
same(label.Name, "TextLabel")
same(box.BackgroundColor3, Color3.new(1, 1, 1))
same(box:FindFirstChildOfClass("UICorner"), nil)
-- A property that was given its value already is not written again.
label.Text = "by hand"
save.coins = 10
same(label.Text, "by hand")
-- One that fails keeps its last value, and hurts nobody else.
local pet = living({
	name = "cat",
	level = 1,
})
local card = nil
piece(function()
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _value = if pet.level > 1 then error("no such level") else pet.name
		if _value ~= _text then
			_textlabel.Text = _value
			_text = _value
		end
	end)
	local _layoutorder
	jsx_runtime.follow(function()
		local _value = pet.level
		if _value ~= _layoutorder then
			_textlabel.LayoutOrder = _value
			_layoutorder = _value
		end
	end)
	card = as(_textlabel)
end)
same(reported(), 0)
pet.level = 2
same(reported(), 1)
same(card.Text, "cat")
same(card.LayoutOrder, 2)
pet.level = 1
pet.name = "dog"
same(reported(), 1)
same(card.Text, "dog")
-- Each turn of a loop has its own variables, also for what runs again later.
local turns = {}
local words = { "x", "y", "z" }
piece(function()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < #words) then
				break
			end
			local _textlabel = Instance.new("TextLabel")
			_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
			_textlabel.BorderSizePixel = 0
			_textlabel.Font = Enum.Font.SourceSans
			_textlabel.TextColor3 = Color3.new(0, 0, 0)
			local _text
			jsx_runtime.follow(function()
				local _value = `{i}:{words[i + 1]} {pet.level}`
				if _value ~= _text then
					_textlabel.Text = _value
					_text = _value
				end
			end)
			table.insert(turns, as(_textlabel))
			_i = i
		end
	end
	do
		local _i = 0
		local _j = 5
		local _shouldIncrement = false
		while true do
			local i = _i
			local j = _j
			if _shouldIncrement then
				local _original = i
				i += 1
				local _original_1 = j
				j -= 1
			else
				_shouldIncrement = true
			end
			if not (i < 2) then
				break
			end
			local _textlabel = Instance.new("TextLabel")
			_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
			_textlabel.BorderSizePixel = 0
			_textlabel.Font = Enum.Font.SourceSans
			_textlabel.TextColor3 = Color3.new(0, 0, 0)
			local _text
			jsx_runtime.follow(function()
				local _value = `{i}{j} {pet.level}`
				if _value ~= _text then
					_textlabel.Text = _value
					_text = _value
				end
			end)
			table.insert(turns, as(_textlabel))
			_i = i
			_j = j
		end
	end
end)
pet.level = 3
local _arg0_1 = function(t)
	return t.Text
end
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#turns)
for _k, _v in turns do
	_newValue_1[_k] = _arg0_1(_v, _k - 1, turns)
end
-- ▲ ReadonlyArray.map ▲
same(table.concat(_newValue_1, ", "), "0:x 3, 1:y 3, 2:z 3, 05 3, 14 3")
-- A change writes what an attribute writes, before the next value is read.
piece(function()
	local n = 0
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.Text = ""
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _layoutorder
	jsx_runtime.follow(function()
		local _exp_1 = pet.level
		local _original = n
		n += 1
		local _value = _exp_1 + _original
		if _value ~= _layoutorder then
			_textlabel.LayoutOrder = _value
			_layoutorder = _value
		end
	end)
	local seen = _textlabel
	local _exp_1 = n
	pet.level = 4
	local _ = (pet.level)
	local list = { _exp_1, n }
	same(table.concat(list, ", "), "1, 2")
	same(seen ~= nil, true)
end)
-- An element in what a word is given.
local outer = nil
local px = function(made, n)
	return UDim.new(#as(made):GetChildren(), n)
end
piece(function()
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	jsx_runtime.part(function()
		do
			local _frame_1 = Instance.new("Frame")
			_frame_1.BackgroundColor3 = Color3.new(1, 1, 1)
			_frame_1.BorderSizePixel = 0
			do
				local _uicorner = Instance.new("UICorner")
				_uicorner.CornerRadius = UDim.new(0, 1)
				_uicorner.Parent = _frame_1
			end
			local _uicorner = Instance.new("UICorner")
			_uicorner.CornerRadius = px(_frame_1, pet.level)
			_uicorner.Parent = _frame
			return _uicorner
		end
	end)
	outer = as(_frame)
end)
pet.level = 6
same(outer:FindFirstChildOfClass("UICorner").CornerRadius, UDim.new(1, 6))
same(#outer:GetChildren(), 1)
-- Nothing runs once the piece has ended.
stop()
save.coins = 20
same(runs, 3)
same(label.LayoutOrder, 10)
-- Where nothing would end it, an element may not follow. One that only might have is made.
local _textlabel = Instance.new("TextLabel")
_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
_textlabel.BorderSizePixel = 0
_textlabel.Font = Enum.Font.SourceSans
_textlabel.Text = ""
_textlabel.TextColor3 = Color3.new(0, 0, 0)
local _textsize
jsx_runtime.follow(function()
	local _value = count(8)
	if _value ~= _textsize then
		_textlabel.TextSize = _value
		_textsize = _value
	end
end)
assert(as(_textlabel).TextSize == 8)
local ok, why = pcall(function()
	local _textlabel_1 = Instance.new("TextLabel")
	_textlabel_1.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel_1.BorderSizePixel = 0
	_textlabel_1.Font = Enum.Font.SourceSans
	_textlabel_1.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _value = pet.name
		if _value ~= _text then
			_textlabel_1.Text = _value
			_text = _value
		end
	end)
	return _textlabel_1
end)
assert(not ok and (string.find(tostring(why), "nothing here would ever end that")) ~= nil)
return nil
