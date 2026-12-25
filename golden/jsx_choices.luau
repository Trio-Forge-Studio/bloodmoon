-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Elements whose tag is one of several components: classes, functions, names and generic ones.
local Frame = if wide then Wide else Tall
local frame = React.createElement(Frame, {
	title = "frame",
	key = "f",
})
local Mixed = if wide then Wide else Small
local mixed = React.createElement(Mixed, {
	title = "mixed",
})
local Many = if wide then Chooser else Lister
local many = React.createElement(Many, {
	items = { 1, 2 },
	pick = function(item)
		return print(item + 1)
	end,
})
local Named = if wide then "box" else "text"
local named = React.createElement(Named, {
	size = 2,
})
local Any = if wide then "box" else Wide
local any = React.createElement(Any, {
	size = 2,
	title = "any",
})
local Over = if wide then Both else Small
local over = React.createElement(Over, {
	title = "over",
})
local function show(Shown, props)
	return React.createElement(Shown, setmetatable(table.clone(props), nil))
end
local function made(Made)
	return React.createElement(Made, {
		title = "made",
	})
end
local function either(tags)
	local _fn = React.createElement
	local _exp = React.createElement(tags.Made, {
		title = "one",
	})
	local _exp_1 = { 1, 2 }
	local _arg0 = function(n)
		return React.createElement(tags.Made, {
			title = `{n}`,
			key = `{n}`,
		})
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp_1)
	for _k, _v in _exp_1 do
		_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
	end
	-- ▲ ReadonlyArray.map ▲
	return _fn("box", {
		size = 1,
	}, _exp, _newValue)
end
local function open(Tag)
	return React.createElement(Tag, {
		anything = 1,
	})
end
return {
	show = show,
	made = made,
	either = either,
	open = open,
	frame = frame,
	mixed = mixed,
	many = many,
	named = named,
	any = any,
	over = over,
}
