-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A type parameter bound by an enum, as the index of an array.
local Foo
do
	local _inverse = {}
	Foo = setmetatable({}, {
		__index = _inverse,
	})
	Foo.A = 0
	_inverse[0] = "A"
	Foo.B = 1
	_inverse[1] = "B"
	Foo.C = 2
	_inverse[2] = "C"
end
local One
do
	local _inverse = {}
	One = setmetatable({}, {
		__index = _inverse,
	})
	One.A = 0
	_inverse[0] = "A"
end
local Name = {
	A = "a",
}
local function write(v, list)
	list[v + 1] = 3
	local held = list[v + 1]
	return held
end
local function one(v, list)
	list[v + 1] = "one"
	return list[v + 1]
end
local function auto(v)
	local list = {}
	list[v + 1] = 3
	return list
end
local function byText(v, held)
	held[v] = 1
	return held[v]
end
local numbers = { 1, 2, 3 }
print(write(Foo.B, numbers), one(One.A, { "x" }), #auto(Foo.A), byText(Name.A, {}))
print(numbers[Foo.C + 1], numbers)
return nil
