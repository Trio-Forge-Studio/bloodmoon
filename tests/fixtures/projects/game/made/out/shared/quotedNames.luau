-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- Names in quotes keep their spelling, except for the escapes that Luau writes differently.
local slash = 1
exports["chan\\ges"] = 2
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
	local _exp = exports
	_exp["chan\\ges"] += 1
	return exports["chan\\ges"]
end
exports.change = change
exports["back\\slash"] = slash
exports['single\'s "double"'] = slash
exports["a\u{62}c"] = slash
exports["tab\there"] = slash
exports.twqice = twice
exports.plain = Shape
exports['end'] = Shape
return exports
