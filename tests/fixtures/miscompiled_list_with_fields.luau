-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list that has a named field too: a loop over it goes through that field as well.
local list = { 2, 3 }
list.tag = 7
local sum = 0
for _, n in list do
	sum += n
end
print("for of:", sum)
local each = { pcall(function()
	local all = 0
	local _arg0 = function(n)
		all += n
		return all
	end
	for _k, _v in list do
		_arg0(_v, _k - 1, list)
	end
	return all
end) }
print("forEach:", unpack(each))
print("map:", (select(2, pcall(function()
	local _arg0 = function(n)
		return n * 2
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	return #_newValue
end))))
local _array = {}
local _length = #_array
table.move(list, 1, #list, _length + 1, _array)
print("a spread:", #_array)
print("size:", #list, list.tag)
print("filter:", (select(2, pcall(function()
	local _arg0 = function(n)
		return n > 2
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length_1 = 0
	for _k, _v in list do
		if _arg0(_v, _k - 1, list) == true then
			_length_1 += 1
			_newValue[_length_1] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	return #_newValue
end))))
return nil
