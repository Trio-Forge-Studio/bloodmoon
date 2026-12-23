-- Compiled with roblox-ts v3.0.0
local _a = node
if _a ~= nil then
	_a = _a.value
end
local a = _a
local _b = node
if _b ~= nil then
	_b = _b.next
	if _b ~= nil then
		_b = _b.value
	end
end
local b = _b
local _c = node
if _c ~= nil then
	_c = _c.next
	if _c ~= nil then
		_c = _c.next
		if _c ~= nil then
			_c = _c.items
			if _c ~= nil then
				_c = _c[1]
			end
		end
	end
end
local c = _c
local _self = node
local _d = _self
if _d ~= nil then
	_d = _d.go
	if _d ~= nil then
		_d = _d(_self, 1)
		if _d ~= nil then
			_d = _d.value
		end
	end
end
local d = _d
local _e = node
if _e ~= nil then
	_e = _e.cb
	if _e ~= nil then
		_e = _e(2)
	end
end
local e = _e
local _f = fn
if _f ~= nil then
	_f = _f(3)
end
local f = _f
local i = 0
local _g = node
if _g ~= nil then
	_g = _g.items
	if _g ~= nil then
		local _exp = _g
		local _original = i
		i += 1
		_g = _exp[_original + 1]
	end
end
local g = _g
local _self_1 = node
local _result = _self_1
if _result ~= nil then
	_result = _result.go
	if _result ~= nil then
		_result(_self_1, 4)
	end
end
local _result_1 = fn
if _result_1 ~= nil then
	_result_1(5)
end
local _result_2 = node
if _result_2 ~= nil then
	_result_2 = _result_2.value
end
local _result_3 = node
if _result_3 ~= nil then
	_result_3 = _result_3.next
	if _result_3 ~= nil then
		_result_3 = _result_3.value
	end
end
print(_result_2, _result_3)
local _result_4 = node
if _result_4 ~= nil then
	_result_4 = _result_4.next
end
if _result_4 then
	print(node.next.value)
end
local _h = node
if _h ~= nil then
	_h = _h.items
	if _h ~= nil then
		_h = #_h
	end
end
local h = _h
local _result_5 = node
if _result_5 ~= nil then
	_result_5 = _result_5.value
end
local _condition = _result_5
if _condition == nil then
	_condition = 5
end
local j = _condition
local k = node.next.value
local function deep(n)
	local _result_6 = n
	if _result_6 ~= nil then
		local _self_2 = _result_6.next
		_result_6 = _self_2
		if _result_6 ~= nil then
			_result_6 = _result_6.go
			if _result_6 ~= nil then
				_result_6 = _result_6(_self_2, 1)
			end
		end
	end
	return _result_6
end
print(a, b, c, d, e, f, g, h, j, k)
return {
	deep = deep,
}
