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
	local _original = n
	n += 1
	return _original
end
local make = React.createElement("a", {
	value = 1,
})
local _exp = {
	value = update(),
}
local _original = n
n += 1
local result = React.createElement("box", _exp, _original)
return {
	make = make,
	result = result,
}
