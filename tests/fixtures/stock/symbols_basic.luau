-- Compiled with roblox-ts v3.0.0-dev-d850993
local t = {
	[tag] = 1,
	name = "a",
}
print(t[tag], t.name)
t[tag] = 3
local got = t[tag]
print(got)
local o = {
	[other] = "x",
}
print(o[other])
local s = tag
s = loose
print(s)
local k = {
	[tag] = "m",
}
print(k[tag])
local m = {}
m[tag] = 1
print((m[loose]))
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
	function C:constructor()
		self[tag] = 1
	end
	C[other] = function(self)
		return 2
	end
end
local made = C.new()
print(made[tag], made[other](made))
print(tag)
local y = tag
print(y)
print(nm.v)
print(Symbol, Symbol.iterator)
local own = {
	[Symbol.iterator] = 1,
	[loose] = 2,
}
print(own)
if loose then
	print(typeof(loose), loose ~= tag)
end
return nil
