-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out", "prelude").t
local _components = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out")
local BaseComponent = _components.BaseComponent
local Component = _components.Component
local under = TS.import(script, game:GetService("ServerScriptService"), "TS", "lids").under
-- The types of `@flamework/components` name the project's own `@rbxts/t`, and the guards here are the other's.
local Stool
do
	local super = BaseComponent
	Stool = setmetatable({}, {
		__tostring = function()
			return "Stool"
		end,
		__index = super,
	})
	Stool.__index = Stool
	function Stool.new(...)
		local self = setmetatable({}, Stool)
		return self:constructor(...) or self
	end
	function Stool:constructor(...)
		super.constructor(self, ...)
	end
	function Stool:onStart()
		print(under(self.instance, {
			mood = self.attributes.Mood,
			weight = 1,
		}):open())
	end
	do
		-- (Flamework) Stool metadata
		Reflect.defineMetadata(Stool, "identifier", "server/stool@Stool")
		Reflect.defineMetadata(Stool, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Stool decorators
Reflect.decorate(Stool, "$c:components@Component", Component, { {
	tag = "Stool",
	attributes = {
		Mood = t.literalList({ "calm", "angry", "asleep" }),
		Height = t.optional(t.number),
	},
	instanceGuard = t.instanceIsA("Part"),
} })
return {
	Stool = Stool,
}
