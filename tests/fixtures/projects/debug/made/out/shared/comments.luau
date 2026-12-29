-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Nothing here is a macro, but every file is written anew.
local one = 1
-- Alone.
-- Of two.
local function two(a)
	-- First.
	local b = a
	-- Between.
	if b > 1 then
		return b
		-- After the return.
	end
	-- Before the end.
	return -b
	-- At the end.
end
local Three
do
	Three = setmetatable({}, {
		__tostring = function()
			return "Three"
		end,
	})
	Three.__index = Three
	function Three.new(...)
		local self = setmetatable({}, Three)
		return self:constructor(...) or self
	end
	function Three:constructor()
		self.a = 1
	end
	function Three:b()
		-- Only this.
	end
end
local _exp = two(1)
repeat
	if _exp == 1 then
		-- In a case.
		print(1)
		break
	end
	print(Three.new())
until true
print({
	a = 1,
})
return {
	two = two,
	one = one,
}
