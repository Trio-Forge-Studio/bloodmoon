-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The macros of @flamework/core.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local _core = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out")
local Flamework = _core.Flamework
local Modding = _core.Modding
local Service = _core.Service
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
	end
	function Shop:onStart()
	end
	do
		-- (Flamework) Shop metadata
		Reflect.defineMetadata(Shop, "identifier", "core@Shop")
		Reflect.defineMetadata(Shop, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Shop decorators
Reflect.decorate(Shop, "$:flamework@Service", Service, {})
local check = Flamework.createGuard(t.interface({
	name = t.string,
	count = t.number,
	tags = t.set(t.string),
	places = t.map(t.string, t.Vector3),
	part = t.instanceIsA("Part"),
	model = t.intersection(t.instanceIsA("Model"), t.children({
		Head = t.instanceIsA("Part"),
	})),
	material = t.enum(Enum.Material),
	some = t.literal(Enum.Material.Wood, Enum.Material.Air),
	color = t.Color3,
	raw = t.typeof("buffer"),
}))
local name = "core@Item"
local kind = "$:flamework@OnStart"
local shop = Flamework.resolveDependency("core@Shop")
if Flamework._implements(shop, "$:flamework@OnStart") then
	print("starts")
end
Flamework._addPaths({ { "ReplicatedStorage", "TS", "core" } })
Flamework.ignite()
local seen = Modding.inspect({
	id = "core@Item",
	line = 29,
})
return {
	check = check,
	name = name,
	kind = kind,
	seen = seen,
}
