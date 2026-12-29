-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Writes to a component's attributes, which its library must hear of.
local SYMBOL_ATTRIBUTE_SETTER = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out", "baseComponent").SYMBOL_ATTRIBUTE_SETTER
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
		self.other = {
			health = 1,
		}
	end
	function Enemy:act(more, yes)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", 10)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health + 5)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health - (2 - 1))
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health * (2 + 1))
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health * 2 * 3)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health / (2 * 3))
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health + 2 * 3)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health ^ 2)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health + (if yes then 1 else 2))
		self[SYMBOL_ATTRIBUTE_SETTER]("health", bit32.bor(self.attributes.health, 1 + 2))
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health % -1)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health + 1)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", bit32.lshift(self.attributes.health, 2))
		self[SYMBOL_ATTRIBUTE_SETTER]("on", self.attributes.on or yes and not yes)
		self[SYMBOL_ATTRIBUTE_SETTER]("on", self.attributes.on and (yes or not yes))
		local _fn = self[SYMBOL_ATTRIBUTE_SETTER]
		local _condition = self.attributes.team
		if _condition == nil then
			_condition = (if yes then "a" else "b")
		end
		_fn("team", _condition)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health + 1, true)
		self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health + 1)
		print(self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health - 1, true), -self.attributes.health, self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health - 1))
		self[SYMBOL_ATTRIBUTE_SETTER]("team", "red")
		local _fn_1 = more[SYMBOL_ATTRIBUTE_SETTER]
		local _exp = more.attributes
		_exp.health = 3
		_fn_1("health", _exp.health)
		self.other.health = 4
		self.other.health += 1
		self.attributes.health = 5
		if (self[SYMBOL_ATTRIBUTE_SETTER]("on", yes)) then
			print((self[SYMBOL_ATTRIBUTE_SETTER]("health", self.attributes.health + 1)) + 1)
		end
	end
end
Enemy.new():act(Enemy.new(), true)
return nil
