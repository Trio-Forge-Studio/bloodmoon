-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What attributes and children are asked to be: by the member of a union that they fit, by the
-- default of a type parameter, and by names that follow a pattern.
local plain = React.createElement(Input, {
	read = function(text)
		return print(string.upper(text))
	end,
})
local numeric = React.createElement(Input, {
	numeric = true,
	read = function(value)
		return print(value + 1)
	end,
})
local off = React.createElement(Input, {
	numeric = false,
	read = function(text)
		return print(string.upper(text))
	end,
})
local missing = React.createElement(Input, {
	numeric = nil,
	read = function(text)
		return print(string.upper(text))
	end,
})
local inside = React.createElement(Reader, nil, function(text)
	return print(string.upper(text))
end)
local insideNumeric = React.createElement(Reader, {
	numeric = true,
}, function(value)
	return print(value + 1)
end)
local held = React.createElement(Holder, {
	data = "1",
	key = "h",
})
local shown = React.createElement(Holder, {
	data = "1",
	show = function(item)
		return item .. "!"
	end,
})
local shownNumber = React.createElement(Holder, {
	data = 2,
	show = function(item)
		return `{item + 1}`
	end,
})
local press = React.createElement(Press, {
	onPress = function(at)
		return print(at + 1)
	end,
})
local label = React.createElement(Label, {
	title = "a",
	["data-size"] = 3,
})
local rows = React.createElement("rowan", {
	size = 1,
})
local wide = React.createElement("rowwidest", {
	size = 1,
	wide = true,
})
local part = function()
	return React.createElement("box", {
		size = 1,
	})
end
local kind = (React.createElement("box")).kind
return {
	plain = plain,
	numeric = numeric,
	off = off,
	missing = missing,
	inside = inside,
	insideNumeric = insideNumeric,
	held = held,
	shown = shown,
	shownNumber = shownNumber,
	press = press,
	label = label,
	rows = rows,
	wide = wide,
	part = part,
	kind = kind,
}
