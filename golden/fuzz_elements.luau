-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Nothing here says what an element is, and roblox-ts takes it all the same.
local _condition = v
if _condition ~= "" and _condition then
	_condition = React.createElement(Box, {
		a = v,
	})
end
local both = _condition
local child = React.createElement(Box, nil, v ~= nil and React.createElement(Box))
local either = if v == nil then React.createElement(Box) else React.createElement(React.Fragment)
local nested = on and (if v ~= nil then React.createElement(Box, {
	a = v,
}) else React.createElement(Box))
local _condition_1 = v
if _condition_1 ~= "" and _condition_1 then
	_condition_1 = React.createElement(Box)
end
if _condition_1 ~= 0 and _condition_1 == _condition_1 and _condition_1 ~= "" and _condition_1 then
	print(1)
end
return {
	both = both,
	child = child,
	either = either,
	nested = nested,
}
