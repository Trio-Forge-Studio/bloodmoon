-- Compiled with roblox-ts v3.0.0-dev-d850993
local s1 = {
	a = 1,
}
local N = {}
do
	local _container = N
	local v = 1
	_container.v = v
end
local E
do
	local _inverse = {}
	E = setmetatable({}, {
		__index = _inverse,
	})
	E.A = 0
	_inverse[0] = "A"
	E.B = 1
	_inverse[1] = "B"
end
return {
	s1 = s1,
	N = N,
	E = E,
}
