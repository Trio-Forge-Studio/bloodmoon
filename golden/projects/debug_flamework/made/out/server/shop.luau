-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The two transformers in one file.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib").t
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local _macros = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "macros")
local guard = _macros.guard
local id = _macros.id
local debug_1 = function(value)
	print('[src/server/shop.ts:21] first =', value)
	return value
end
-- Before the class.
local guardOrder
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
	function Shop:constructor()
		self.names = {}
	end
	function Shop:onStart()
		print('[src/server/shop.ts:18]', "started", "Shop")
		local first = id("server/shop@Order")
		print('[src/server/shop.ts:20] first =', first)
		local _exp = self.names
		local _arg0 = debug_1(first)
		local _arg1 = (function(v)
			print(v)
			return v
		end)(if #self.names + 1 > 2 then "a" else "b")
		-- ▼ Array.push ▼
		table.insert(_exp, _arg0)
		table.insert(_exp, _arg1)
		-- ▲ Array.push ▲
	end
	function Shop:sell(order)
		assert(guardOrder(order), `{'[src/server/shop.ts:25]'} {"guardOrder(order)"}: {"no order"}`)
		print(order.name, 26)
	end
	do
		-- (Flamework) Shop metadata
		Reflect.defineMetadata(Shop, "identifier", "server/shop@Shop")
		Reflect.defineMetadata(Shop, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Shop decorators
Reflect.decorate(Shop, "$:init@Service", Service, { {
	order = 1,
} })
guardOrder = guard(t.interface({
	name = t.string,
	count = t.optional(t.number),
}))
local author_1 = {
	name = "Ada",
}
print('[src/server/shop.ts:30]', author_1)
local debug_2 = function(value)
	print('[src/server/shop.ts:31] $package.version =', value)
	return value
end
local checked = { id("server/shop@Shop"), debug_2("1.2.3") }
warn('[src/server/shop.ts:32]', checked, {
	Branch = "",
})
return {
	Shop = Shop,
}
