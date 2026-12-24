-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `const`, `in` and `out` before type parameters leave nothing in the output.
local Cell
do
	Cell = setmetatable({}, {
		__tostring = function()
			return "Cell"
		end,
	})
	Cell.__index = Cell
	function Cell.new(...)
		local self = setmetatable({}, Cell)
		return self:constructor(...) or self
	end
	function Cell:constructor(value)
		self.value = value
		self.write = function(value)
			self.value = value
		end
	end
	function Cell:read()
		return self.value
	end
end
local function pass()
	local cell = Cell.new(1)
	local sink = cell
	sink.write("a")
	local source = cell
	local both = cell
	return `{source:read()} {both.value}`
end
local function list(items)
	return #items
end
local count = list({ 1, 2, 3 })
return {
	pass = pass,
	list = list,
	count = count,
}
