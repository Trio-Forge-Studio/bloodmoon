-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Animal
do
	Animal = {}
	function Animal:constructor(name)
		self.name = name
	end
end
local Dog
do
	local super = Animal
	Dog = setmetatable({}, {
		__tostring = function()
			return "Dog"
		end,
		__index = super,
	})
	Dog.__index = Dog
	function Dog.new(...)
		local self = setmetatable({}, Dog)
		return self:constructor(...) or self
	end
	function Dog:constructor(...)
		super.constructor(self, ...)
	end
	function Dog:bark()
		return `{self.name} barks`
	end
end
local Puppy
do
	local super = Dog
	Puppy = setmetatable({}, {
		__tostring = function()
			return "Puppy"
		end,
		__index = super,
	})
	Puppy.__index = Puppy
	function Puppy.new(...)
		local self = setmetatable({}, Puppy)
		return self:constructor(...) or self
	end
	function Puppy:constructor(...)
		super.constructor(self, ...)
		self.size = 1
	end
end
local Cat
do
	local super = Animal
	Cat = setmetatable({}, {
		__tostring = function()
			return "Cat"
		end,
		__index = super,
	})
	Cat.__index = Cat
	function Cat.new(...)
		local self = setmetatable({}, Cat)
		return self:constructor(...) or self
	end
	function Cat:constructor(...)
		super.constructor(self, ...)
		self.lives = 9
	end
end
local Crate
do
	Crate = setmetatable({}, {
		__tostring = function()
			return "Crate"
		end,
	})
	Crate.__index = Crate
	function Crate.new(...)
		local self = setmetatable({}, Crate)
		return self:constructor(...) or self
	end
	function Crate:constructor(held)
		self.held = held
	end
end
local function describe(value)
	if TS.instanceof(value, Puppy) then
		return `puppy {value.size}`
	end
	if TS.instanceof(value, Dog) then
		return value:bark()
	end
	if not (TS.instanceof(value, Animal)) then
		return "no animal"
	end
	return value.name
end
local function lives(animal)
	if TS.instanceof(animal, Dog) then
		return 1
	end
	return if animal then animal.lives else 0
end
local function named(value)
	return if TS.instanceof(value, Dog) then value:bark() else value.name
end
local function open(value)
	return if TS.instanceof(value, Crate) then value.held else value
end
local function same(kind, value)
	if TS.instanceof(value.pet, kind) and TS.instanceof(value.pet, Cat) then
		return value.pet.lives
	end
	return TS.instanceof(value.pet, kind)
end
local calls = 0
local function fresh()
	calls += 1
	return Puppy.new(`p{calls}`)
end
local pets = { Dog.new("Rex"), Puppy.new("Bit"), Cat.new("Tom") }
for _, pet in pets do
	print(describe(pet), named(pet), same(Cat, {
		pet = pet,
	}), same(Dog, {
		pet = pet,
	}))
end
print(describe(1), describe(nil), describe({
	name = "x",
}))
print(lives(nil), lives(Cat.new("a")), lives(Dog.new("b")))
print(open("a"), open(Crate.new("b")))
print(TS.instanceof(fresh(), Dog), TS.instanceof(fresh(), (if calls > 1 then Puppy else Dog)), calls)
return nil
