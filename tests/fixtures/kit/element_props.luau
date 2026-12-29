-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local jsx_runtime = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "ui", "jsx-runtime")
-- A component that takes its props apart: the names stay alive. What an element shows of one follows it, and a function keeps what it had when it
-- began. `packages/library/run.mjs` gives these: a state object, a piece of a screen, `fire`, and the errors that were reported.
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
	name = "cat",
	pet = {
		name = "Tom",
	},
	wide = false,
	loud = false,
})
local said = ""
local say = function(word)
	said ..= word
end
local cards = 0
local function Card(_props)
	cards += 1
	local long = function()
		local name = _props.name
		local price = _props.coins
		if price == nil then
			price = 1
		end
		return `{name} for {price}`
	end
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	local _name
	jsx_runtime.follow(function()
		local _value = _props.name
		if _value ~= _name then
			_frame.Name = _value
			_name = _value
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
			local name = _props.name
			local price = _props.coins
			if price == nil then
				price = 1
			end
			local _value = if price > 5 then `{name}, {price}` else name
			if _value ~= _text then
				_textlabel.Text = _value
				_text = _value
			end
		end)
		local _layoutorder
		jsx_runtime.follow(function()
			local _price = _props.coins
			if _price == nil then
				_price = 1
			end
			local _value = _price
			if _value ~= _layoutorder then
				_textlabel.LayoutOrder = _value
				_layoutorder = _value
			end
		end)
		_textlabel.Parent = _frame
	end
	do
		local _textlabel = Instance.new("TextLabel")
		_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
		_textlabel.BorderSizePixel = 0
		_textlabel.Font = Enum.Font.SourceSans
		_textlabel.TextColor3 = Color3.new(0, 0, 0)
		local _text
		jsx_runtime.follow(function()
			local _value = long()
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
			local name = _props.name
			local price = _props.coins
			if price == nil then
				price = 1
			end
			local onBuy = _props.onBuy
			local _result = onBuy
			if _result ~= nil then
				_result = _result(name, price)
			end
			return _result
		end)
		_textbutton.Parent = _frame
	end
	return _frame
end
local card = nil
local texts = function()
	local all = {}
	for _, c in card:GetChildren() do
		if c:IsA("TextLabel") then
			table.insert(all, c.Text)
		end
	end
	return table.concat(all, " | ")
end
local button = function(at)
	return at:FindFirstChildOfClass("TextButton")
end
piece(function()
	card = as(Card(setmetatable({
		onBuy = function(name, coins)
			return say(`{name}{coins} `)
		end,
	}, {
		__index = function(_, _key)
			if _key == "name" then
				return save.name
			end
			if _key == "coins" then
				return save.coins
			end
		end,
	})))
end)
same(texts(), "cat | cat for 5")
save.coins = 10
same(texts(), "cat, 10 | cat for 10")
fire(button(card), "Activated")
save.name = "dog"
same(card.Name, "dog")
same(texts(), "dog, 10 | dog for 10")
fire(button(card), "Activated")
-- The default counts whenever nothing is given.
save.coins = nil
same(texts(), "dog | dog for 1")
same((card:GetChildren()[1]).LayoutOrder, 1)
fire(button(card), "Activated")
same(said, "cat10 dog10 dog1 ")
same(cards, 1)
-- One run of a function sees one value, also after a wait and in a function that it makes.
local waits = {}
local function Slow(_props)
	local run = function()
		local name = _props.name
		local later = function()
			return say(`{name} `)
		end
		save.name = "bird"
		say(`{name} `)
		table.insert(waits, later)
	end
	local _textbutton = Instance.new("TextButton")
	_textbutton.BackgroundColor3 = Color3.new(1, 1, 1)
	_textbutton.BorderSizePixel = 0
	_textbutton.Font = Enum.Font.SourceSans
	_textbutton.TextColor3 = Color3.new(0, 0, 0)
	local _Activated = run
	local _text
	jsx_runtime.follow(function()
		local _value = _props.name
		if _value ~= _text then
			_textbutton.Text = _value
			_text = _value
		end
	end)
	_textbutton.Activated:Connect(_Activated)
	return _textbutton
end
said = ""
piece(function()
	local slow = as(Slow(setmetatable({}, {
		__index = function(_, _key)
			if _key == "name" then
				return save.name
			end
		end,
	})))
	fire(slow, "Activated")
	same(slow.Text, "bird")
	fire(slow, "Activated")
end)
for _, w in waits do
	w()
end
same(said, "dog bird dog bird ")
-- A default that has to be worked out is worked out once for all who ask, and again when what it read changes.
local made = 0
local list = function(...)
	local items = { ... }
	made += 1
	return items
end
local function Names(_props)
	local _default, _default_1
	_default = jsx_runtime.shared(function()
		return list(_props.first, save.pet.name)
	end)
	_default_1 = jsx_runtime.shared(function()
		local _names = _props.names
		if _names == nil then
			_names = _default()
		end
		return table.concat(_names, "+")
	end)
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	local _name
	jsx_runtime.follow(function()
		local _label = _props.label
		if _label == nil then
			_label = _default_1()
		end
		local _value = _label
		if _value ~= _name then
			_frame.Name = _value
			_name = _value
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
			local _names = _props.names
			if _names == nil then
				_names = _default()
			end
			local _value = table.concat(_names, ", ")
			if _value ~= _text then
				_textlabel.Text = _value
				_text = _value
			end
		end)
		local _layoutorder
		jsx_runtime.follow(function()
			local _names = _props.names
			if _names == nil then
				_names = _default()
			end
			local _value = #_names
			if _value ~= _layoutorder then
				_textlabel.LayoutOrder = _value
				_layoutorder = _value
			end
		end)
		_textlabel.Parent = _frame
	end
	return _frame
end
piece(function()
	local names = as(Names({
		first = "a",
	}))
	local label = names:FindFirstChildOfClass("TextLabel")
	same(label.Text, "a, Tom")
	same(names.Name, "a+Tom")
	same(made, 1)
	save.pet = {
		name = "Tim",
	}
	same(label.Text, "a, Tim")
	same(names.Name, "a+Tim")
	same(made, 2)
	local given = as(Names({
		first = "a",
		names = { "b", "c" },
		label = "mine",
	}))
	same(given:FindFirstChildOfClass("TextLabel").Text, "b, c")
	same(given.Name, "mine")
	same(made, 2)
end)
-- A pattern in the pattern, a name in quotes, and a parameter with a default of its own.
local Deep = function(_props)
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _exp = _props.pet.name
		local _level = _props.pet.level
		if _level == nil then
			_level = 3
		end
		local _most = _props["max-level"]
		if _most == nil then
			_most = 9
		end
		local _value = `{_exp} {_level}/{_most}`
		if _value ~= _text then
			_textlabel.Text = _value
			_text = _value
		end
	end)
	return _textlabel
end
piece(function()
	local deep = as(Deep(setmetatable({
		["max-level"] = 5,
	}, {
		__index = function(_, _key)
			if _key == "pet" then
				return save.pet
			end
		end,
	})))
	same(deep.Text, "Tim 3/5")
	save.pet = {
		name = "Rex",
		level = 4,
	}
	same(deep.Text, "Rex 4/5")
end)
local Alone = function(_props)
	if _props == nil then
		_props = {}
	end
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _title = _props.title
		if _title == nil then
			_title = "none"
		end
		local _value = _title
		if _value ~= _text then
			_textlabel.Text = _value
			_text = _value
		end
	end)
	return _textlabel
end
same(as(Alone({})).Text, "none")
same(as(Alone()).Text, "none")
same(as(Alone({
	title = "x",
})).Text, "x")
-- A function of a component that gives elements too follows as the component does, and so does a component made in it.
local function Rows(_props)
	local row = function(n)
		local _textlabel = Instance.new("TextLabel")
		_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
		_textlabel.BorderSizePixel = 0
		_textlabel.Font = Enum.Font.SourceSans
		_textlabel.TextColor3 = Color3.new(0, 0, 0)
		local _text
		jsx_runtime.follow(function()
			local _value = `{n} {_props.name}`
			if _value ~= _text then
				_textlabel.Text = _value
				_text = _value
			end
		end)
		return _textlabel
	end
	local Inner = function(_props_1)
		local _textlabel = Instance.new("TextLabel")
		_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
		_textlabel.BorderSizePixel = 0
		_textlabel.Font = Enum.Font.SourceSans
		_textlabel.TextColor3 = Color3.new(0, 0, 0)
		local _text
		jsx_runtime.follow(function()
			local _exp = _props.name
			local _exp_1 = _props_1.n
			local _coins = _props.coins
			if _coins == nil then
				_coins = 0
			end
			local _value = `{_exp} {_exp_1 + _coins}`
			if _value ~= _text then
				_textlabel.Text = _value
				_text = _value
			end
		end)
		return _textlabel
	end
	local first, second = row(1), row(2)
	said = `{typeof(first) == "Instance"}{second ~= first}`
	local _frame = Instance.new("Frame")
	_frame.BackgroundColor3 = Color3.new(1, 1, 1)
	_frame.BorderSizePixel = 0
	local rows = _frame
	as(first).Parent = as(rows)
	as(second).Parent = as(rows)
	as(Inner(setmetatable({}, {
		__index = function(_, _key)
			if _key == "n" then
				local _coins = _props.coins
				if _coins == nil then
					_coins = 0
				end
				return _coins * 2
			end
		end,
	}))).Parent = as(rows)
	return rows
end
piece(function()
	save.name = "ant"
	save.coins = 1
	card = as(Rows(setmetatable({}, {
		__index = function(_, _key)
			if _key == "name" then
				return save.name
			end
			if _key == "coins" then
				return save.coins
			end
		end,
	})))
	same(texts(), "1 ant | 2 ant | ant 3")
	save.name = "bee"
	save.coins = 2
	same(texts(), "1 bee | 2 bee | bee 6")
	same(said, "truetrue")
end)
-- What a prop says of a word, and of an event: the function is asked for when the event comes.
local function Look(_props)
	local _textbutton = Instance.new("TextButton")
	_textbutton.BackgroundColor3 = Color3.new(1, 1, 1)
	_textbutton.BorderSizePixel = 0
	_textbutton.Font = Enum.Font.SourceSans
	_textbutton.Text = ""
	_textbutton.TextColor3 = Color3.new(0, 0, 0)
	jsx_runtime.part(function()
		local _corner = _props.round
		if _corner ~= nil then
			local _uicorner = Instance.new("UICorner")
			_uicorner.CornerRadius = _corner
			_uicorner.Parent = _textbutton
			return _uicorner
		end
	end)
	jsx_runtime.part(function()
		if _props.wide then
			do
				local _padding = UDim.new(0, 8)
				local _uipadding = Instance.new("UIPadding")
				_uipadding.PaddingTop = _padding
				_uipadding.PaddingRight = _padding
				_uipadding.PaddingBottom = _padding
				_uipadding.PaddingLeft = _padding
				_uipadding.Parent = _textbutton
				return _uipadding
			end
		end
	end)
	_textbutton.Activated:Connect(function(...)
		local _run = _props.onPress
		if _run ~= nil then
			_run(...)
		end
	end)
	_textbutton.MouseEnter:Connect(function(...)
		if _props.loud then function()
			return say("LOUD ")
		end else function()
			return say("quiet ")
		end(...)
	end)
	return _textbutton
end
piece(function()
	said = ""
	local look = as(Look(setmetatable({}, {
		__index = function(_, _key)
			if _key == "round" then
				return if save.wide then UDim.new(0, 4) else nil
			end
			if _key == "wide" then
				return save.wide
			end
			if _key == "loud" then
				return save.loud
			end
			if _key == "onPress" then
				return if save.wide then function()
					return say("wide ")
				end else nil
			end
		end,
	})))
	fire(look, "Activated")
	fire(look, "MouseEnter")
	same(#look:GetChildren(), 0)
	save.wide = true
	save.loud = true
	same(#look:GetChildren(), 2)
	fire(look, "Activated")
	fire(look, "MouseEnter")
	same(said, "quiet wide LOUD ")
end)
-- The name of a prop can be that of something else further in.
local function Shadow(_props)
	local twice = function(name)
		local n = _props.n
		if n == nil then
			n = 2
		end
		return name * n
	end
	local other = function(text)
		local name = _props.name
		if text == nil then
			text = name
		end
		local name = "inner"
		return `{text} {name} {twice(4)}`
	end
	local _textlabel = Instance.new("TextLabel")
	_textlabel.BackgroundColor3 = Color3.new(1, 1, 1)
	_textlabel.BorderSizePixel = 0
	_textlabel.Font = Enum.Font.SourceSans
	_textlabel.TextColor3 = Color3.new(0, 0, 0)
	local _text
	jsx_runtime.follow(function()
		local _value = other()
		if _value ~= _text then
			_textlabel.Text = _value
			_text = _value
		end
	end)
	local _name
	jsx_runtime.follow(function()
		local _value = ({
			name = _props.name,
		}).name
		if _value ~= _name then
			_textlabel.Name = _value
			_name = _value
		end
	end)
	return _textlabel
end
piece(function()
	local shadow = as(Shadow(setmetatable({}, {
		__index = function(_, _key)
			if _key == "name" then
				return save.name
			end
		end,
	})))
	same(shadow.Text, "bee inner 8")
	same(shadow.Name, "bee")
	save.name = "fly"
	same(shadow.Text, "fly inner 8")
	same(shadow.Name, "fly")
end)
same(reported(), 0)
return nil
