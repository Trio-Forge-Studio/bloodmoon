-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local effects = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "effects").effects
table.insert(effects, "type-only module executed")
local TypeOnlyValue
do
	TypeOnlyValue = setmetatable({}, {
		__tostring = function()
			return "TypeOnlyValue"
		end,
	})
	TypeOnlyValue.__index = TypeOnlyValue
	function TypeOnlyValue.new(...)
		local self = setmetatable({}, TypeOnlyValue)
		return self:constructor(...) or self
	end
	function TypeOnlyValue:constructor()
		self.value = 0
	end
end
return TypeOnlyValue
