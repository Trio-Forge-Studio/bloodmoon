-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Values read and written by keys of types that wait for a type parameter, and tuples in intersections.
local function change(row, entries)
	for _, _binding in entries do
		local key = _binding[1]
		local value = _binding[2]
		row[key] = value
	end
	return row
end
local function hold(object, property)
	return if object[property] ~= nil then "held" else "missing"
end
local function first(ok)
	local done, text = results(ok)
	return if done then #text else 0
end
local function second(pair)
	local size = pair[1]
	local text = pair[2]
	return if text ~= nil then #text + size else size
end
local Side
do
	local _inverse = {}
	Side = setmetatable({}, {
		__index = _inverse,
	})
	Side.Left = 1
	_inverse[1] = "Left"
	Side.Right = 2
	_inverse[2] = "Right"
end
local function names()
	local shown = {
		Left = "l",
	}
	local _condition = shown.Left
	if _condition == nil then
		_condition = "none"
	end
	local _condition_1 = shown.Right
	if _condition_1 == nil then
		_condition_1 = "none"
	end
	return `{_condition} {_condition_1}`
end
return {
	change = change,
	hold = hold,
	first = first,
	second = second,
	names = names,
}
