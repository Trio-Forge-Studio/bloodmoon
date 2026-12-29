-- Compiled with roblox-ts v3.0.0-dev-d850993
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
-- ▼ ReadonlyMap.size ▼
local _size_3 = 0
for _ in rm do
	_size_3 += 1
end
-- ▲ ReadonlyMap.size ▲
print(_size_1 + _size_2, if _size_3 > 0 then rm.x else 0)
local _exp = getMap()
-- ▼ Map.delete ▼
local _valueExisted_1 = _exp.a ~= nil
_exp.a = nil
-- ▲ Map.delete ▲
local _exp_1 = getMap()
_exp_1.a = 1
print(_valueExisted_1, _exp_1, (getMap().b), getMap().c ~= nil)
local _exp_2 = s[1] ~= nil
s[2] = true
s[3] = true
s[4] = true
-- ▼ ReadonlySet.size ▼
local _size_4 = 0
for _ in s do
	_size_4 += 1
end
-- ▲ ReadonlySet.size ▲
-- ▼ Set.delete ▼
local _valueExisted_2 = s[1 + 2] ~= nil
s[1 + 2] = nil
-- ▲ Set.delete ▲
table.clear(s)
print(_exp_2, s, _size_4, _valueExisted_2, nil, next(s) == nil)
print(next(rs) == nil, rs[5] ~= nil, ws[key] ~= nil, (wm[key]), wm[key] ~= nil)
local _arg0 = function(v, k)
	return print(v, k)
end
for _k, _v in m do
	_arg0(_v, _k, m)
end
local each = nil
local _exp_3 = getSet()
local _arg0_1 = function(v, w, all)
	-- ▼ ReadonlySet.size ▼
	local _size_5 = 0
	for _ in all do
		_size_5 += 1
	end
	-- ▲ ReadonlySet.size ▲
	return print(v, w, _size_5)
end
for _v in _exp_3 do
	_arg0_1(_v, _v, _exp_3)
end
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
local _arg0_2 = function(v, k, all)
	print(v, k, (all[k]))
end
for _k, _v in rm do
	_arg0_2(_v, _k, rm)
end
local _arg0_3 = function(v)
	return print(v)
end
for _v in s do
	_arg0_3(_v, _v, s)
end
local _exp_4 = getMap()
for _k, _v in _exp_4 do
	visit(_v, _k, _exp_4)
end
-- Order of evaluation.
local _original = i
i += 1
local _original_1 = i
i += 1
m[`k{_original}`] = _original_1
m[`k{i}`] = i
local _original_2 = i
i += 1
changing.a = _original_2
local _original_3 = i
i += 1
local _3 = changing[if _original_3 > 1 then "a" else "b"]
local _original_4 = i
i += 1
s[_original_4] = true
i += 1
local _4 = s[i] ~= nil
s[i + 1] = nil
-- ▼ Set.delete ▼
local _valueExisted_3 = s[i + 1] ~= nil
s[i + 1] = nil
-- ▲ Set.delete ▲
local removed = _valueExisted_3
local _exp_5 = holder.m
-- ▼ Map.delete ▼
local _valueExisted_4 = _exp_5["a" .. "b"] ~= nil
_exp_5["a" .. "b"] = nil
-- ▲ Map.delete ▲
local removedToo = _valueExisted_4
local _exp_6 = holder.m
-- ▼ ReadonlySet.size ▼
local _size_6 = 0
for _5 in holder.list[1] do
	_size_6 += 1
end
-- ▲ ReadonlySet.size ▲
_exp_6.a = _size_6
holder.list[i + 1][holder.m.a] = true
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
	_result_2 = _result_2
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
local _value = m.a
if _value ~= 0 and _value == _value and _value then
	print("truthy")
end
do
	local n = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			n += 1
		else
			_shouldIncrement = true
		end
		-- ▼ ReadonlyMap.size ▼
		local _size_7 = 0
		for _5 in m do
			_size_7 += 1
		end
		-- ▲ ReadonlyMap.size ▲
		if not (n < _size_7) then
			break
		end
		print(n)
	end
end
while true do
	-- ▼ ReadonlySet.size ▼
	local _size_7 = 0
	for _5 in s do
		_size_7 += 1
	end
	-- ▲ ReadonlySet.size ▲
	if not (_size_7 > 1) then
		break
	end
	s[1] = nil
end
named.a = named.name
for k, v in named do
	print(k, v)
end
local function generic(map, k)
	return map[k]
end
generic(m, "a")
local _original_5 = i
i += 1
print(1, m, _original_5, (m.a))
m.a = 1
return nil
