-- Compiled with roblox-ts v3.0.0-dev-d850993
local React = {}
do
	local _container = React
	local function createElement(_tag, props)
		return props.value
	end
	_container.createElement = createElement
end
local n = 0
local function update()
	local alias = React
	alias.createElement = function()
		return 9
	end
	local _original = n
	n += 1
	return _original
end
local _fn = React.createElement
local _exp = {
	value = update(),
}
local _original = n
n += 1
local result = _fn("box", _exp, _original)
return {
	result = result,
}
