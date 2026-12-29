-- Compiled with roblox-ts v3.0.0-dev-d850993
local function nested(o)
	local _result = o.a
	if _result ~= nil then
		_result = _result.b
		if _result ~= nil then
			_result = _result.c
		end
	end
	if not (_result ~= 0 and _result == _result and _result) then
		return 0
	end
	local b = o.a.b
	return b.c
end
local function renamed(o)
	if o.a == nil or not o.a.b then
		return 0
	end
	local _binding = o.a
	local _binding_1 = _binding.b
	local c = _binding_1.c
	local _rest = {}
	for _key, _value in _binding do
		if _key ~= "b" then
			_rest[_key] = _value
		end
	end
	local rest = _rest
	local _binding_2 = o.a
	local leaf = _binding_2.b
	return c + leaf.c + (if type(rest.d) == "number" then rest.d else 0)
end
local function deep(o)
	if not o.a or not (type(o.a.d) == "string") then
		return ""
	end
	local _binding = o.a
	local d = _binding.d
	return if #d > 1 then d else string.upper(d)
end
local function items(o)
	if o.pair[1] == nil then
		return "none"
	end
	local _binding = o.pair
	local first = _binding[1]
	local second = _binding[2]
	return #first + second
end
local function given(o)
	if not o.a then
		return 0
	end
	o.a.b = {
		c = 1,
	}
	o.a.d = 2
	local _binding = o.a
	local b = _binding.b
	local d = _binding.d
	return b.c + d
end
local Held
do
	Held = setmetatable({}, {
		__tostring = function()
			return "Held"
		end,
	})
	Held.__index = Held
	function Held.new(...)
		local self = setmetatable({}, Held)
		return self:constructor(...) or self
	end
	function Held:constructor()
	end
	function Held:set(leaf)
		self.leaf = leaf
	end
	function Held:read()
		if not self.leaf then
			return 0
		end
		local leaf = self.leaf
		return leaf.c
	end
end
local function looped(o)
	local sum = 0
	while o.a and o.a.b do
		local b = o.a.b
		sum += b.c
		if sum > 3 then
			o.a.b = nil
		end
	end
	return sum
end
local function defaults(o)
	local _binding = o.p
	if _binding == nil then
		_binding = {
			x = 1,
		}
	end
	local x = _binding.x
	local y = _binding.y
	if y == nil then
		y = x
	end
	local _binding_1 = o.q
	if _binding_1 == nil then
		_binding_1 = { 2 }
	end
	local a = _binding_1[1]
	local b = _binding_1[2]
	if b == nil then
		b = a
	end
	return x + y + a + b
end
local function params(_param, _param_1, c)
	local _binding = _param.p
	if _binding == nil then
		_binding = {
			x = 1,
		}
	end
	local x = _binding.x
	local y = _binding.y
	if y == nil then
		y = 2
	end
	if _param_1 == nil then
		_param_1 = { 1 }
	end
	local a = _param_1[1]
	local b = _param_1[2]
	if b == nil then
		b = 3
	end
	if c == nil then
		c = x
	end
	return x + y + a + b + c
end
return {
	nested = nested,
	renamed = renamed,
	deep = deep,
	items = items,
	given = given,
	looped = looped,
	defaults = defaults,
	params = params,
	Held = Held,
}
