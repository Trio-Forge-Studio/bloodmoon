-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `Symbol.iterator` and `Symbol.asyncIterator` are strings in Luau, `"@@iterator"` and `"@@asyncIterator"`. What goes through the
-- keys of a plain object comes to them then, where JavaScript passes over them. A class keeps its own in the class.
local held = {
	a = 1,
	[Symbol.iterator] = 2,
	[Symbol.asyncIterator] = 3,
}
local keys = {}
for key in pairs(held) do
	table.insert(keys, tostring(key))
end
table.sort(keys)
print("keys", table.concat(keys, " "))
local Bag
do
	Bag = setmetatable({}, {
		__tostring = function()
			return "Bag"
		end,
	})
	Bag.__index = Bag
	function Bag.new(...)
		local self = setmetatable({}, Bag)
		return self:constructor(...) or self
	end
	function Bag:constructor()
		self.size = 1
	end
	Bag[Symbol.iterator] = function(self)
		return TS.generator(function()
			coroutine.yield(self.size)
		end)
	end
end
local own = {}
for key in pairs(Bag.new()) do
	table.insert(own, tostring(key))
end
print("keys of an instance", table.concat(own, " "))
-- A copy has them in both.
local _object = table.clone(held)
setmetatable(_object, nil)
local copy = _object
print("copied", copy.a, copy[Symbol.iterator], copy[Symbol.asyncIterator])
return nil
