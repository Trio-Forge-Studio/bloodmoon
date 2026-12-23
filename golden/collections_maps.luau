-- Compiled with roblox-ts v3.0.0
local changing = m
local i = 0
-- As values.
local empty = next(m) == nil
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _ in m do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
local size = _size
local has = m.a ~= nil
local got = m.a
-- ▼ Map.delete ▼
local _valueExisted = m.a ~= nil
m.a = nil
-- ▲ Map.delete ▲
local gone = _valueExisted
m.a = 1
m.b = 2
local chained = m
table.clear(m)
local cleared = nil
-- ▼ ReadonlyMap.size ▼
local _size_1 = 0
for _ in m do
	_size_1 += 1
end
-- ▲ ReadonlyMap.size ▲
-- ▼ ReadonlySet.size ▼
local _size_2 = 0
for _ in s do
	_size_2 += 1
end
-- ▲ ReadonlySet.size ▲
local _exp = _size_1 + _size_2
-- ▼ ReadonlyMap.size ▼
local _size_3 = 0
for _ in rm do
	_size_3 += 1
end
-- ▲ ReadonlyMap.size ▲
print(_exp, if _size_3 > 0 then rm.x else 0)
local _exp_1 = getMap()
-- ▼ Map.delete ▼
local _valueExisted_1 = _exp_1.a ~= nil
_exp_1.a = nil
-- ▲ Map.delete ▲
local _exp_2 = getMap()
_exp_2.a = 1
print(_valueExisted_1, _exp_2, (getMap().b), getMap().c ~= nil)
local _exp_3 = s[1] ~= nil
s[2] = true
local _exp_4 = s
s[3] = true
s[4] = true
-- ▼ ReadonlySet.size ▼
local _size_4 = 0
for _ in s do
	_size_4 += 1
end
-- ▲ ReadonlySet.size ▲
-- ▼ Set.delete ▼
local _value = 1 + 2
local _valueExisted_2 = s[_value] ~= nil
s[_value] = nil
-- ▲ Set.delete ▲
table.clear(s)
print(_exp_3, _exp_4, _size_4, _valueExisted_2, nil, next(s) == nil)
print(next(rs) == nil, rs[5] ~= nil, ws[key] ~= nil, (wm[key]), wm[key] ~= nil)
-- ▼ ReadonlyMap.forEach ▼
local _callback = function(v, k)
	return print(v, k)
end
for _k, _v in m do
	_callback(_v, _k, m)
end
-- ▲ ReadonlyMap.forEach ▲
local each = nil
local _exp_5 = getSet()
-- ▼ ReadonlySet.forEach ▼
local _callback_1 = function(v, w, all)
	local _exp_6 = v
	local _exp_7 = w
	-- ▼ ReadonlySet.size ▼
	local _size_5 = 0
	for _ in all do
		_size_5 += 1
	end
	-- ▲ ReadonlySet.size ▲
	return print(_exp_6, _exp_7, _size_5)
end
for _v in _exp_5 do
	_callback_1(_v, _v, _exp_5)
end
-- ▲ ReadonlySet.forEach ▲
local eachToo = nil
-- As statements.
local _ = next(m) == nil
-- ▼ ReadonlyMap.size ▼
local _size_5 = 0
for _1 in m do
	_size_5 += 1
end
-- ▲ ReadonlyMap.size ▲
local _1 = m.a ~= nil
local _2 = m.a
m.a = nil
m.a = 1
m.a = 1
m.b = 2
table.clear(m)
getMap().a = nil
getMap().a = 1
table.clear(getMap())
s[1] = true
s[1] = true
s[2] = true
s[1] = nil
table.clear(s)
ws[key] = true
wm[key] = "x"
for _k, _v in m do
	visit(_v, _k, m)
end
-- ▼ ReadonlyMap.forEach ▼
local _callback_2 = function(v, k, all)
	local _exp_6 = v
	local _exp_7 = k
	local _all = all
	local _k = k
	print(_exp_6, _exp_7, (_all[_k]))
end
for _k, _v in rm do
	_callback_2(_v, _k, rm)
end
-- ▲ ReadonlyMap.forEach ▲
-- ▼ ReadonlySet.forEach ▼
local _callback_3 = function(v)
	return print(v)
end
for _v in s do
	_callback_3(_v, _v, s)
end
-- ▲ ReadonlySet.forEach ▲
local _exp_6 = getMap()
for _k, _v in _exp_6 do
	visit(_v, _k, _exp_6)
end
-- Order of evaluation.
local _original = i
i += 1
local _exp_7 = `k{_original}`
local _original_1 = i
i += 1
m[_exp_7] = _original_1
local _arg0 = `k{i}`
local _i = i
m[_arg0] = _i
local _changing = changing
local _original_2 = i
i += 1
_changing.a = _original_2
local _changing_1 = changing
local _original_3 = i
i += 1
local _3 = _changing_1[if _original_3 > 1 then "a" else "b"]
local _original_4 = i
i += 1
s[_original_4] = true
i += 1
local _i_1 = i
local _4 = s[_i_1] ~= nil
local _arg0_1 = i + 1
s[_arg0_1] = nil
local _arg0_2 = i + 1
-- ▼ Set.delete ▼
local _valueExisted_3 = s[_arg0_2] ~= nil
s[_arg0_2] = nil
-- ▲ Set.delete ▲
local removed = _valueExisted_3
-- ▼ Map.delete ▼
local _value_1 = "a" .. "b"
local _exp_8 = holder.m
local _valueExisted_4 = _exp_8[_value_1] ~= nil
_exp_8[_value_1] = nil
-- ▲ Map.delete ▲
local removedToo = _valueExisted_4
local _m = holder.m
-- ▼ ReadonlySet.size ▼
local _size_6 = 0
for _5 in holder.list[1] do
	_size_6 += 1
end
-- ▲ ReadonlySet.size ▲
_m.a = _size_6
local _exp_9 = holder.list[i + 1]
local _arg0_3 = holder.m.a
_exp_9[_arg0_3] = true
local _result = holder.s
if _result ~= nil then
	_result = _result[1] ~= nil
end
local _result_1 = holder.s
if _result_1 ~= nil then
	-- ▼ ReadonlySet.size ▼
	local _size_7 = 0
	for _5 in _result_1 do
		_size_7 += 1
	end
	-- ▲ ReadonlySet.size ▲
	_result_1 = _size_7
end
local _result_2 = holder.s
if _result_2 ~= nil then
	_result_2[3] = true
end
print(_result, _result_1, _result_2)
local _result_3 = holder.s
if _result_3 ~= nil then
	_result_3[1] = true
end
local _result_4 = holder.s
if _result_4 ~= nil then
	_result_4[1] = nil
end
local _result_5 = holder.s
if _result_5 ~= nil then
	table.clear(_result_5)
end
if m.a ~= nil and m.a > 1 then
	print("both")
end
local _value_2 = m.a
if _value_2 ~= 0 and _value_2 == _value_2 and _value_2 then
	print("truthy")
end
-- ▼ ReadonlyMap.size ▼
local _size_7 = 0
for _5 in m do
	_size_7 += 1
end
-- ▲ ReadonlyMap.size ▲
for n = 0, _size_7 - 1 do
	print(n)
end
while true do
	-- ▼ ReadonlySet.size ▼
	local _size_8 = 0
	for _5 in s do
		_size_8 += 1
	end
	-- ▲ ReadonlySet.size ▲
	if not (_size_8 > 1) then
		break
	end
	s[1] = nil
end
local _name = named.name
named.a = _name
for k, v in named do
	print(k, v)
end
local function generic(map, k)
	local _map = map
	local _k = k
	return _map[_k]
end
generic(m, "a")
local _exp_10 = m
local _original_5 = i
i += 1
local _arg0_4 = m.a
print(1, _exp_10, _original_5, _arg0_4)
m.a = 1
return nil
