-- Compiled with roblox-ts v3.0.0-dev-d850993
local some = "a"
local made = {
	[some] = 1,
}
local Far
do
	Far = setmetatable({}, {
		__tostring = function()
			return "Far"
		end,
	})
	Far.__index = Far
	function Far.new(...)
		local self = setmetatable({}, Far)
		return self:constructor(...) or self
	end
	function Far:constructor()
		self[some] = 1
	end
end
return {
	some = some,
	again = some,
	made = made,
	Far = Far,
}
