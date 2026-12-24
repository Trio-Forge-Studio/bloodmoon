-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What `useState` asks of inference: a value, or a function that makes it.
local function counters()
	local _binding = state(0)
	local count = _binding[1]
	local setCount = _binding[2]
	local _binding_1 = state(function()
		return count + 1
	end)
	local made = _binding_1[1]
	local setMade = _binding_1[2]
	setCount(made)
	setMade(function(prev)
		return prev + count
	end)
	return count + made
end
local function lists()
	local _binding = state({})
	local items = _binding[1]
	local setItems = _binding[2]
	local _binding_1 = state(function()
		local _arg0 = function(i)
			return i.text
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#items)
		for _k, _v in items do
			_newValue[_k] = _arg0(_v, _k - 1, items)
		end
		-- ▲ ReadonlyArray.map ▲
		return _newValue
	end)
	local names = _binding_1[1]
	local setNames = _binding_1[2]
	local _array = {}
	local _length = #_array
	local _itemsLength = #items
	table.move(items, 1, _itemsLength, _length + 1, _array)
	_length += _itemsLength
	_array[_length + 1] = {
		text = "a",
	}
	setItems(_array)
	setItems(function(old)
		local _array_1 = {}
		local _length_1 = #_array_1
		local _oldLength = #old
		table.move(old, 1, _oldLength, _length_1 + 1, _array_1)
		_length_1 += _oldLength
		_array_1[_length_1 + 1] = {
			text = `{#names}`,
			done = true,
		}
		return _array_1
	end)
	setNames(function(old)
		local _arg0 = function(n)
			return n ~= "a"
		end
		-- ▼ ReadonlyArray.filter ▼
		local _newValue = {}
		local _length_1 = 0
		for _k, _v in old do
			if _arg0(_v, _k - 1, old) == true then
				_length_1 += 1
				_newValue[_length_1] = _v
			end
		end
		-- ▲ ReadonlyArray.filter ▲
		return _newValue
	end)
	for _, n in names do
		print(string.upper(n))
	end
	return #items
end
local function colors()
	local _binding = state(function()
		return Color3.new()
	end)
	local color = _binding[1]
	local setColor = _binding[2]
	local _binding_1 = state()
	local picked = _binding_1[1]
	local setPicked = _binding_1[2]
	setColor(Color3.new(1, 0, 0))
	setPicked(function(old)
		return old or {
			text = `{color.R}`,
		}
	end)
	local _result = picked
	if _result ~= nil then
		_result = _result.text
	end
	local _condition = _result
	if _condition == nil then
		_condition = "none"
	end
	return _condition
end
return {
	counters = counters,
	lists = lists,
	colors = colors,
}
