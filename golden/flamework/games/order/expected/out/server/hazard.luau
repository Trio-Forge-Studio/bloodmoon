-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local _components = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out")
local BaseComponent = _components.BaseComponent
local Component = _components.Component
local Flamework = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Flamework
-- Flamework asks for the type of every decorator before this file is checked, so "physical" comes
-- before "fire".
local hot = "fire"
local Hazard
do
	local super = BaseComponent
	Hazard = setmetatable({}, {
		__tostring = function()
			return "Hazard"
		end,
		__index = super,
	})
	Hazard.__index = Hazard
	function Hazard.new(...)
		local self = setmetatable({}, Hazard)
		return self:constructor(...) or self
	end
	function Hazard:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Hazard metadata
		Reflect.defineMetadata(Hazard, "identifier", "server/hazard@Hazard")
	end
end
-- (Flamework) Hazard decorators
Reflect.decorate(Hazard, "$c:components@Component", Component, { {
	tag = "Hazard",
	defaults = {
		Kind = "physical",
	},
	attributes = {
		Kind = t.literalList({ "physical", "fire", "poison" }),
	},
	instanceGuard = t.instanceIsA("Part"),
} })
local isDamage = Flamework.createGuard(t.literalList({ "physical", "fire", "poison" }))
return {
	hot = hot,
	Hazard = Hazard,
	isDamage = isDamage,
}
