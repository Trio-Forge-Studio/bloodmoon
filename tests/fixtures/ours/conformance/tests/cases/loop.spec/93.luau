-- Compiled with roblox-ts v3.0.0-dev-d850993
local function difference(set1, set2)
	local result = {}
	for value in set1 do
		if not (set2[value] ~= nil) then
			result[value] = true
		end
	end
	for value in set2 do
		if not (set1[value] ~= nil) then
			result[value] = true
		end
	end
	return result
end
local function test()
	do
		local outer = {}
		local inner = {}
		local visited = {}
		local limit = 4
		do
			local _i = 0
			local _shouldIncrement = false
			while true do
				local i = _i
				if _shouldIncrement then
					i += 1
				else
					_shouldIncrement = true
				end
				if not (i < limit) then
					break
				end
				table.insert(outer, function()
					return i
				end)
				if i == 1 then
					i += 1
				end
				local _success, _left = pcall(function()
					if i == 2 then
						return true
					end
				end)
				if _success and _left then
					_i = i
					continue
				end
				do
					local _j = 0
					local _shouldIncrement_1 = false
					while true do
						local j = _j
						if _shouldIncrement_1 then
							j += 1
						else
							_shouldIncrement_1 = true
						end
						if not (j < limit - 2) then
							break
						end
						table.insert(inner, function()
							return j
						end)
						if j == 0 then
							_j = j
							continue
						end
						table.insert(visited, i * 10 + j)
						_j = j
					end
				end
				_i = i
			end
		end
		local _arg0 = function(read)
			return read()
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#outer)
		for _k, _v in outer do
			_newValue[_k] = _arg0(_v, _k - 1, outer)
		end
		-- ▲ ReadonlyArray.map ▲
		expect(table.concat(_newValue, ",")).to.equal("0,2,3")
		local _arg0_1 = function(read)
			return read()
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue_1 = table.create(#inner)
		for _k, _v in inner do
			_newValue_1[_k] = _arg0_1(_v, _k - 1, inner)
		end
		-- ▲ ReadonlyArray.map ▲
		expect(table.concat(_newValue_1, ",")).to.equal("0,1,0,1")
		expect(table.concat(visited, ",")).to.equal("1,31")
	end
end
return {
	test = test,
}
