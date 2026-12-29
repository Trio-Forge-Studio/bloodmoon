-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A class with a method `then` is a promise for TypeScript, and a class can extend one of several.
local Base
do
	Base = setmetatable({}, {
		__tostring = function()
			return "Base"
		end,
	})
	Base.__index = Base
	function Base.new(...)
		local self = setmetatable({}, Base)
		return self:constructor(...) or self
	end
	function Base:constructor()
		self.x = 1
	end
end
local Other
do
	Other = setmetatable({}, {
		__tostring = function()
			return "Other"
		end,
	})
	Other.__index = Other
	function Other.new(...)
		local self = setmetatable({}, Other)
		return self:constructor(...) or self
	end
	function Other:constructor()
		self.name = "other"
	end
end
local Later
do
	Later = setmetatable({}, {
		__tostring = function()
			return "Later"
		end,
	})
	Later.__index = Later
	function Later.new(...)
		local self = setmetatable({}, Later)
		return self:constructor(...) or self
	end
	function Later:constructor()
	end
	Later["then"] = function(self, done)
		done(1)
	end
end
local waits = TS.async(function(later)
	local got = TS.await(later)
	return got + 1
end)
local kept = TS.async(function(later)
	local got = TS.await(later)
	return type(got) == "number"
end)
local either = Base
local Third
do
	local super = either
	Third = setmetatable({}, {
		__tostring = function()
			return "Third"
		end,
		__index = super,
	})
	Third.__index = Third
	function Third.new(...)
		local self = setmetatable({}, Third)
		return self:constructor(...) or self
	end
	function Third:constructor(...)
		super.constructor(self, ...)
		self.own = 3
	end
end
local pair = { "a", 1 }
local one = pair[1]
local nested = {
	list = { 1, 2 },
}
local function run(numbers)
	for _, i in numbers do
		print(i)
	end
	print(Third.new().own, one, nested.list[2], pair[2])
end
return {
	run = run,
}
