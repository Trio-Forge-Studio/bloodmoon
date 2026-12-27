-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- Its own class by a module that passes it on.
local t = TS.import(script, script.Parent, "back")
local Own
do
	Own = setmetatable({}, {
		__tostring = function()
			return "Own"
		end,
	})
	Own.__index = Own
	function Own.new(...)
		local self = setmetatable({}, Own)
		return self:constructor(...) or self
	end
	function Own:constructor()
		self.a = 1
	end
end
local made = function()
	return Own.new()
end
local own = function()
	return Own
end
local two = function()
	return t.two
end
return {
	Own = Own,
	made = made,
	own = own,
	two = two,
}
