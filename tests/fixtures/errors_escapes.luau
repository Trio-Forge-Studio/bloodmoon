-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Names written with escapes, and what the parser takes that few write.
local abc = 1
local o = {
	b = 2,
	["\u{0063}"] = 3,
}
print(abc, abc, o.b, o.b, o.c)
local function greet(name)
	return `hi {name}`
end
print(greet("a"))
local C1
do
	C1 = setmetatable({}, {
		__tostring = function()
			return "C1"
		end,
	})
	C1.__index = C1
	function C1.new(...)
		local self = setmetatable({}, C1)
		return self:constructor(...) or self
	end
	function C1:constructor()
		self.field = 4
	end
	function C1:method()
		return self.field + self.field
	end
end
print(C1.new():method())
for _, a in { 1, 2, 3 } do
	print(a)
end
local using = 5
print(using)
local namespace = 1
local _ = namespace
namespace = 2
print(namespace)
local _binding = {}
local first = _binding[1]
if first == nil then
	first = if o.a ~= nil then 1 else 2
end
print(first)
do
	local i = #{ 1 }
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
	end
end
local named = 'a"c'
print(named)
return nil
