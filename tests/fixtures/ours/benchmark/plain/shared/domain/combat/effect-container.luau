-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local createEffect = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "domain", "combat", "status-effect").createEffect
-- The status effects on one creature: stacking, ticking, expiry, and what they add up to.
local EffectContainer
do
	EffectContainer = setmetatable({}, {
		__tostring = function()
			return "EffectContainer"
		end,
	})
	EffectContainer.__index = EffectContainer
	function EffectContainer.new(...)
		local self = setmetatable({}, EffectContainer)
		return self:constructor(...) or self
	end
	function EffectContainer:constructor(target, resistances)
		if resistances == nil then
			resistances = {}
		end
		self.target = target
		self.resistances = resistances
		self.effects = {}
		self.version = 0
	end
	function EffectContainer:apply(name, source)
		local _condition = self.resistances[name]
		if _condition == nil then
			_condition = 0
		end
		local resisted = _condition
		if resisted >= 1 then
			return false
		end
		local existing = self.effects[name]
		if existing then
			existing:addStack()
		else
			local effect = createEffect(name, source)
			effect.remaining *= 1 - resisted
			self.effects[name] = effect
		end
		self.version += 1
		return true
	end
	function EffectContainer:update(dt)
		local expired = {}
		for name, effect in self.effects do
			if not effect:update(self.target, dt) then
				table.insert(expired, name)
			end
		end
		for _, name in expired do
			self.effects[name] = nil
		end
		if not (#expired == 0) then
			self.version += 1
		end
	end
	function EffectContainer:remove(name)
		local _exp = self.effects
		-- ▼ Map.delete ▼
		local _valueExisted = _exp[name] ~= nil
		_exp[name] = nil
		-- ▲ Map.delete ▲
		if _valueExisted then
			self.version += 1
		end
	end
	function EffectContainer:cleanse()
		local removed = 0
		for name, effect in self.effects do
			if effect:isHarmful() then
				self.effects[name] = nil
				removed += 1
			end
		end
		if removed > 0 then
			self.version += 1
		end
		return removed
	end
	function EffectContainer:clear()
		if next(self.effects) == nil then
			return nil
		end
		table.clear(self.effects)
		self.version += 1
	end
	function EffectContainer:has(name)
		return self.effects[name] ~= nil
	end
	function EffectContainer:speedMultiplier()
		local multiplier = 1
		for _, effect in self.effects do
			multiplier *= effect:speedMultiplier()
		end
		return multiplier
	end
	function EffectContainer:preventsActions()
		for _, effect in self.effects do
			if effect:preventsActions() then
				return true
			end
		end
		return false
	end
	function EffectContainer:absorb(amount)
		local left = amount
		for _, effect in self.effects do
			if left <= 0 then
				break
			end
			left = effect:absorb(left)
		end
		return left
	end
	function EffectContainer:currentVersion()
		return self.version
	end
	function EffectContainer:snapshot()
		local list = {}
		for _, effect in self.effects do
			table.insert(list, effect:info())
		end
		TS.sort(list, function(a, b)
			return a.name < b.name
		end)
		return list
	end
end
return {
	EffectContainer = EffectContainer,
}
