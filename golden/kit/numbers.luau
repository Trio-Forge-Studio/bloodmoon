-- Compiled with roblox-ts v3.0.0-dev-d850993
-- To TypeScript and in Luau these are ordinary numbers, strings and lists, both ways.
local a = 5
local b = a
a = b
local n = a
a = n
a = n + 1
a += 1
a += b * 2
print(a + b, `{a} of {b}`, a > b, a == b, a == 5, -a, a / b, a % b, a ^ 2)
local h = 100
local g = h
h = g
h = a
a = h
h -= 10
local f = 0.5
local y = f
if a ~= 0 and a == a and a then
	print("yes")
end
local _condition = h
if _condition ~= 0 and _condition == _condition and _condition then
	_condition = f
end
if _condition ~= 0 and _condition == _condition and _condition then
	print("yes")
end
print(type(a) == "number", typeof(h), y)
local list = { 1, 2, a, n }
table.insert(list, 3)
table.insert(list, n)
local nums = list
local back = nums
print(#list, list[1] + 1, list[a + 1], #back)
for _, x in list do
	print(x + 1)
end
local map = {}
map[1] = 2
map[n] = a
print(map[1] + 1)
local rec = {}
rec[1] = "a"
print(rec[a], rec[1])
local short = { "a" }
local longer = short
short = longer
local plain = short
short = plain
table.insert(short, "b")
local _exp = #short
local _exp_1 = short[1]
local _arg0 = function(s)
	return s .. "x"
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#short)
for _k, _v in short do
	_newValue[_k] = _arg0(_v, _k - 1, short)
end
-- ▲ ReadonlyArray.map ▲
print(_exp, _exp_1, #_newValue)
for _, s in short do
	print(s)
end
local first = short[1]
local second = short[2]
local _array = {}
local _length = #_array
local _shortLength = #short
table.move(short, 1, _shortLength, _length + 1, _array)
_length += _shortLength
_array[_length + 1] = first
_array[_length + 2] = second
print(#_array)
local name = "hey"
name = name .. "x"
name ..= "y"
print(#name, string.upper(name), `{name}!`, name == "a")
if name ~= "" and name then
	print(name)
end
local set = {
	a = true,
}
local _exp_2 = set.a ~= nil
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in set do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
print(_exp_2, _size)
local npc = {
	id = n,
	health = 5,
	tags = {},
	title = "x",
}
npc.health -= 5
npc.health = math.clamp(npc.health - 3, 0, 100)
local function take(x, ...)
	if x == nil then
		x = 3
	end
	local rest = { ... }
	return x + #rest
end
print(take(n, 1, n), take(), math.max(a, b, 3), npc.health)
repeat
	if a == 1 then
		print(1)
		break
	end
	if a == 5 then
		print(5)
	end
until true
local either = if n > 3 then "a" else a
if type(either) == "number" then
	print(either + 1)
else
	print(#either)
end
local maybe = list[4]
local _condition_1 = maybe
if _condition_1 == nil then
	_condition_1 = 0
end
print(_condition_1 + 1, maybe ~= nil and maybe > 3)
return nil
