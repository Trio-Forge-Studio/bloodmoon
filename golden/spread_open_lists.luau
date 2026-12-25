-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a rest parameter makes of a list that is not known yet: `[...T]`, unless `T` is an array
-- that can be changed.
local function copied(...)
	local items = { ... }
	return items
end
local Line
do
	Line = setmetatable({}, {
		__tostring = function()
			return "Line"
		end,
	})
	Line.__index = Line
	function Line.new(...)
		local self = setmetatable({}, Line)
		return self:constructor(...) or self
	end
	function Line:constructor(held)
		self.held = held
	end
	function Line:Take()
		return unpack(self.held)
	end
	function Line:Pair()
		local name = "first"
		return name, unpack(self.held)
	end
	function Line:Copy()
		return copied(unpack(self.held))
	end
end
local function counted(items)
	return copied(0, unpack(items))
end
local function forward(call, args)
	return call(unpack(args))
end
local function same(items)
	return copied(unpack(items))
end
local line = Line.new({ 1, "one" })
local n, s = line:Take()
print(n, s)
local name, m = line:Pair()
print(name, m)
print(#line:Copy(), #counted({ "a", "b" }), #same({ 1, 2, 3 }))
print(forward(function(a, b)
	return a + b
end, { 2, 3 }))
return nil
