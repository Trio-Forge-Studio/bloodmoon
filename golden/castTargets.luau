-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A cast around what is written lets it be read-only.
local Counter
do
	Counter = setmetatable({}, {
		__tostring = function()
			return "Counter"
		end,
	})
	Counter.__index = Counter
	function Counter.new(...)
		local self = setmetatable({}, Counter)
		return self:constructor(...) or self
	end
	function Counter:constructor()
		self.count = 0
		self.names = {}
		self.kind = "a"
	end
	function Counter:step()
		self.count = self.count + 1
		self.count += 2
		self.count += 1
		self.names = { "x" }
		self.kind = "b"
		self.count = self.count * 2
		return `{self.count} {#self.names} {self.kind}`
	end
end
local function pass(call, ...)
	local args = { ... }
	return call(unpack(args))
end
local stepped = Counter.new():step()
local passed = pass(function(a, b)
	return a + b
end, 1, 2)
return {
	pass = pass,
	Counter = Counter,
	stepped = stepped,
	passed = passed,
}
