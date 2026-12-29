-- Compiled with roblox-ts v3.0.0-dev-d850993
local function first(_tag, props, child)
	return props.value + child
end
local React = {
	createElement = first,
}
local function swap()
	React.createElement = function()
		return 99
	end
	return 1
end
local n = 2
local _original = n
n += 1
local stable = React.createElement("box", {
	value = 1,
}, _original)
local _fn = React.createElement
local _exp = {
	value = swap(),
}
local _original_1 = n
n += 1
local changing = _fn("box", _exp, _original_1)
return {
	stable = stable,
	changing = changing,
}
