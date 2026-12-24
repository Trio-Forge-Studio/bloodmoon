-- Compiled with roblox-ts v3.0.0-dev-d850993
local function told(first, second, ...)
	local rest = { ... }
	print("told")
end
told(1, "a", true)
local later
later = 5
local nothing = nil
nothing = nil
local list = {}
table.insert(list, 1)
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
		self.known = 1
		self.field = 1
	end
	function Held:method(arg)
		print("method")
	end
end
Held.new():method(Held.new().known)
local take = function(_param)
	local a = _param.a
	local b = _param.b
	return 1
end
take({
	a = 1,
	b = 2,
})
local loops
loops = function()
	return loops
end
loops()
local called = function(value)
	return print("called")
end
called(1)
print(nothing, list)
return {
	told = told,
	Held = Held,
}
