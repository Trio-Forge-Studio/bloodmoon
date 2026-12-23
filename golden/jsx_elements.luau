-- Compiled with roblox-ts v3.0.0-dev-d850993
local plain = React.createElement(Bare)
local empty = React.createElement(Bare)
local attributes = React.createElement(Frame, {
	size = 1 + 2,
	text = "it's \\n plain",
	on = true,
})
local quoted = React.createElement(Frame, {
	text = 'say "hi"',
})
local lines = React.createElement(Frame, {
	text = "one\x0atwo",
})
local element = React.createElement(Frame, {
	child = React.createElement(Bare),
})
local member = React.createElement(ui.Label, {
	text = `a{count}`,
})
local deeper = React.createElement(ui.deep.Box, {
	on = false,
})
local host = React.createElement("_Host", {
	size = 1,
})
local literal = React.createElement(Need, {
	id = 1,
	kind = "a",
})
local hyphen = React.createElement(Frame, {
	["data-id"] = "x",
	["a-b:c"] = 1,
})
local typed = React.createElement(Frame, {
	click = function(x)
		return print(x + 1)
	end,
})
local words = React.createElement(Bare, nil, "text")
local trimmed = (React.createElement(Frame, nil, "one two   three", count, React.createElement(Bare), " tail"))
local spaces = React.createElement(Frame, nil, " ", flag, " ")
local entities = React.createElement(Frame, nil, "<a> & \"b\" &nope; AB back\\slash \"both' kinds\"")
local apostrophe = React.createElement(Frame, nil, "don't `stop` ( [")
local spreadChild = React.createElement(Frame, nil, count, unpack(nodes))
local fragment = (React.createElement(React.Fragment, nil, React.createElement(Bare), if flag then React.createElement(Bare) else nil))
local noChildren = React.createElement(React.Fragment)
local spreadOnly = React.createElement(Frame, setmetatable(table.clone(props), nil))
local _fn = React.createElement
local _attributes = table.clone(props)
setmetatable(_attributes, nil)
_attributes.size = 1
local spreadFirst = _fn(Frame, _attributes)
local _fn_1 = React.createElement
local _attributes_1 = {
	size = 1,
}
for _k, _v in props do
	_attributes_1[_k] = _v
end
local spreadLast = _fn_1(Frame, _attributes_1)
local _fn_2 = React.createElement
local _attributes_2 = table.clone(props)
setmetatable(_attributes_2, nil)
for _k, _v in other do
	_attributes_2[_k] = _v
end
_attributes_2.on = true
local spreadTwice = _fn_2(Frame, _attributes_2)
local _fn_3 = React.createElement
local _attributes_3 = {}
if maybe then
	for _k, _v in maybe do
		_attributes_3[_k] = _v
	end
end
_attributes_3.text = "a"
local spreadMaybe = _fn_3(Frame, _attributes_3)
local _fn_4 = React.createElement
local _attributes_4 = {
	on = true,
}
for _k, _v in {
	text = "a",
} do
	_attributes_4[_k] = _v
end
local spreadLiteral = _fn_4(Frame, _attributes_4)
local _fn_5 = React.createElement
local _original = count
count += 1
local before = _fn_5(Frame, {
	size = _original,
	text = "a",
})
local _fn_6 = React.createElement
local _attributes_5 = {
	text = "a",
}
local _original_1 = count
count += 1
_attributes_5.size = _original_1
_attributes_5.on = flag
local between = _fn_6(Frame, _attributes_5)
local _fn_7 = React.createElement
local _exp = {
	text = `{count}`,
}
local _exp_1 = count
local _original_2 = count
count += 1
local children = (_fn_7(Frame, _exp, _exp_1, flag, _original_2, count))
local _fn_8 = React.createElement
local _fn_9 = React.createElement
local _original_3 = count
count += 1
local _fn_10 = React.createElement
local _original_4 = count
count += 1
local _exp_2 = _fn_9(Frame, {
	size = _original_3,
}, _fn_10(Frame, {
	size = _original_4,
}))
local _arg0 = function(n, i)
	return React.createElement(Frame, {
		child = n,
		size = i,
	})
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#nodes)
for _k, _v in nodes do
	_newValue[_k] = _arg0(_v, _k - 1, nodes)
end
-- ▲ ReadonlyArray.map ▲
local nested = (_fn_8(Frame, nil, _exp_2, _newValue))
local function List(props)
	local _fn_11 = React.createElement
	local _exp_3 = props.items
	local _arg0_1 = function(item)
		return React.createElement(Frame, {
			text = item,
			click = function()
				local _result = props.pick
				if _result ~= nil then
					_result = _result(item)
				end
				return _result
			end,
		})
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_1 = table.create(#_exp_3)
	for _k, _v in _exp_3 do
		_newValue_1[_k] = _arg0_1(_v, _k - 1, _exp_3)
	end
	-- ▲ ReadonlyArray.map ▲
	return _fn_11(Frame, nil, _newValue_1)
end
local function Wrap(props)
	return React.createElement(Frame, {
		text = props.show(props.value),
	})
end
local list = React.createElement(List, {
	items = { "a", "b" },
	pick = function(item)
		return print(#item)
	end,
})
local wrapped = React.createElement(Wrap, {
	value = 1,
	show = function(v)
		return `{v + 1}`
	end,
})
local explicit = React.createElement(Wrap, {
	value = 1,
	show = function(v)
		return `{v}`
	end,
})
local generic = function(value)
	return React.createElement(Wrap, {
		value = value,
		show = function()
			return "x"
		end,
	})
end
React.createElement(Bare)
local _fn_11 = React.createElement
local _attributes_6 = table.clone(props)
setmetatable(_attributes_6, nil)
local _original_5 = count
count += 1
_attributes_6.size = _original_5
local made = _fn_11(Made, _attributes_6)
return {
	plain = plain,
	empty = empty,
	attributes = attributes,
	quoted = quoted,
	lines = lines,
	element = element,
	member = member,
	deeper = deeper,
	host = host,
	literal = literal,
	hyphen = hyphen,
	typed = typed,
	words = words,
	trimmed = trimmed,
	spaces = spaces,
	entities = entities,
	apostrophe = apostrophe,
	spreadChild = spreadChild,
	fragment = fragment,
	noChildren = noChildren,
	spreadOnly = spreadOnly,
	spreadFirst = spreadFirst,
	spreadLast = spreadLast,
	spreadTwice = spreadTwice,
	spreadMaybe = spreadMaybe,
	spreadLiteral = spreadLiteral,
	before = before,
	between = between,
	children = children,
	nested = nested,
	list = list,
	wrapped = wrapped,
	explicit = explicit,
	generic = generic,
	made = made,
}
