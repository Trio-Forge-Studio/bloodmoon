-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- How much a counter moves by.
local step = 1
exports.pace = step
local function setStep(by)
	exports.pace = by
end
--[[
	Counts.

	```ts
	new Counter(1).add();
	```
]]
local Counter
do
	Counter = setmetatable({}, {
		__tostring = function()
			return "Counter"
		end,
	})
	Counter.__index = Counter
	function Counter.new(...)
		local self = setmetatable({}, Counter)
		return self:constructor(...) or self
	end
	function Counter:constructor(from, owner)
		if owner == nil then
			owner = "nobody"
		end
		self.owner = owner
		self.listeners = {}
		self.count = from
		Counter.made += 1
	end
	function Counter:add(by)
		if by == nil then
			by = step
		end
		local before = self.count
		self.count += by
		local _exp = self.listeners
		local _arg0 = function(listener)
			return listener(self.count, before)
		end
		for _k, _v in _exp do
			_arg0(_v, _k - 1, _exp)
		end
		return self.count
	end
	function Counter:connect(listener)
		table.insert(self.listeners, listener)
		return function()
			self.count = 0
		end
	end
	function Counter:limit(limits)
		self.limits = limits
		return self
	end
	function Counter:clamp(value)
		local _result = self.limits
		if _result ~= nil then
			_result = _result.low
		end
		local _condition = _result
		if _condition == nil then
			_condition = 0
		end
		local _result_1 = self.limits
		if _result_1 ~= nil then
			_result_1 = _result_1.high
		end
		local _condition_1 = _result_1
		if _condition_1 == nil then
			_condition_1 = value
		end
		return math.clamp(value, _condition, _condition_1)
	end
	function Counter:total()
		return Counter.made
	end
	Counter.NAME = "counter"
	Counter.made = 0
end
exports.setStep = setStep
exports.step = step
exports.default = Counter
return exports
