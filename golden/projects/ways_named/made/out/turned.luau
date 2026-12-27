-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
-- The same where the other module imports first, and lists it by another name.
local t = TS.import(script, script.Parent, "turning")
local Turned
do
	Turned = setmetatable({}, {
		__tostring = function()
			return "Turned"
		end,
	})
	Turned.__index = Turned
	function Turned.new(...)
		local self = setmetatable({}, Turned)
		return self:constructor(...) or self
	end
	function Turned:constructor()
	end
	function Turned:itself()
		return Turned
	end
end
local default
do
	default = setmetatable({}, {
		__tostring = function()
			return "default"
		end,
	})
	default.__index = default
	function default.new(...)
		local self = setmetatable({}, default)
		return self:constructor(...) or self
	end
	function default:constructor()
	end
	function default:itself()
		return self
	end
end
local two = function()
	return t.two
end
return {
	Turned = Turned,
	default = default,
	two = two,
}
