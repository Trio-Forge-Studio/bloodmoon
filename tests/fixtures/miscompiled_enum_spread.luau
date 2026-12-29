-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A spread of an enum has its names and not its numbers.
local Color
do
	local _inverse = {}
	Color = setmetatable({}, {
		__index = _inverse,
	})
	Color.Red = 1
	_inverse[1] = "Red"
end
local _object = table.clone(Color)
setmetatable(_object, nil)
local colors = _object
print("by name:", colors.Red)
print("by number:", colors[1])
return nil
