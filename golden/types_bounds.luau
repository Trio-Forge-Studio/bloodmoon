-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Type parameters bounded by a union narrow as that union.
local function area(shape)
	if shape.kind == "circle" then
		return shape.radius * shape.radius * 3
	end
	local same = shape
	return if same.kind == "square" then shape.side * shape.side else 0
end
local function pick(shape)
	local _exp = shape.kind
	repeat
		if _exp == "circle" then
			return `circle {shape.radius}`
		end
		if _exp == "square" then
			return `square {shape.side}`
		end
	until true
end
local function length(text)
	if text ~= "" and text then
		return #text
	end
	return if text == nil then -1 else 0
end
local function maybe(text)
	local _result = text
	if _result ~= nil then
		_result = #_result
	end
	return _result
end
local function text(value)
	local wide = value
	if type(value) == "string" then
		return string.upper(value)
	end
	return `{wide}` .. tostring(value)
end
local function all(value)
	if type(value) == "number" then
		return value + 1
	end
	local n = 0
	for _, item in value do
		n += #item
	end
	return n
end
local Dog
do
	Dog = setmetatable({}, {
		__tostring = function()
			return "Dog"
		end,
	})
	Dog.__index = Dog
	function Dog.new(...)
		local self = setmetatable({}, Dog)
		return self:constructor(...) or self
	end
	function Dog:constructor()
	end
	function Dog:bark()
		return "woof"
	end
end
local Cat
do
	Cat = setmetatable({}, {
		__tostring = function()
			return "Cat"
		end,
	})
	Cat.__index = Cat
	function Cat.new(...)
		local self = setmetatable({}, Cat)
		return self:constructor(...) or self
	end
	function Cat:constructor()
	end
	function Cat:meow()
		return "meow"
	end
end
local function speak(animal)
	if TS.instanceof(animal, Dog) then
		return animal:bark()
	end
	return animal:meow()
end
local function call(run)
	local _result = run
	if _result ~= nil then
		_result = _result()
	end
	local _condition = _result
	if _condition == nil then
		_condition = "none"
	end
	return _condition
end
print(area({
	kind = "circle",
	radius = 2,
}), area({
	kind = "square",
	side = 2,
}), pick({
	kind = "square",
	side = 3,
}))
print(length("abc"), length(nil), length(""), (maybe("ab")), (maybe(nil)), text("a"), text(1))
print(all(1), all({ "ab", "c" }), speak(Dog.new()), speak(Cat.new()), call(function()
	return "ran"
end), call(nil))
return nil
