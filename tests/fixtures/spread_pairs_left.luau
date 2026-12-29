-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `pairs` gives `next` and what it goes over. Kept in a variable, in parentheses or in a `?:`, only `next` is left of them.
local tell = function(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "stops")
end
local ages = {
	ada = 36,
}
local none = {}
tell("kept", function()
	local each = pairs(ages)
	local _array = {}
	local _length = #_array
	local _iterFunc = each
	while true do
		local _results = { _iterFunc() }
		if _results[1] == nil then
			break
		end
		_length += 1
		_array[_length] = _results
	end
	return _array
end)
tell("kept, in a loop", function()
	local each = pairs(ages)
	local sum = 0
	for _, age in each do
		sum += age
	end
	return sum
end)
tell("in parentheses", function()
	local _array = {}
	local _length = #_array
	local _iterFunc = (pairs(ages))
	while true do
		local _results = { _iterFunc() }
		if _results[1] == nil then
			break
		end
		_length += 1
		_array[_length] = _results
	end
	return _array
end)
tell("in parentheses, in a loop", function()
	local sum = 0
	for _, age in (pairs(ages)) do
		sum += age
	end
	return sum
end)
tell("one of two", function()
	local sum = 0
	for _, age in if ages.ada ~= nil then pairs(ages) else pairs(none) do
		sum += age
	end
	return sum
end)
return nil
