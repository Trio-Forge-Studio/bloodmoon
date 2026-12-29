-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Parameters whose type comes from their pattern and its defaults alone.
local h1 = function(_param)
	local a = _param.a
	if a == nil then
		a = 1
	end
	local b = _param.b
	if b == nil then
		b = 3
	end
	local _binding = _param.c
	if _binding == nil then
		_binding = {}
	end
	local d = _binding.d
	if d == nil then
		d = "x"
	end
	return a + b + #d
end
local h2 = function(_param)
	local a = _param[1]
	if a == nil then
		a = 1
	end
	local _binding = _param[2]
	if _binding == nil then
		_binding = {}
	end
	local b = _binding[1]
	if b == nil then
		b = 2
	end
	return a + b
end
local h3 = function(_param)
	if _param == nil then
		_param = {}
	end
	local a = _param.a
	if a == nil then
		a = 1
	end
	local _rest = {}
	for _key, _value in _param do
		if _key ~= "a" then
			_rest[_key] = _value
		end
	end
	local rest = _rest
	return { a, rest }
end
local h4 = function(_param)
	if _param == nil then
		_param = {
			b = "x",
		}
	end
	local a = _param.a
	if a == nil then
		a = 1
	end
	local b = _param.b
	return #b + a
end
local h5 = function(_param)
	if _param == nil then
		_param = { 1 }
	end
	local a = _param[1]
	local b = _param[2]
	if b == nil then
		b = 2
	end
	return a + b
end
local h6 = function(_param)
	if _param == nil then
		_param = { 1, "x" }
	end
	local a = _param[1]
	local b = _param[2]
	return #b + a
end
local function h7(_param, _param_1)
	if _param == nil then
		_param = {}
	end
	local x = _param.x
	if x == nil then
		x = 1
	end
	local y = _param.y
	if y == nil then
		y = 2
	end
	if _param_1 == nil then
		_param_1 = { 3 }
	end
	local z = _param_1[1]
	if z == nil then
		z = x
	end
	local more = table.move(_param_1, 2, #_param_1, 1, {})
	return x + y + z + #more
end
local C
do
	C = setmetatable({}, {
		__tostring = function()
			return "C"
		end,
	})
	C.__index = C
	function C.new(...)
		local self = setmetatable({}, C)
		return self:constructor(...) or self
	end
	function C:constructor(_param)
		if _param == nil then
			_param = {}
		end
		local a = _param.a
		if a == nil then
			a = 1
		end
		print(a)
	end
	function C:m(_param)
		local p = _param[1]
		if p == nil then
			p = 1
		end
		local q = _param[2]
		if q == nil then
			q = "a"
		end
		return #q + p
	end
end
h1({})
h2({})
h2({ 1, { 3 } })
h3()
h3({
	a = 2,
})
h4()
h5({ 1 })
h6({ 1, "y" })
h7({
	x = 2,
})
C.new({
	a = 4,
}):m({})
return {
	h7 = h7,
	h1 = h1,
	h2 = h2,
	h3 = h3,
	h4 = h4,
	h5 = h5,
	h6 = h6,
	C = C,
}
