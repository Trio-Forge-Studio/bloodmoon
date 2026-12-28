-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `tuples_infer` with iterators that are given, and a class whose methods do not call each other without end.
local function a()
	for _element in shortIterator do
		local tuple = { _element }
		print(#tuple)
		break
	end
	for _element, _element_1 in lab do
		local t = { _element, _element_1 }
		print(t)
	end
	local _value = { lab2() }
	local _done = _value[1] == nil
	local _binding = if _done then nil else _value
	local x = _binding[1]
	local y
	local z
	local _binding_1 = lab3
	local _value_1 = { _binding_1() }
	local _done_1 = _value_1[1] == nil
	local _binding_2 = if _done_1 then nil else _value_1
	y = _binding_2[1]
	z = _binding_2[2]
	local _array = { x, y, z }
	local _length = #_array
	local _iterFunc = lab4
	while true do
		local _results = { _iterFunc() }
		if _results[1] == nil then
			break
		end
		_length += 1
		_array[_length] = _results
	end
	return _array
end
while { pcall(function()
	return 1
end) } do
	break
end
local function b()
	local ok, value = pcall(function(q)
		return #q
	end, "x")
	if not ok then
		return error(value)
	end
	return value + 1
end
local swap = function(a, b)
	return b, a
end
local c, d = swap(1, "a")
local e = #(swap(1, "a"))
local K
do
	K = setmetatable({}, {
		__tostring = function()
			return "K"
		end,
	})
	K.__index = K
	function K.new(...)
		local self = setmetatable({}, K)
		return self:constructor(...) or self
	end
	function K:constructor()
	end
	function K:m()
		return 1, tostring((self:n())) .. ""
	end
	function K:n()
		return 2, "n"
	end
	K.s = function()
		return 1, 2
	end
end
local k = (select(2, K.new():n()))
local k1 = K.s()
local N = {}
do
	local _container = N
	local function t()
		return 1, 2
	end
	_container.t = t
end
local n1, n2 = N.t()
local obj = {
	t = function(self)
		return 1
	end,
	u = function()
		return 1
	end,
	v = function(self)
		return 2
	end,
}
local o1 = (obj:t()) + (obj.u()) + (obj:v())
local _exp = { { swap(1, 2) } }
local _arg0 = function(t)
	return t[1]
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local w = _newValue
return {
	a = a,
	b = b,
	c = c,
	d = d,
	e = e,
	K = K,
	k = k,
	k1 = k1,
	n1 = n1,
	n2 = n2,
	obj = obj,
	o1 = o1,
	w = w,
}
