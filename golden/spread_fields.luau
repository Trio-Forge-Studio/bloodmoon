-- Compiled with roblox-ts v3.0.0-dev-d850993
local Kept
do
	Kept = setmetatable({}, {
		__tostring = function()
			return "Kept"
		end,
	})
	Kept.__index = Kept
	function Kept.new(...)
		local self = setmetatable({}, Kept)
		return self:constructor(...) or self
	end
	function Kept:constructor(held)
		self.held = held
		self.name = "a"
	end
	Kept.size = 1
end
-- What a spread copies can be written to, whatever the field was.
local _object = table.clone(Kept)
setmetatable(_object, nil)
local statics = _object
statics.size = 1
local _object_1 = table.clone(Kept.new(2))
setmetatable(_object_1, nil)
local fields = _object_1
fields.held = 3
fields.held += 1
print(statics.size, fields.name, fields.held)
return nil
