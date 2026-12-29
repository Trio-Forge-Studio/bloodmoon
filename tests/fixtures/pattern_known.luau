-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a pattern takes from a variable is known to be what the variable's property is there.
local function fromParameter(item)
	local _value = item.name
	if not (_value ~= "" and _value) then
		return 0
	end
	local name = item.name
	local _rest = {}
	for _key, _value_1 in item do
		if _key ~= "name" then
			_rest[_key] = _value_1
		end
	end
	local rest = _rest
	print(rest.kind)
	return #name
end
local function nested(item, holder)
	local _result = item.inner
	if _result ~= nil then
		_result = _result.p
	end
	if _result ~= nil then
		local _binding = item.inner
		local p = _binding.p
		print(p + 1)
	end
	if holder.item.name ~= nil then
		local renamed = holder.item.name
		print(#renamed)
	end
	if item.inner and type(item.inner.q) == "string" then
		local q = item.inner.q
		print(#q)
	end
end
local function places(item)
	if item.list[1] ~= nil then
		local _binding = item.list
		local first = _binding[1]
		print(first + 1)
	end
	local _condition = item.pair[1]
	if _condition ~= "" and _condition then
		_condition = item.pair[2]
	end
	if _condition ~= 0 and _condition == _condition and _condition ~= "" and _condition then
		local _binding = item.pair
		local text = _binding[1]
		local count = _binding[2]
		print(#text, count + 1)
	end
end
local function assigned(item)
	item.name = "abc"
	local name = item.name
	print(#name)
	local other
	if item.kind == "x" then
		local kind = item.kind
		local only = kind
		other = item.name
		print(only, #other)
	end
end
local function tagged(u)
	local _value = u.t == 1 and u.v
	if _value ~= "" and _value then
		local v = u.v
		print(#v)
	end
	if u.t == 2 then
		local v = u.v
		if v ~= 0 and v == v and v then
			print(v + 1)
		end
	end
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
	function Held:read()
		local _value = self.name
		if _value ~= "" and _value then
			local name = self.name
			return #name
		end
		return -1
	end
end
local item = {
	name = "ab",
	kind = "x",
	inner = {
		p = 1,
		q = "q",
	},
	list = { 4 },
	pair = { "t", 2 },
}
print(fromParameter(item))
nested(item, {
	item = item,
})
places(item)
assigned(item)
tagged({
	t = 1,
	v = "v",
})
tagged({
	t = 2,
	v = 0,
})
local held = Held.new()
print(held:read())
held.name = "held"
print(held:read())
return nil
