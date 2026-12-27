-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Interfaces that reach what they extend in many ways, by two bases or by an intersection.
local function first(x)
	local _exp = x:twice(2) + x.plus(3)
	local _condition = x.near
	if _condition == nil then
		_condition = 1
	end
	return _exp + _condition
end
local function second(x)
	return #x.list + x:count()
end
local function third(x)
	local name = x.name
	local plus = x.plus
	return name .. tostring(plus(1)) .. tostring(x.near)
end
return {
	first = first,
	second = second,
	third = third,
}
