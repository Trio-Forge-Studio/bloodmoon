-- A host for the tests of the matchers, with just enough of Roblox to have something to compare.
local VECTOR, INSTANCE = {}, {}

function VECTOR.__eq(a, b)
	return a.X == b.X and a.Y == b.Y
end

function VECTOR.__tostring(self)
	return `{self.X}, {self.Y}`
end

function INSTANCE.__index(self, key)
	local value = rawget(self, "fields")[key]
	if value == nil then
		error(`{key} is not a valid member of {rawget(self, "fields").ClassName}`, 2)
	end
	return value
end

function INSTANCE.__tostring(self)
	return self.Name
end

return {
	typeof = function(value): string
		local meta = getmetatable(value)
		return if meta == VECTOR then "Vector2" elseif meta == INSTANCE then "Instance" else type(value)
	end,
	task = {},
	vector = function(x: number, y: number)
		return setmetatable({ X = x, Y = y }, VECTOR)
	end,
	instance = function(class: string, fields)
		fields.ClassName = class
		fields.Name = fields.Name or class
		return setmetatable({ fields = fields }, INSTANCE)
	end,
}
