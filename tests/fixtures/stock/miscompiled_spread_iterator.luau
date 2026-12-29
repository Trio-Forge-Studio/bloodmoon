-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A spread list of what `pairs` and `string.gmatch` give. In Luau that of `pairs` stops with an error.
local tell = function(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "stops")
end
local ages = {
	ada = 36,
}
tell("pairs", function()
	local _array = {}
	local _length = #_array
	local _iterFunc = pairs(ages)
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
tell("gmatch", function()
	local _array = {}
	local _length = #_array
	local _iterFunc = string.gmatch("ab", "%a")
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
tell("a loop", function()
	local all = {}
	for _element, _element_1 in pairs(ages) do
		local pair = { _element, _element_1 }
		table.insert(all, pair)
	end
	return all
end)
return nil
