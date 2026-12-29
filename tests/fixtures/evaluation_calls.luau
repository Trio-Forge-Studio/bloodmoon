-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What must be kept in a variable before the arguments of a call, or of a macro, run.
local double = function(n)
	return n * 2
end
local function triple(n)
	return n * 3
end
local total = 0
local function count(n)
	total += n
	return total
end
local function locals(box, i)
	local n = 1
	local _exp = n
	local _original = n
	n += 1
	use(_exp, _original, n)
	local _exp_1 = box.value
	local _original_1 = i
	i += 1
	use(_exp_1, _original_1)
	use(box.value, box:get(1), i)
	local _exp_2 = double(i)
	local _original_2 = i
	i += 1
	use(_exp_2, _original_2)
	local _exp_3 = triple(i)
	local _original_3 = i
	i += 1
	use(_exp_3, _original_3)
	local _exp_4 = count(i)
	local _original_4 = i
	i += 1
	use(_exp_4, _original_4)
	local _exp_5 = total
	use(_exp_5, count(1))
	local _exp_6 = math.floor(i)
	local _original_5 = i
	i += 1
	use(_exp_6, _original_5)
	local _exp_7 = math.max(i, 1)
	local _original_6 = i
	i += 1
	use(_exp_7, _original_6)
	local _exp_8 = math.clamp(i, 1, 2)
	local _original_7 = i
	i += 1
	use(_exp_8, _original_7)
	local _exp_9 = math.random()
	local _original_8 = i
	i += 1
	use(_exp_9, _original_8)
	local _exp_10 = { i }
	local _original_9 = i
	i += 1
	use(_exp_10, _original_9)
	local _exp_11 = i == n
	local _original_10 = i
	i += 1
	use(_exp_11, _original_10)
	local _exp_12 = box == box.inner
	local _original_11 = i
	i += 1
	use(_exp_12, _original_11)
	local _exp_13 = `{i}`
	local _original_12 = i
	i += 1
	use(_exp_13, _original_12)
	local _exp_14 = `{box.value}`
	local _original_13 = i
	i += 1
	use(_exp_14, _original_13)
	return n
end
local function captured(box)
	local shared = 1
	local bump = function()
		shared += 1
		return shared
	end
	local _exp = shared
	use(_exp, bump())
	local _exp_1 = shared
	use(_exp_1, bump(), total)
	local _exp_2 = shared
	local _original = shared
	shared += 1
	use(_exp_2, _original)
	local read = 1
	local peek = function()
		return read
	end
	use(read, peek())
	read = 2
	return bump() + peek()
end
local function calls(box, i)
	local _fn = box.get
	local _original = i
	i += 1
	_fn(box, _original)
	local _self = box.inner
	local _fn_1 = _self.get
	local _original_1 = i
	i += 1
	_fn_1(_self, _original_1)
	local _self_1 = make()
	local _fn_2 = _self_1.get
	local _original_2 = i
	i += 1
	_fn_2(_self_1, _original_2)
	local _self_2 = make().inner
	local _fn_3 = _self_2.get
	local _condition = maybe()
	if _condition == nil then
		_condition = 1
	end
	_fn_3(_self_2, _condition)
	local _original_3 = i
	i += 1
	part:Lerp(part, _original_3)
	local _self_3 = part:Inverse()
	local _original_4 = i
	i += 1
	_self_3:Lerp(part, _original_4)
	local _original_5 = i
	i += 1
	part:Lerp(part, _original_5)
	local _self_4 = parts[i + 1]
	local _original_6 = i
	i += 1
	_self_4:Lerp(part, _original_6)
	local _exp = part.Position
	local _exp_1 = at.X
	local _original_7 = i
	i += 1
	use(_exp, _exp_1, _original_7)
	local callee = double
	local _original_8 = i
	i += 1
	callee(_original_8)
	local target = box
	target:get(count(1))
	target = make()
	local _fn_4 = target.get
	local _original_9 = i
	i += 1
	_fn_4(target, _original_9)
	local key = "get"
	local _fn_5 = target[key]
	local _original_10 = i
	i += 1
	_fn_5(target, _original_10)
	return target
end
local function macros(numbers, i)
	local _arg0 = i
	local _original = i
	i += 1
	-- ▼ Array.push ▼
	table.insert(numbers, _arg0)
	table.insert(numbers, _original)
	table.insert(numbers, i)
	-- ▲ Array.push ▲
	local _exp = list()
	local _original_1 = i
	i += 1
	table.insert(_exp, _original_1)
	local _ = #list()
	local _1 = #list()
	local _original_2 = i
	i += 1
	use((table.find(numbers, _original_2) or 0) - 1)
	local _arg0_1 = i
	local _original_3 = i
	i += 1
	use(table.find(numbers, _arg0_1, math.max(0, if _original_3 <= -1 then #numbers + math.ceil(_original_3) else math.min(_original_3, #numbers)) + 1) ~= nil)
	local _exp_1 = list()
	local _arg0_2 = function(n)
		local _original_4 = i
		i += 1
		return n + _original_4
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp_1)
	for _k, _v in _exp_1 do
		_newValue[_k] = _arg0_2(_v, _k - 1, _exp_1)
	end
	-- ▲ ReadonlyArray.map ▲
	use(_newValue)
	-- ▼ ReadonlyArray.map ▼
	local _newValue_1 = table.create(#numbers)
	for _k, _v in numbers do
		_newValue_1[_k] = double(_v, _k - 1, numbers)
	end
	-- ▲ ReadonlyArray.map ▲
	use(_newValue_1)
	use(table.concat(list(), ", "))
	local _arg0_3 = i
	local _original_4 = i
	i += 1
	use(string.sub("abc", _arg0_3, _original_4))
	local _original_5 = i
	i += 1
	use(type(numbers[_original_5 + 1]) == "string", type((maybe())) == "number")
	use(typeof((maybe())))
	local _original_6 = i
	i += 1
	use(_original_6, (maybe()))
	local _arg0_4 = (maybe())
	assert(_arg0_4 ~= 0 and _arg0_4 == _arg0_4 and _arg0_4, "missing")
	local _original_7 = i
	i += 1
	assert(_original_7 > 1, `{i}`)
	local _original_8 = i
	i += 1
	table.remove(numbers, _original_8 + 1)
	local _arg0_5 = i
	local _original_9 = i
	i += 1
	table.insert(numbers, _arg0_5 + 1, _original_9)
	local _arg0_6 = i
	local _original_10 = i
	i += 1
	-- ▼ Array.unshift ▼
	table.insert(numbers, 1, _original_10)
	table.insert(numbers, 1, _arg0_6)
	-- ▲ Array.unshift ▲
	-- ▼ Array.pop ▼
	local _length = #numbers
	local _result = numbers[_length]
	numbers[_length] = nil
	-- ▲ Array.pop ▲
	return _result
end
local function chains(box, i)
	local _result = box
	if _result ~= nil then
		_result = _result.value
	end
	local _original = i
	i += 1
	use(_result, _original)
	local _result_1 = box
	if _result_1 ~= nil then
		local _fn = _result_1.get
		local _original_1 = i
		i += 1
		_result_1 = _fn(_result_1, _original_1)
	end
	use(_result_1)
	local _result_2 = box
	if _result_2 ~= nil then
		local _self = _result_2.inner
		local _fn = _self.get
		local _original_1 = i
		i += 1
		_result_2 = _fn(_self, _original_1)
	end
	use(_result_2)
	local _result_3 = box
	if _result_3 ~= nil then
		local _exp = _result_3.items
		local _original_1 = i
		i += 1
		_result_3 = _exp[_original_1 + 1]
	end
	use(_result_3)
	local _result_4 = box
	if _result_4 ~= nil then
		_result_4:get(i)
	end
	local _result_5 = box
	if _result_5 ~= nil then
		local _exp = _result_5.items
		local _original_1 = i
		i += 1
		table.insert(_exp, _original_1)
	end
	local _result_6 = box
	if _result_6 ~= nil then
		_result_6 = #_result_6.items
	end
	local _first = box
	if _first ~= nil then
		_first = _first.items[1]
	end
	local first = _first
	return first
end
print(locals, captured, calls, macros, chains, parts)
return {
	macros = macros,
}
