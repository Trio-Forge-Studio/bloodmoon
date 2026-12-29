-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A pattern that takes nothing asks nothing of the default, and a bound of `any` says nothing.
local count = function(_param)
	if _param == nil then
		_param = {
			size = 1,
		}
	end
	return "object"
end
print(count(), count({
	size = 1,
	name = "a",
}))
local list = function(_param)
	if _param == nil then
		_param = { "a" }
	end
	return "list"
end
print(list(), list({ 1 }))
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(value)
		self.value = value
	end
	function Box:get()
		return self.value
	end
end
print(Box.new(1):get() + 1)
local function show(value)
	if type(value) == "string" then
		return #value
	end
	return if value == nil then "nothing" else "something"
end
print(show("four"), show(nil), show(1))
local function pick(from, key)
	return from[key]
end
print(pick({
	a = 1,
}, "a") + 1)
local _ = {
	size = 1,
}
local _1 = { "a" }
local part = {}
local _binding = part.a
if _binding == nil then
	_binding = 1
end
local _binding_1 = part
local _binding_2 = _binding_1.a
if _binding_2 == nil then
	_binding_2 = 1
end
print("end")
return nil
