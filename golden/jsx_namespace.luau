-- Compiled with roblox-ts v3.0.0-dev-d850993
local frame = React.createElement("frame", {
	size = 1,
	text = "a",
})
local event = React.createElement("frame", {
	event = {
		click = function(at)
			return print(at + 1)
		end,
	},
})
local nested = (React.createElement("frame", {
	key = "root",
}, React.createElement("textlabel", {
	bold = true,
	text = "hi",
}), "text ", count, flag and React.createElement("frame"), if flag then React.createElement("frame", {
	size = 2,
}) else nil))
local _fn = React.createElement
local _arg0 = function(item, i)
	return React.createElement("textlabel", {
		key = i,
		text = item,
	})
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#items)
for _k, _v in items do
	_newValue[_k] = _arg0(_v, _k - 1, items)
end
-- ▲ ReadonlyArray.map ▲
local listed = _fn("frame", nil, _newValue)
local spread = React.createElement(Rows, nil, count, unpack(rows))
local button = React.createElement(Button, {
	key = 1,
	label = "go",
	press = function(times)
		return print(times * 2)
	end,
})
local maybe = React.createElement(Maybe, {
	on = true,
})
local panel = (React.createElement(Panel, {
	title = "t",
}, React.createElement(Button, {
	label = "a",
}), React.createElement(Button, {
	label = "b",
})))
local render = React.createElement(Render, nil, function(at)
	return React.createElement("frame", {
		size = at + 1,
	})
end)
local counter = React.createElement(Counter, {
	key = "c",
	from = 1,
	ref = function(it)
		return print(it.props.from)
	end,
})
local either = React.createElement(Either, {
	id = 1,
})
local _fn_1 = React.createElement
local _exp = React.Fragment
local _exp_1 = React.createElement("frame")
local _original = count
count += 1
local fragment = (_fn_1(_exp, nil, _exp_1, _original, count))
local key = (React.createElement("frame")).key
local Tag = "frame"
local named = React.createElement(Tag, {
	size = 1,
})
local function wrap(inside)
	return React.createElement("frame", nil, inside)
end
return {
	wrap = wrap,
	frame = frame,
	event = event,
	nested = nested,
	listed = listed,
	spread = spread,
	button = button,
	maybe = maybe,
	panel = panel,
	render = render,
	counter = counter,
	either = either,
	fragment = fragment,
	key = key,
	named = named,
}
