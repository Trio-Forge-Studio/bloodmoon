-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list that its callback makes longer: JavaScript asks once, before the first call, how far to go.
local function calls(go)
	local list = { 1, 2 }
	local count = 0
	go(list, function()
		count += 1
		if count < 3 then
			table.insert(list, 9)
		end
	end)
	return count
end
print("forEach:", calls(function(list, grow)
	for _k, _v in list do
		grow(_v, _k - 1, list)
	end
	return nil
end))
print("map:", calls(function(list, grow)
	local _arg0 = function(n)
		return grow(n)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#list)
	for _k, _v in list do
		_newValue[_k] = _arg0(_v, _k - 1, list)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end))
print("filter:", calls(function(list, grow)
	local _arg0 = function(n)
		grow(n)
		return true
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in list do
		if _arg0(_v, _k - 1, list) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	return _newValue
end))
print("mapFiltered:", calls(function(list, grow)
	local _arg0 = function(n)
		grow(n)
		return n
	end
	-- ▼ ReadonlyArray.mapFiltered ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in list do
		local _result = _arg0(_v, _k - 1, list)
		if _result ~= nil then
			_length += 1
			_newValue[_length] = _result
		end
	end
	-- ▲ ReadonlyArray.mapFiltered ▲
	return _newValue
end))
print("some:", calls(function(list, grow)
	local _arg0 = function(n)
		grow(n)
		return false
	end
	-- ▼ ReadonlyArray.some ▼
	local _result = false
	for _k, _v in list do
		if _arg0(_v, _k - 1, list) then
			_result = true
			break
		end
	end
	-- ▲ ReadonlyArray.some ▲
	return _result
end))
print("every:", calls(function(list, grow)
	local _arg0 = function(n)
		grow(n)
		return true
	end
	-- ▼ ReadonlyArray.every ▼
	local _result = true
	for _k, _v in list do
		if not _arg0(_v, _k - 1, list) then
			_result = false
			break
		end
	end
	-- ▲ ReadonlyArray.every ▲
	return _result
end))
print("find:", calls(function(list, grow)
	local _arg0 = function(n)
		grow(n)
		return n > 9
	end
	-- ▼ ReadonlyArray.find ▼
	local _result
	for _i, _v in list do
		if _arg0(_v, _i - 1, list) == true then
			_result = _v
			break
		end
	end
	-- ▲ ReadonlyArray.find ▲
	return _result
end))
print("findIndex:", calls(function(list, grow)
	local _arg0 = function(n)
		grow(n)
		return n > 9
	end
	-- ▼ ReadonlyArray.findIndex ▼
	local _result = -1
	for _i, _v in list do
		if _arg0(_v, _i - 1, list) == true then
			_result = _i - 1
			break
		end
	end
	-- ▲ ReadonlyArray.findIndex ▲
	return _result
end))
print("reduce:", calls(function(list, grow)
	local _arg0 = function(sum, n)
		grow(n)
		return sum + n
	end
	-- ▼ ReadonlyArray.reduce ▼
	local _result = 0
	for _i = 1, #list do
		_result = _arg0(_result, list[_i], _i - 1, list)
	end
	-- ▲ ReadonlyArray.reduce ▲
	return _result
end))
-- `for … of` goes on to what is new, in both.
print("for of:", calls(function(list, grow)
	for _, n in list do
		grow(n)
	end
end))
return nil
