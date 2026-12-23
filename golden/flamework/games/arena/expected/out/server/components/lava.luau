-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local SYMBOL_ATTRIBUTE_SETTER = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out", "baseComponent").SYMBOL_ATTRIBUTE_SETTER
local _components = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out")
local BaseComponent = _components.BaseComponent
local Component = _components.Component
local Health = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "components", "health").Health
local Lava
do
	local super = BaseComponent
	Lava = setmetatable({}, {
		__tostring = function()
			return "Lava"
		end,
		__index = super,
	})
	Lava.__index = Lava
	function Lava.new(...)
		local self = setmetatable({}, Lava)
		return self:constructor(...) or self
	end
	function Lava:constructor(components)
		super.constructor(self)
		self.components = components
	end
	function Lava:onStart()
		print(self.instance.Touched:Connect(function(part)
			local model = part:FindFirstAncestorOfClass("Model")
			if model then
				local _result = self.components:getComponent(model, "shared/components/health@Health")
				if _result ~= nil then
					_result:damage(self.attributes.damage)
				end
			end
		end))
	end
	do
		-- (Flamework) Lava metadata
		Reflect.defineMetadata(Lava, "identifier", "server/components/lava@Lava")
		Reflect.defineMetadata(Lava, "flamework:parameters", { "$c:components@Components" })
		Reflect.defineMetadata(Lava, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) Lava decorators
Reflect.decorate(Lava, "$c:components@Component", Component, { {
	tag = "Lava",
	attributes = {
		damage = t.number,
	},
	instanceGuard = t.instanceIsA("BasePart"),
} })
local Boss
do
	local super = Health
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
	function Boss:next()
		self[SYMBOL_ATTRIBUTE_SETTER](self, "phase", self.attributes.phase + 1, true)
		return self.instance.Weapon.Name
	end
	do
		-- (Flamework) Boss metadata
		Reflect.defineMetadata(Boss, "identifier", "server/components/lava@Boss")
	end
end
-- (Flamework) Boss decorators
Reflect.decorate(Boss, "$c:components@Component", Component, { {
	tag = "Boss",
	attributes = {
		phase = t.number,
	},
	instanceGuard = t.intersection(t.instanceIsA("Model"), t.children({
		Humanoid = t.instanceIsA("Humanoid"),
		Parts = t.intersection(t.instanceIsA("Folder"), t.children({
			Head = t.optional(t.instanceIsA("BasePart")),
		})),
		Weapon = t.instanceIsA("Tool"),
	})),
} })
return {
	Lava = Lava,
	Boss = Boss,
}
