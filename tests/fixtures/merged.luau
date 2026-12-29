-- Compiled with roblox-ts v3.0.0-dev-d850993
local s = bag.b
bag:c("x")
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
	function Box:constructor(v)
		self.v = v
	end
	function Box:get()
		return self.v
	end
end
local box = Box.new(1)
local n = box.w
local m = more.b
local l = low.b
return {
	s = s,
	n = n,
	m = m,
	l = l,
}
