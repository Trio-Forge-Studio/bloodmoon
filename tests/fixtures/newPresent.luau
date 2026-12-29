-- Compiled with roblox-ts v3.0.0-dev-d850993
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
	Box.nested = Box
end
local function build(maybe)
	local known = {
		box = Box,
		all = { Box },
	}
	local first = (maybe or Box).new(1)
	local second = known.box.new(2)
	local third = known.box.nested.new("a").value
	local fourth = known.all[1].new(3)
	print(first.value + second.value, string.upper(third), fourth.value + 1)
	return maybe ~= nil
end
local function again(make)
	return if make.box then make.box.new(4).value + 1 else 0
end
return {
	build = build,
	again = again,
}
