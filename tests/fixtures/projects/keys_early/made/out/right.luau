-- Compiled with roblox-ts v3.0.0-dev-d850993
local key = "size"
local place = 0
local longer = { 1, 4, 5 }
local function holds(k)
	if k ~= 0 and k == k and k then
		return "holds"
	end
	return "zero"
end
local function first(l)
	local _value = l[1]
	return if _value ~= 0 and _value == _value and _value then "holds" else "zero"
end
return {
	holds = holds,
	first = first,
	key = key,
	place = place,
	longer = longer,
}
