-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Names in quotes keep their spelling, except for the escapes that Luau writes differently.
local slash = 1
local changes = 2
local ticks = 0
local function twice(n)
	return n * 2
end
local Shape
do
	Shape = setmetatable({}, {
		__tostring = function()
			return "Shape"
		end,
	})
	Shape.__index = Shape
	function Shape.new(...)
		local self = setmetatable({}, Shape)
		return self:constructor(...) or self
	end
	function Shape:constructor()
	end
end
local function change()
	ticks += 1
	return ticks
end
return {
	change = change,
	["back\\slash"] = slash,
	['single\'s "double"'] = slash,
	["a\u{62}c"] = slash,
	["tab\there"] = slash,
	["chan\\ges"] = changes,
	twqice = twice,
	plain = Shape,
	['end'] = Shape,
}
