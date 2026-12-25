-- Compiled with roblox-ts v3.0.0-dev-d850993
local view = 1
local View
do
	View = setmetatable({}, {
		__tostring = function()
			return "View"
		end,
	})
	View.__index = View
	function View.new(...)
		local self = setmetatable({}, View)
		return self:constructor(...) or self
	end
	function View:constructor()
		self.v = 1
	end
end
local shown = View.new()
return {
	view = view,
	View = View,
	shown = shown,
}
