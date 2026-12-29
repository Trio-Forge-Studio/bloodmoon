-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types that are no `number[]` by name, but have all that a list has. Their first element is at 0, as that of any list.
local list = { 1, 2, 3 }
local pair = { 4, "b" }
local at = 1
local omitted = list
local fromPair = pair
local picked = list
local pickedReadonly = list
local kept = list
local keptReadonly = list
local same = list
local frozen = list
print(omitted[1], omitted[at + 1], fromPair[1], fromPair[2], picked[at + 1], pickedReadonly[at + 1])
print(kept[at + 1], keptReadonly[at + 1], same[at + 1], frozen[at + 1], #omitted)
-- What holds one, or is built on one.
local built = list
local twice = list
local both = list
local function maybe(of, other)
	local _result = of
	if _result ~= nil then
		_result = _result[at + 1]
	end
	local _result_1 = other
	if _result_1 ~= nil then
		_result_1 = _result_1[1]
	end
	return { _result, _result_1 }
end
local function bounded(of)
	return of[#of]
end
print(built[at + 1], twice[at + 1], both[at + 1], maybe(list, { "a" })[2], maybe(list)[1], bounded(list))
-- Written, taken apart, gone through.
omitted[at + 1] = 20
omitted[1] += 9
at += 1
omitted[at + 1] += 1
local first = omitted[1]
local _key = at
local last = omitted[_key + 1]
print(list[1], list[2], list[3], first, last)
for _, n in omitted do
	print(n)
end
for _, n in built do
	print(n)
end
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < #omitted) then
			break
		end
		print(i, omitted[i + 1])
	end
end
local _arg0 = function(n, i)
	return print(i, n, omitted[i + 1])
end
for _k, _v in omitted do
	_arg0(_v, _k - 1, omitted)
end
local _arg0_1 = function(n, i)
	return n + i + built[i + 1]
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#built)
for _k, _v in built do
	_newValue[_k] = _arg0_1(_v, _k - 1, built)
end
-- ▲ ReadonlyArray.map ▲
print(table.concat(_newValue, ", "))
local _array = {}
local _length = #_array
local _omittedLength = #omitted
table.move(omitted, 1, _omittedLength, _length + 1, _array)
_length += _omittedLength
table.move(kept, 1, #kept, _length + 1, _array)
print(#_array)
-- These have numbers for keys and are no lists.
local named = {
	[0] = "zero",
	[1] = "one",
}
local some = {
	[0] = "zero",
	[1] = "one",
	size = 2,
}
print(named[0], named[1], some[0], some[1])
return nil
