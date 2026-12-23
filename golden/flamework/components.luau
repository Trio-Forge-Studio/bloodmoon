-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Components: attributes, instance guards and attribute writes.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local SYMBOL_ATTRIBUTE_SETTER = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out", "baseComponent").SYMBOL_ATTRIBUTE_SETTER
local _components = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out")
local BaseComponent = _components.BaseComponent
local Component = _components.Component
local Enemy
do
	local super = BaseComponent
	Enemy = setmetatable({}, {
		__tostring = function()
			return "Enemy"
		end,
		__index = super,
	})
	Enemy.__index = Enemy
	function Enemy.new(...)
		local self = setmetatable({}, Enemy)
		return self:constructor(...) or self
	end
	function Enemy:constructor(...)
		super.constructor(self, ...)
	end
	function Enemy:onStart()
		self[SYMBOL_ATTRIBUTE_SETTER](self, "health", 10)
		self[SYMBOL_ATTRIBUTE_SETTER](self, "health", self.attributes.health + 5)
		self[SYMBOL_ATTRIBUTE_SETTER](self, "health", self.attributes.health + 1, true)
		print(self[SYMBOL_ATTRIBUTE_SETTER](self, "health", self.attributes.health - 1, true))
		self[SYMBOL_ATTRIBUTE_SETTER](self, "team", "red")
		self[SYMBOL_ATTRIBUTE_SETTER](self, "team", nil)
	end
	do
		-- (Flamework) Enemy metadata
		Reflect.defineMetadata(Enemy, "identifier", "components@Enemy")
		Reflect.defineMetadata(Enemy, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Enemy decorators
Reflect.decorate(Enemy, "$c:components@Component", Component, { {
	tag = "Enemy",
	defaults = {
		health = 100,
	},
	attributes = {
		health = t.number,
		team = t.optional(t.string),
	},
	instanceGuard = t.intersection(t.instanceIsA("Model"), t.children({
		Head = t.instanceIsA("Part"),
	})),
} })
local Boss
do
	local super = Enemy
	Boss = setmetatable({}, {
		__tostring = function()
			return "Boss"
		end,
		__index = super,
	})
	Boss.__index = Boss
	function Boss.new(...)
		local self = setmetatable({}, Boss)
		return self:constructor(...) or self
	end
	function Boss:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Boss metadata
		Reflect.defineMetadata(Boss, "identifier", "components@Boss")
	end
end
-- (Flamework) Boss decorators
Reflect.decorate(Boss, "$c:components@Component", Component, { {
	attributes = {},
} })
local function find(components, instance)
	return components:getComponent(instance, "components@Enemy")
end
return {
	find = find,
	Enemy = Enemy,
	Boss = Boss,
}
