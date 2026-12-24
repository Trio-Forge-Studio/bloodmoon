-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local _src = TS.import(script, game:GetService("ReplicatedStorage"), "common")
local clampTo = _src.clampTo
local START = _src.START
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
	function Counter:constructor()
		self.count = START
		self.side = 5
	end
	function Counter:add(by)
		if by == nil then
			by = 1
		end
		self.count = clampTo(self.count + by)
		return self
	end
end
return {
	Counter = Counter,
}
