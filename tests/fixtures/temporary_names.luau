-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Names of the program that are also those the compiler makes for itself.
local function clauses(n)
	repeat
		local _fallthrough_1 = false
		if n == 1 then
			local _fallthrough = "a name"
			print(_fallthrough)
			_fallthrough_1 = true
		end
		if _fallthrough_1 or n == 2 then
			print("two")
			_fallthrough_1 = true
		end
		if _fallthrough_1 or n == 3 then
			print("three")
		end
	until true
end
local function called()
	local function _exp()
		return 2
	end
	local _exp_1 = next_one()
	repeat
		local _caseValue = _exp()
		if _exp_1 == _caseValue then
			return "found"
		end
	until true
	return "none"
end
local function each(list)
	for _, _exp in list do
		local _exp_1 = next_one()
		repeat
			if _exp_1 == 1 then
				print("one", _exp)
				break
			end
			print("other", _exp)
		until true
	end
	for _exp = 0, 1 do
		local _exp_1 = next_one()
		repeat
			if _exp_1 == 1 then
				print("one", _exp)
			end
		until true
	end
end
local function leaves(list)
	for _, x in list do
		local _continue_1 = false
		repeat
			local _fallthrough = false
			if x == 1 then
				if #list > 1 then
					local _continue = "a name"
					print(_continue)
					_continue_1 = true
					break
				end
				print("falls")
				_fallthrough = true
			end
			if _fallthrough or x == 2 then
				print("two")
			end
		until true
		if _continue_1 then
			continue
		end
		print("after", x)
	end
end
local function inside(list)
	local at = 0
	local _original = at
	at += 1
	local all = { list[_original + 1].n, (function(_original)
		return _original + at
	end)(10) }
	local by = function(_exp)
		local _exp_1 = next_one()
		repeat
			local _caseValue = _exp
			if _exp_1 == _caseValue then
				return "same"
			end
		until true
		return "other"
	end
	local _array = {}
	local _length = #_array
	local _allLength = #all
	table.move(all, 1, _allLength, _length + 1, _array)
	_length += _allLength
	_array[_length + 1] = if by(1) == "same" then 1 else 0
	return _array
end
-- Each name is free where nothing of the program has it.
local function free()
	local _exp = next_one()
	repeat
		if _exp == 1 then
			local _value = 5
			return _value
		end
	until true
	return 0
end
-- A place that nobody asks for may hide a name that nobody uses there, and no other.
local function passed_over(list, names)
	local seen = {}
	for _, _ in list do
		table.insert(seen, "one")
	end
	for _ in names do
		for _, n in list do
			table.insert(seen, `{n}`)
		end
	end
	for _ in names do
		for _1, n in list do
			table.insert(seen, `{_}{n}`)
		end
	end
	for _value in names do
		-- ▼ ReadonlySet.size ▼
		local _size = 0
		for _ in names do
			_size += 1
		end
		-- ▲ ReadonlySet.size ▲
		local text = if _size > 1 then names.b ~= nil and _value else _value
		for _, n in { _value, text } do
			table.insert(seen, `{n}`)
		end
	end
	return table.concat(seen, " ")
end
-- What carries a loop's variable to the next turn.
local function carried(list)
	do
		local _i_1 = 0
		local n = 0
		local _shouldIncrement = false
		while true do
			local i = _i_1
			if _shouldIncrement then
				n += 1
			else
				_shouldIncrement = true
			end
			if not (n < 2) then
				break
			end
			i += 1
			print(i)
			local _i = list[n + 1]
			print(_i)
			_i_1 = i
		end
	end
	local _i = 0
	do
		local _i_2 = 0
		local __i = 3
		while true do
			local i = _i_2
			local _i_1 = __i
			if not (_i_1 > 1) then
				break
			end
			i += 1
			print(i)
			_i_1 -= 1
			if _i_1 == 1 then
				local _i = 1
				print(_i)
				_i_2 = i
				__i = _i_1
				continue
			end
			_i_2 = i
			__i = _i_1
		end
	end
	return _i
end
-- In what a `for` goes over.
local function gone_over()
	local _0 = 7
	local i = 0
	for _, x in (function()
		local _1 = i
		i += 1
		print(_1, _0)
		return { "a" }
	end)() do
		print(x)
	end
end
-- A default does not see what the body declares.
local function in_default()
	local function _arg0()
		return 7
	end
	local _exp = { 1 }
	local _arg0_2 = function()
		return _arg0()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0_2(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	local all = _newValue
	local function read(x)
		if x == nil then
			x = _arg0_1()
		end
		local _arg0_1 = x
		return _arg0_1
	end
	return { read(), #all }
end
return {
	clauses = clauses,
	called = called,
	each = each,
	leaves = leaves,
	inside = inside,
	free = free,
	passed_over = passed_over,
	carried = carried,
	gone_over = gone_over,
	in_default = in_default,
}
