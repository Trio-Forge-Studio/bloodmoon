-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx ui.render.create
local ui = {
	render = {
		create = function()
			return 1
		end,
	},
}
local function replace()
	ui.render.create = function()
		return 2
	end
	return 0
end
local n = 0
local _fn = ui.render.create
local _exp = {
	value = replace(),
}
local _original = n
n += 1
local result = _fn("box", _exp, _original)
return {
	result = result,
}
