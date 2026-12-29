-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local jsx_runtime = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "ui", "jsx-runtime")
-- A component is a function that is called where its element stands. It gets a table: what surely stays as it is lies in that, and the rest is asked
-- for each time the component reads it. `packages/library/run.mjs` gives these: a state object, a piece of a screen, and `fire`.
local function one()
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	return _frame
end
local as = function(made)
	return made
end
local function same(is, wanted)
	if is ~= wanted then
		error(`{is} is not {wanted}`, 2)
	end
end
local save = living({
	coins = 5,
})
local said = ""
local say = function(word)
	said ..= word
	return said
end
local cards = 0
local function Card(props)
	cards += 1
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	_frame.Name = "Card"
	local _start = _frame.Visible
	local _visible
	jsx_runtime.follow(function()
		local _value = props.wide
		if _value == nil then
			_value = _start
		end
		if _value ~= _visible then
			_frame.Visible = _value
			_visible = _value
		end
	end)
	do
		local _textlabel = Instance.new("TextLabel")
		_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
		_textlabel.BorderSizePixel = 0
		_textlabel.Font = Enum.Font.SourceSans
		_textlabel.TextColor3 = Color3.new(0, 0, 0)
		local _text
		jsx_runtime.follow(function()
			local _condition = props.name
			if _condition == nil then
				_condition = "nobody"
			end
			local _condition_1 = props.coins
			if _condition_1 == nil then
				_condition_1 = 0
			end
			local _value = `{_condition}: {_condition_1}`
			if _value ~= _text then
				_textlabel.Text = _value
				_text = _value
			end
		end)
		_textlabel.Parent = _frame
	end
	do
		local _textbutton = Instance.new("TextButton")
		_textbutton.BackgroundColor3 = Color3.new(1, 1, 1)
		_textbutton.BorderSizePixel = 0
		_textbutton.Font = Enum.Font.SourceSans
		_textbutton.Text = ""
		_textbutton.TextColor3 = Color3.new(0, 0, 0)
		_textbutton.Activated:Connect(function()
			local _result = props.onBuy
			if _result ~= nil then
				local _condition = props.coins
				if _condition == nil then
					_condition = 0
				end
				_result = _result(_condition)
			end
			return _result
		end)
		_textbutton.Parent = _frame
	end
	return _frame
end
local text = function(card)
	return card:FindFirstChildOfClass("TextLabel").Text
end
-- What a component reads is followed, although it does not know that it can change. It runs once.
local card = nil
local bought = 0
local stop = piece(function()
	card = as(Card(jsx_runtime.props({
		wide = true,
		onBuy = function(coins)
			bought = coins
			return bought
		end,
	}, "name,coins", function(_, _key)
		if _key == "name" then
			return save.name
		end
		if _key == "coins" then
			return save.coins + 1
		end
	end)))
end)
same(text(card), "nobody: 6")
same(card.Visible, true)
save.coins = 10
save.name = "cat"
same(text(card), "cat: 11")
fire(card:FindFirstChildOfClass("TextButton"), "Activated")
same(bought, 11)
save.name = nil
same(text(card), "nobody: 11")
same(cards, 1)
stop()
save.coins = 20
same(text(card), "nobody: 11")
-- Without anything that can change it stands anywhere, and gets a plain table.
same(text(as(Card({
	name = "dog",
}))), "dog: 0")
local Empty = function()
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	_frame.Name = "Empty"
	return _frame
end
same(as(Empty({})).Name, "Empty")
-- In an element, in a component, in the order in which they are written, and from an object.
local parts = {
	Row = function(props)
		say(`row {props.n} `)
		local _textlabel = Instance.new("TextLabel")
		_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
		_textlabel.BorderSizePixel = 0
		_textlabel.Font = Enum.Font.SourceSans
		_textlabel.Text = ""
		_textlabel.TextColor3 = Color3.new(0, 0, 0)
		local _layoutorder
		jsx_runtime.follow(function()
			local _value = props.n
			if _value ~= _layoutorder then
				_textlabel.LayoutOrder = _value
				_layoutorder = _value
			end
		end)
		return _textlabel
	end,
}
local function List(props)
	say("list ")
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	do
		local _row = parts.Row(jsx_runtime.props({}, "n", function(_, _key)
			if _key == "n" then
				return props.from
			end
		end))
		_row.Parent = _frame
	end
	do
		local _empty = Empty({})
		_empty.Parent = _frame
	end
	do
		local _row = parts.Row(jsx_runtime.props({}, "n", function(_, _key)
			if _key == "n" then
				return props.from + 1
			end
		end))
		_row.Parent = _frame
	end
	return _frame
end
piece(function()
	local list = as(List(jsx_runtime.props({}, "from", function(_, _key)
		if _key == "from" then
			return save.coins
		end
	end)))
	same(said, "list row 20 row 21 ")
	local _exp = list:GetChildren()
	local _arg0 = function(c)
		return if c:IsA("TextLabel") then c.LayoutOrder else c.Name
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	same(table.concat(_newValue, ", "), "20, Empty, 21")
	save.coins = 30
	same((list:GetChildren()[3]).LayoutOrder, 31)
end)
-- The attributes run in their order, also when one needs a line of its own. What may have read something alive runs when it is read.
said = ""
local function word(w)
	say(w)
	return w
end
local Words = function(props)
	say("|")
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _value = props.a .. tostring(props.b) .. props.c
		if _value ~= _text then
			_textlabel.Text = _value
			_text = _value
		end
	end)
	return _textlabel
end
local n = 1
piece(function()
	local _props = {}
	local _original = n
	n += 1
	_props.b = _original
	same(as(Words(jsx_runtime.props(_props, "a,c,d", function(_, _key)
		if _key == "a" then
			return word("a")
		end
		if _key == "c" then
			return word("c")
		end
		if _key == "d" then
			return word("d")
		end
	end))).Text, "a1c")
	same(said, "|ac")
	same(n, 2)
end)
-- One of two components, a component with a type parameter, and one that is made in a loop.
local Other = function(props)
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	local _start = _frame.Name
	local _name
	jsx_runtime.follow(function()
		local _value = props.name
		if _value == nil then
			_value = _start
		end
		if _value ~= _name then
			_frame.Name = _value
			_name = _value
		end
	end)
	return _frame
end
local Which = if n > 1 then Other else Card
same(as(Which({
	name = "which",
})).Name, "which")
local function Pick(props)
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _exp = props.of
		local _arg0 = function(item)
			return props.show(item)
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local _value = table.concat(_newValue, ", ")
		if _value ~= _text then
			_textlabel.Text = _value
			_text = _value
		end
	end)
	return _textlabel
end
same(as(Pick({
	of = { 1, 2 },
	show = function(item)
		return `{item * 2}`
	end,
})).Text, "2, 4")
local made = {}
piece(function()
	for i = 0, 2 do
		table.insert(made, as(Words(jsx_runtime.props({
			a = "",
			c = "",
		}, "b", function(_, _key)
			if _key == "b" then
				return i + save.coins
			end
		end))))
	end
end)
save.coins = 40
local _arg0 = function(m)
	return m.Text
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#made)
for _k, _v in made do
	_newValue[_k] = _arg0(_v, _k - 1, made)
end
-- ▲ ReadonlyArray.map ▲
same(table.concat(_newValue, ", "), "40, 41, 42")
-- What takes props apart, copies them or goes over them finds those that can change too, and has what they are at that moment.
local function Whole(props)
	local _object = {
		coins = 0,
		name = "?",
	}
	for _k, _v in props do
		_object[_k] = _v
	end
	local all = _object
	local _object_1 = {}
	for _k, _v in props do
		_object_1[_k] = _v
	end
	local copy = _object_1
	local wide = props.wide
	local _rest = {}
	for _key, _value in props do
		if _key ~= "wide" then
			_rest[_key] = _value
		end
	end
	local others = _rest
	local sum = 0
	for key, value in pairs(copy) do
		sum += #key + (if type(value) == "number" then value else 0)
	end
	said = `{all.coins} {all.name} {copy.coins} {copy.name} {wide} {others.coins} {others.name} {sum}`
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	return _frame
end
piece(function()
	Whole(jsx_runtime.props({
		wide = true,
	}, "coins", function(_, _key)
		if _key == "coins" then
			return save.coins
		end
	end))
	same(said, "40 ? 40 nil true 40 nil 49")
	Whole({
		name = "x",
	})
	same(said, "0 x nil x nil nil x 4")
end)
-- An attribute that changes a variable does so once, whether or not the component reads it.
local order = 0
local last = ""
local Twice = function(props)
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.Text = ""
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _layoutorder
	jsx_runtime.follow(function()
		local _value = props.at + props.at
		if _value ~= _layoutorder then
			_textlabel.LayoutOrder = _value
			_layoutorder = _value
		end
	end)
	return _textlabel
end
local _props = {}
local _original = order
order += 1
_props.at = _original
same(as(Twice(_props)).LayoutOrder, 0)
local _props_1 = {}
order += 2
_props_1.at = order
last = "set"
local _ = last
_props_1.also = 1
same(as(Twice(_props_1)).LayoutOrder, 6)
local _textlabel = Instance.new("TextLabel")
_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
_textlabel.BorderSizePixel = 0
_textlabel.Font = Enum.Font.SourceSans
_textlabel.Text = ""
_textlabel.TextColor3 = Color3.new(0, 0, 0)
order += 1
_textlabel.LayoutOrder = order
same(as(_textlabel).LayoutOrder, 4)
same(order, 4)
same(last, "set")
return nil
