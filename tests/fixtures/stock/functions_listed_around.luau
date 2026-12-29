-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function with properties in a list, used above the line that gives it them, in a function with a type parameter. What the property
-- holds has that `T`, and `map` in `map` in `map` keeps the three apart.
local function around(x, y, skips)
	if skips == nil then
		skips = false
	end
	local keep
	local _exp = { keep }
	local _arg0 = function()
		return not skips
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in _exp do
		if _arg0(_v, _k - 1, _exp) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local _arg0_1 = function(k)
		local _exp_1 = { k.of(x) }
		local _arg0_2 = function(xs)
			local _arg0_3 = function(v)
				return { v, k.held, y }
			end
			-- ▼ ReadonlyArray.map ▼
			local _newValue_1 = table.create(#xs)
			for _k, _v in xs do
				_newValue_1[_k] = _arg0_3(_v, _k - 1, xs)
			end
			-- ▲ ReadonlyArray.map ▲
			return _newValue_1
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue_1 = table.create(#_exp_1)
		for _k, _v in _exp_1 do
			_newValue_1[_k] = _arg0_2(_v, _k - 1, _exp_1)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue_1
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_1 = table.create(#_newValue)
	for _k, _v in _newValue do
		_newValue_1[_k] = _arg0_1(_v, _k - 1, _newValue)
	end
	-- ▲ ReadonlyArray.map ▲
	local all = _newValue_1
	function keep()
		return x
	end
	keep.of = function(more)
		return { more, x }
	end
	keep.held = y
	return all
end
-- `keep` is there from the start. That it has properties is what Luau cannot do.
local ok = pcall(function()
	return around(1, 2, true)
end)
print(ok)
for _, v in around("a", "b")[1][1] do
	print(table.concat(v, ", "))
end
for _, v in around(1, 2)[1][1] do
	print(v[1] + v[2] + v[3])
end
return nil
