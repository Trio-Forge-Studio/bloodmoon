-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Where comments go when decorators leave.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
-- Before.
-- Between.
local First
do
	First = setmetatable({}, {
		__tostring = function()
			return "First"
		end,
	})
	First.__index = First
	function First.new(...)
		local self = setmetatable({}, First)
		return self:constructor(...) or self
	end
	function First:constructor()
		self.a = 1
	end
	do
		-- (Flamework) First metadata
		Reflect.defineMetadata(First, "identifier", "decorator_comments@First")
	end
end
-- (Flamework) First decorators
Reflect.decorate(First, "decorator_comments@On", On, { "a" })
-- (Flamework) First.a decorators
Reflect.decorate(First, "decorator_comments@On", On, {}, "a", false)
-- After.
-- Block.
local Second
do
	Second = setmetatable({}, {
		__tostring = function()
			return "Second"
		end,
	})
	Second.__index = Second
	function Second.new(...)
		local self = setmetatable({}, Second)
		return self:constructor(...) or self
	end
	function Second:constructor()
	end
	do
		-- (Flamework) Second metadata
		Reflect.defineMetadata(Second, "identifier", "decorator_comments@Second")
	end
end
-- (Flamework) Second decorators
Reflect.decorate(Second, "decorator_comments@On", On, { "b", "c" })
local Third
do
	Third = setmetatable({}, {
		__tostring = function()
			return "Third"
		end,
	})
	Third.__index = Third
	function Third.new(...)
		local self = setmetatable({}, Third)
		return self:constructor(...) or self
	end
	function Third:constructor()
		self.a = 1
	end
	do
		-- (Flamework) Third metadata
		Reflect.defineMetadata(Third, "identifier", "decorator_comments@Third")
	end
end
-- (Flamework) Third.a decorators
Reflect.decorate(Third, "decorator_comments@On", On, {}, "a", false)
print(1)
local Fourth
do
	Fourth = setmetatable({}, {
		__tostring = function()
			return "Fourth"
		end,
	})
	Fourth.__index = Fourth
	function Fourth.new(...)
		local self = setmetatable({}, Fourth)
		return self:constructor(...) or self
	end
	function Fourth:constructor()
	end
	do
		-- (Flamework) Fourth metadata
		Reflect.defineMetadata(Fourth, "identifier", "decorator_comments@Fourth")
	end
end
-- (Flamework) Fourth decorators
Reflect.decorate(Fourth, "decorator_comments@On", On, {})
local Fifth
do
	Fifth = setmetatable({}, {
		__tostring = function()
			return "Fifth"
		end,
	})
	Fifth.__index = Fifth
	function Fifth.new(...)
		local self = setmetatable({}, Fifth)
		return self:constructor(...) or self
	end
	function Fifth:constructor()
	end
	function Fifth:a()
	end
	do
		-- (Flamework) Fifth metadata
		Reflect.defineMetadata(Fifth, "identifier", "decorator_comments@Fifth")
	end
end
-- (Flamework) Fifth decorators
Reflect.decorate(Fifth, "decorator_comments@On", On, {})
Reflect.decorate(Fifth, "decorator_comments@On", On, {})
print(First.new().a)
return {
	First = First,
}
