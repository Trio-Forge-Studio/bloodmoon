-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The three transformers in one file.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib").t
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local _macros = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "macros")
local guard = _macros.guard
local id = _macros.id
local debug_1 = function(value)
	print('[src/server/shop.ts:34] $env.string("TOKEN", "none").size() =', value)
	return value
end
local PORT_1 = 8080
local PORT_2 = 8080
local TOKEN_1 = "from the session"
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
		self.token = "from the session"
		self.stage = "development"
	end
	function Shop:onStart()
		print('[src/server/shop.ts:19]', "started", "development", "from the session")
		-- Kept.
		local _condition = PORT_1
		if _condition == nil then
			_condition = 1
		end
		local port = _condition
		print("Shop")
		if self.token == "" and port > PORT_2 then
			print(id("server/shop@Order"))
		end
		print('[src/server/shop.ts:29] port =', port)
		print('[src/server/shop.ts:30] $env.string("TOKEN") !== undefined =', TOKEN_1 ~= nil)
	end
	function Shop:sell(order)
		if guardOrder(order) then
			print(order.name, debug_1(#"from the session"), self.stage)
		end
	end
	do
		-- (Flamework) Shop metadata
		Reflect.defineMetadata(Shop, "identifier", "server/shop@Shop")
		Reflect.defineMetadata(Shop, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Shop decorators
Reflect.decorate(Shop, "$:init@Service", Service, { {
	order = 8080,
} })
guardOrder = guard(t.interface({
	name = t.string,
	token = t.optional(t.string),
}))
local author_1 = {
	name = "Ada",
}
local TOKEN_2 = "from the session"
if guardOrder({
	name = "from the session",
}) and "development" ~= "production" then
	local _condition = TOKEN_2
	if _condition == nil then
		_condition = "a"
	end
	print('[src/server/shop.ts:39]', author_1, _condition)
end
local debug_2 = function(value)
	print('[src/server/shop.ts:40] $env.string("TOKEN") ?? "b" =', value)
	return value
end
local TOKEN_3 = "from the session"
local _condition = TOKEN_3
if _condition == nil then
	_condition = "b"
end
print(debug_2(_condition))
return {
	Shop = Shop,
}
