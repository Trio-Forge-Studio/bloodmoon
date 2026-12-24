-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
local count = 0
-- Literals keep the types of their items apart.
local one, two = 1, "two"
local three, _binding, _binding_1 = 3, { 4, 5 }, {
	six = 6,
}
local four = _binding[1]
local five = _binding[2]
local six = _binding_1.six
local _original = count
count += 1
local _original_1 = count
count += 1
local seven, eight = _original, _original_1
if seven == nil then
	seven = 7
end
if eight == nil then
	eight = seven
end
local _, skipped = count, count + 1
local first = word(), count
local _array = {}
local _length = #_array
local _pairsLength = #pairs
table.move(pairs, 1, _pairsLength, _length + 1, _array)
_length += _pairsLength
_array[_length + 1] = { "x", 1 }
local spread = _array[1]
local more = _array[2]
print(one + 1, #two, three, four + five, six, seven, eight, skipped, first, spread, more)
local _binding_2 = item()
local id = _binding_2.id
local label = _binding_2.label
if label == nil then
	label = "none"
end
local _binding_3 = _binding_2.at
local x = _binding_3[1]
local y = _binding_3[2]
local _binding_4 = _binding_2.parts
local _binding_5 = _binding_4[1]
local size = _binding_5.size
local kind = _binding_5.kind
if kind == nil then
	kind = "a"
end
local last = _binding_4[3]
if last == nil then
	last = {
		size = 1,
	}
end
print(id, #label, x, y, size, kind, last.size)
local _binding_6 = item()
local _binding_7 = _binding_6.at
local across = _binding_7[1]
local again = _binding_6.id
local _binding_8 = item()
local _key = if word() == "at" then "id" else "id"
local same = _binding_8[_key]
local _binding_9 = item()
local quoted = _binding_9.id
local _binding_10 = items()
local _key_1 = count + 1
local after = _binding_10[_key_1 + 1]
local _key_2 = count
local here = _binding_10[_key_2 + 1]
local zero = _binding_10[1]
local _binding_11 = {
	b = {},
}
local a = _binding_11.a
if a == nil then
	a = 1
end
local _binding_12 = _binding_11.b
local c = _binding_12.c
if c == nil then
	c = 2
end
print(across, again, same, quoted, after, here, zero, a, c)
-- Strings go through a matcher.
local _binding_13 = word()
local _matcher = string.gmatch(_binding_13, utf8.charpattern)
local s1 = _matcher()
_matcher()
local s2 = _matcher()
if s2 == nil then
	s2 = "z"
end
local _binding_14, t3 = word(), word()
local _matcher_1 = string.gmatch(_binding_14, utf8.charpattern)
local t1 = _matcher_1()
local t2 = _matcher_1()
print(s1, s2, t1, t2, t3)
local c1
local c2
local _binding_15 = word()
local _matcher_2 = string.gmatch(_binding_15, utf8.charpattern)
c1 = _matcher_2()
_matcher_2()
c2 = _matcher_2()
local _binding_16 = if c1 == nil then "d" else c1
local _binding_17 = { "e" }
local _matcher_3 = string.gmatch(_binding_17, utf8.charpattern)
c1 = _matcher_3()
c2 = _binding_16
-- Empty patterns still run the value.
items()
item()
item()
local _object = {}
local _left = "a"
local _original_2 = count
count += 1
_object[_left] = _original_2
local function plain(_param, _param_1, _param_2)
	local id = _param.id
	local _binding_18 = _param.at
	local x = _binding_18[1]
	local y = _binding_18[2]
	local a = _param_1[1]
	local b = _param_1[2]
	if b == nil then
		b = 2
	end
	if _param_2 == nil then
		_param_2 = item()
	end
	local label = _param_2.label
	local _condition = label
	if _condition == nil then
		_condition = ""
	end
	return id + x + y + a + b + #_condition
end
local function tail(a, b, _1, _param)
	local id = _param.id
	return a + #b + id
end
local arrow = function(a, _param)
	if a == nil then
		a = 1
	end
	local b = _param[1]
	return a + b
end
local rest = function(z, a, _param)
	if _param == nil then
		_param = { 1, 2 }
	end
	local b = _param[1]
	local c = _param[2]
	return z + a + b + c
end
print(plain(item(), { 1 }), tail, arrow, rest)
for _1, _binding_18 in pairs do
	local name = _binding_18[1]
	local value = _binding_18[2]
	print(name, value)
end
for _1, _binding_18 in items() do
	local id = _binding_18.id
	local _binding_19 = _binding_18.parts
	local _binding_20 = _binding_19[1]
	local size = _binding_20.size
	print(id, size)
end
for _1, _binding_18 in { { 1, 2 } } do
	local n = _binding_18[1]
	if n == nil then
		n = 1
	end
	local m = _binding_18[2]
	n += m
	print(n)
end
for _1, _binding_18 in { word() } do
	local _matcher_4 = string.gmatch(_binding_18, utf8.charpattern)
	local ch = _matcher_4()
	print(ch)
end
do
	local i, j = 0, 10
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			local _original_3 = i
			i += 1
			local _original_4 = j
			j -= 1
		else
			_shouldIncrement = true
		end
		if not (i < j) then
			break
		end
		print(i, j)
	end
end
do
	local _binding_18 = item()
	local _id = _binding_18.id
	local _binding_19 = _binding_18.at
	local x = _binding_19[1]
	local _shouldIncrement = false
	while true do
		local id = _id
		if _shouldIncrement then
			id += 1
		else
			_shouldIncrement = true
		end
		if not (id < 3) then
			break
		end
		print(function()
			return id
		end, x)
		_id = id
	end
end
do
	local i, _n = 0, count
	local _shouldIncrement = false
	while true do
		local n = _n
		if _shouldIncrement then
			i = i + 1
		else
			_shouldIncrement = true
		end
		if not (i < n) then
			break
		end
		if i == 2 then
			_n = n
			continue
		end
		n = n - 1
		print(i)
		_n = n
	end
end
do
	local _iCopy = 0
	local get = function()
		return _iCopy
	end
	local _i = _iCopy
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(get())
		_i = i
	end
end
do
	local _iCopy
	local _binding_18 = { 1 }
	_iCopy = _binding_18[1]
	local _twice = _binding_18[2]
	if _twice == nil then
		_twice = _iCopy * 2
	end
	local _i = _iCopy
	local _shouldIncrement = false
	while true do
		local i = _i
		local twice = _twice
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(function()
			return i + twice
		end)
		_i = i
		_twice = twice
	end
end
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
		if not (i < 3) then
			break
		end
		i = i + 1
		i = ({
			i = i + 1,
		}).i
		_i = i
	end
end
local p1, p2
local later = function()
	return p1 + p2
end
local _binding_18 = { 1, 2 }
p1 = _binding_18[1]
p2 = _binding_18[2]
local _binding_19 = {
	p3 = 1,
	p4 = 2,
}
local p3 = _binding_19.p3
local p4 = _binding_19.p4
repeat
	local _fallthrough = false
	local h2
	if count == 0 then
		local _binding_20 = { 1, 2 }
		local h1 = _binding_20[1]
		h2 = _binding_20[2]
		print(h1)
		_fallthrough = true
	end
	local h4
	if _fallthrough or count == 1 then
		local h3 = 3
		print(function()
			return h2
		end, h3)
		h4 = ({
			h4 = h3,
		}).h4
		if h4 == nil then
			h4 = 4
		end
	end
	print(function()
		return h4
	end, later, p4)
until true
local _binding_20 = items()
exports.ex1 = _binding_20[1]
exports.ex2 = _binding_20[2]
if exports.ex2 == nil then
	exports.ex2 = item()
end
local ex3 = item().id
local _binding_21 = exports.ex2
exports.ex1 = _binding_21
exports.ex1 = ({
	a = nil,
}).a
if exports.ex1 == nil then
	exports.ex1 = item()
end
exports.ex3 = ex3
return exports
