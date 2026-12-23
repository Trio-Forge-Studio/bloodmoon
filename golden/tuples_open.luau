-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Lists spread into tuples and arguments, optional and rest items, and what `pcall` gives.
local function after()
	return "a", unpack(list)
end
local function only()
	return unpack(list)
end
local function ofSet()
	local _array = {}
	local _length = 0
	for _v in {
		[1] = true,
	} do
		_length += 1
		_array[_length] = _v
	end
	return "a", unpack(_array)
end
local function around(...)
	local args = { ... }
	return true, unpack(args)
end
local _binding = { after() }
local h = _binding[1]
local i = table.move(_binding, 2, #_binding, 1, {})
local ok, n, s = around(1, "a")
local o1 = opt[1]
local o2 = opt[2]
local o3 = table.move(opt, 3, #opt, 1, {})
local q = opt[1]
if q == nil then
	q = 1
end
local w = opt[2]
if w == nil then
	w = "d"
end
local l1 = lead[1]
local l2 = table.move(lead, 2, #lead, 1, {})
rest("a", unpack(list))
take({ 1, 2 })
local named = { 1, 2 }
local function forward(fn)
	return fn()
end
print(select("#", pcall(read)))
print(select("#", pcall(readAt, 7)))
print(forward(read))
local _binding_1 = { pcall(read) }
local good = _binding_1[1]
local others = table.move(_binding_1, 2, #_binding_1, 1, {})
local each = (function()
	return 1, nil
end)
local index = 1
local function later(fn)
	local _result = fn
	if _result ~= nil then
		local _exp = { _result() }
		local _original = index
		index += 1
		_result = _exp[_original + 1]
	end
	return _result
end
local function first(fn)
	local _result = fn
	if _result ~= nil then
		_result = (_result())
	end
	return _result
end
local function inner(o)
	local _result = o
	if _result ~= nil then
		_result = ({ _result:f() })[index + 1]
	end
	return _result
end
print((later()), (first()), (inner()))
return {
	after = after,
	only = only,
	ofSet = ofSet,
	around = around,
	h = h,
	i = i,
	ok = ok,
	n = n,
	s = s,
	o1 = o1,
	o2 = o2,
	o3 = o3,
	q = q,
	w = w,
	l1 = l1,
	l2 = l2,
	named = named,
	good = good,
	others = others,
	each = each,
}
