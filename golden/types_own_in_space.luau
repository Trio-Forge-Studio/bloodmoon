-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What one body of a namespace declares without `export` hides what another body exports.
local function told()
	local tall = {
		height = 3,
	}
	local wide = {
		width = 4,
	}
	local name = "outer"
	local called = "inner"
	local seven = 7
	return table.concat({ tall.height, wide.width, name, called, 5, seven }, " ")
end
return {
	told = told,
	Shape = Shape,
}
