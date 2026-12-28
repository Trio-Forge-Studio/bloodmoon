-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Arrays, tuples, sets and maps of an alias that hold themselves: what is read from the inner ones is known as well.
local nested = { {}, { {}, {} }, { { {} } } }
print(#nested, #nested[2], #nested[3][1], #nested[3][1][1])
for _, inner in nested[2] do
	print(#inner, #inner == 0)
end
local function depth(list)
	local deepest = 0
	for _, inner in list do
		deepest = math.max(deepest, depth(inner))
	end
	return deepest + 1
end
local _exp = depth(nested)
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#nested)
for _k, _v in nested do
	_newValue[_k] = depth(_v, _k - 1, nested)
end
-- ▲ ReadonlyArray.map ▲
print(_exp, table.concat(_newValue, " "))
local steps = { "o", { "p", { "p" } } }
local first = steps[1]
local _binding = steps[2]
local second = _binding[1]
local rest = _binding[2]
local _result = rest
if _result ~= nil then
	_result = _result[1]
end
local _result_1 = rest
if _result_1 ~= nil then
	_result_1 = _result_1[2]
	if _result_1 ~= nil then
		_result_1 = _result_1[1]
	end
end
local _result_2 = steps[2][2]
if _result_2 ~= nil then
	_result_2 = #_result_2
end
print(first, second, _result, _result_1, _result_2)
local pair = { "a", { "b", { "c" } } }
while pair do
	print(pair[1], #pair)
	pair = pair[2]
end
local empty = {}
local group = {
	[empty] = true,
	[{
		[empty] = true,
	}] = true,
}
local members = 0
local _arg0 = function(inner)
	local _readable = members
	-- ▼ ReadonlySet.size ▼
	local _size = 0
	for _ in inner do
		_size += 1
	end
	-- ▲ ReadonlySet.size ▲
	members = _readable + _size
	return members
end
for _v in group do
	_arg0(_v, _v, group)
end
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in group do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
local _exp_1 = members
print(_size, _exp_1, group[empty] ~= nil)
local named = {
	a = {
		b = {},
	},
}
local _result_3 = named.a
if _result_3 ~= nil then
	_result_3 = _result_3.b
	if _result_3 ~= nil then
		-- ▼ ReadonlyMap.size ▼
		local _size_1 = 0
		for _ in _result_3 do
			_size_1 += 1
		end
		-- ▲ ReadonlyMap.size ▲
		_result_3 = _size_1
	end
end
local _result_4 = named.a
if _result_4 ~= nil then
	_result_4 = _result_4.c ~= nil
end
print(_result_3, _result_4)
local function tag(meta)
	local _kind = meta
	if _kind ~= nil then
		_kind = _kind[1]
	end
	local kind = _kind
	local _under = meta
	if _under ~= nil then
		_under = _under[2]
	end
	local under = _under
	return `{kind} {under ~= nil}`
end
print(tag({ "b" }), tag({ "o", { "b" } }), tag())
return nil
