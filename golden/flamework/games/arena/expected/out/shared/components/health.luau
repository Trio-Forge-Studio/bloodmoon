-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local SYMBOL_ATTRIBUTE_SETTER = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out", "baseComponent").SYMBOL_ATTRIBUTE_SETTER
local _components = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out")
local BaseComponent = _components.BaseComponent
local Component = _components.Component
local Emitter = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util", "signal").Emitter
local Health
do
	local super = BaseComponent
	Health = setmetatable({}, {
		__tostring = function()
			return "Health"
		end,
		__index = super,
	})
	Health.__index = Health
	function Health.new(...)
		local self = setmetatable({}, Health)
		return self:constructor(...) or self
	end
	function Health:constructor(...)
		super.constructor(self, ...)
		self.died = Emitter.new()
	end
	function Health:onStart()
		self:onAttributeChanged("health", function(now, old)
			if now <= 0 and old > 0 then
				self.died:fire()
			end
		end)
	end
	function Health:damage(amount)
		self[SYMBOL_ATTRIBUTE_SETTER](self, "health", math.max(0, self.attributes.health - amount))
		self[SYMBOL_ATTRIBUTE_SETTER](self, "health", self.attributes.health - 0)
	end
	do
		-- (Flamework) Health metadata
		Reflect.defineMetadata(Health, "identifier", "shared/components/health@Health")
		Reflect.defineMetadata(Health, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Health decorators
Reflect.decorate(Health, "$c:components@Component", Component, { {
	tag = "Health",
	defaults = {
		health = 100,
		maxHealth = 100,
	},
	attributes = {
		health = t.number,
		maxHealth = t.number,
		team = t.optional(t.literal("red", "blue")),
		tint = t.optional(t.Color3),
	},
	instanceGuard = t.instanceIsA("Model"),
} })
return {
	Health = Health,
}
