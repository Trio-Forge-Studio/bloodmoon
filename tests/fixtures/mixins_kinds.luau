-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Fields over what one half of the base reads and the other writes, and a base whose type argument leads back to the class.
local Named
do
	local super = mix(Reads, Writes)
	Named = setmetatable({}, {
		__tostring = function()
			return "Named"
		end,
		__index = super,
	})
	Named.__index = Named
	function Named.new(...)
		local self = setmetatable({}, Named)
		return self:constructor(...) or self
	end
	function Named:constructor(...)
		super.constructor(self, ...)
		self.name = "a"
	end
end
print(Named.new().name)
local Between
do
	local super = mix(Writes, Reads)
	Between = setmetatable({}, {
		__tostring = function()
			return "Between"
		end,
		__index = super,
	})
	Between.__index = Between
	function Between.new(...)
		local self = setmetatable({}, Between)
		return self:constructor(...) or self
	end
	function Between:constructor(...)
		super.constructor(self, ...)
	end
end
local Last
do
	local super = Between
	Last = setmetatable({}, {
		__tostring = function()
			return "Last"
		end,
		__index = super,
	})
	Last.__index = Last
	function Last.new(...)
		local self = setmetatable({}, Last)
		return self:constructor(...) or self
	end
	function Last:constructor(...)
		super.constructor(self, ...)
		self.name = "b"
	end
	function Last:shout()
		return string.upper(self.name)
	end
end
print(Last.new():shout())
local holder = Holder.new()
print(holder.held.new().of == Holder)
return nil
