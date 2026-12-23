-- Compiled with roblox-ts v3.0.0-dev-d850993
local function Box(props)
	return props.value
end
local n = 1
local initial = n
local simple = React.createElement("box", {
	value = n,
}, n)
local _original = n
n += 1
local stable = React.createElement(Box, {
	value = initial,
}, _original)
local _exp = {
	value = n,
}
local _original_1 = n
n += 1
local changing = React.createElement(Box, _exp, _original_1)
local _original_2 = n
n += 1
local firstProp = React.createElement("box", {
	value = _original_2,
})
local spread = React.createElement("box", setmetatable(table.clone({
	value = n,
}), nil))
local _fn = React.createElement
local _exp_1 = {
	value = read(),
}
local _original_3 = n
n += 1
local calls = _fn(Box, _exp_1, _original_3)
local _fn_1 = React.createElement
local _exp_2 = kit.Box
local _original_4 = n
n += 1
local member = _fn_1(_exp_2, {
	value = 1,
}, _original_4)
local _fn_2 = React.createElement
local _exp_3 = React.Fragment
local _exp_4 = n
local _original_5 = n
n += 1
local fragment = _fn_2(_exp_3, nil, _exp_4, _original_5, read())
local _original_6 = n
n += 1
local later = React.createElement("box", {
	value = _original_6,
	other = n,
}, n)
local _original_7 = n
n += 1
local text = React.createElement("box", {
	value = 1,
}, "a", _original_7, "b")
local function inner(x)
	local y = x
	local change = function()
		local _original_8 = y
		y += 1
		return _original_8
	end
	local _exp_5 = {
		value = y,
	}
	local _exp_6 = change()
	local _original_8 = y
	y += 1
	return React.createElement(Box, _exp_5, _exp_6, _original_8, x)
end
return {
	inner = inner,
	simple = simple,
	stable = stable,
	changing = changing,
	firstProp = firstProp,
	spread = spread,
	calls = calls,
	member = member,
	fragment = fragment,
	later = later,
	text = text,
}
