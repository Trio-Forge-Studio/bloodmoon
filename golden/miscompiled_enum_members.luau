-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A member of an enum under its bare name, in what is worked out when the program runs.
local same = function(n)
	local _condition = n
	if _condition == nil then
		_condition = -1
	end
	return _condition
end
local A
local Bare
do
	local _inverse = {}
	Bare = setmetatable({}, {
		__index = _inverse,
	})
	Bare.A = 2
	_inverse[2] = "A"
	local _value = same(A)
	Bare.B = _value
	_inverse[_value] = "B"
end
print(Bare.B)
local Full
local Full
do
	local _inverse = {}
	Full = setmetatable({}, {
		__index = _inverse,
	})
	Full.A = 2
	_inverse[2] = "A"
	local _value = same(Full.A)
	Full.B = _value
	_inverse[_value] = "B"
	Full.C = 3
	_inverse[3] = "C"
end
print(Full.B, Full.C)
return nil
