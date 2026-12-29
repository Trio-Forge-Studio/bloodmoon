-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
-- Keeps the money.
local Bank
do
	Bank = setmetatable({}, {
		__tostring = function()
			return "Bank"
		end,
	})
	Bank.__index = Bank
	function Bank.new(...)
		local self = setmetatable({}, Bank)
		return self:constructor(...) or self
	end
	function Bank:constructor()
		self.money = 0
	end
	do
		-- (Flamework) Bank metadata
		Reflect.defineMetadata(Bank, "identifier", "server/bank@Bank")
	end
end
-- (Flamework) Bank decorators
Reflect.decorate(Bank, "$:init@Service", Service, {})
return {
	Bank = Bank,
}
