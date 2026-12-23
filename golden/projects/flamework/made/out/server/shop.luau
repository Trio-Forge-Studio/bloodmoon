-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib").t
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local _macros = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "macros")
local guard = _macros.guard
local id = _macros.id
local Shop
do
	Shop = setmetatable({}, {
		__tostring = function()
			return "Shop"
		end,
	})
	Shop.__index = Shop
	function Shop.new(...)
		local self = setmetatable({}, Shop)
		return self:constructor(...) or self
	end
	function Shop:constructor(bank)
		self.bank = bank
	end
	function Shop:onStart()
		print(id("shared/init@Order"), id("server/bank@Bank"), id("$:flamework@OnStart"))
	end
	function Shop:sell(order)
		if guard(t.interface({
			name = t.string,
			count = t.optional(t.number),
		}))(order) then
			self.bank.money += 1
		end
	end
	do
		-- (Flamework) Shop metadata
		Reflect.defineMetadata(Shop, "identifier", "server/shop@Shop")
		Reflect.defineMetadata(Shop, "flamework:parameters", { "server/bank@Bank" })
		Reflect.defineMetadata(Shop, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Shop decorators
Reflect.decorate(Shop, "$:init@Service", Service, { {
	order = 1,
} })
return {
	Shop = Shop,
}
