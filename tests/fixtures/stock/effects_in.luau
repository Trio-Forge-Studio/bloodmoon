-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The left side of `in` runs before the right one. In Luau's `right[left]` it is the other way round.
local step = function(name, value)
	print("step", name)
	return value
end
local fruit = {
	apple = 1,
}
print(step("right", fruit)[step("left", "apple")] ~= nil)
print(fruit[step("left", "pear")] ~= nil, step("right", fruit).apple ~= nil)
-- The right side changes what the left one is.
local key = "apple"
local turned = function()
	key = "pear"
	return fruit
end
print(turned()[key] ~= nil, key)
-- The left side changes what the right one is.
local box = {
	held = fruit,
}
local emptied = function()
	box.held = {
		pear = 2,
	}
	return "apple"
end
print(box.held[emptied()] ~= nil)
local held = fruit
local swapped = function()
	held = {
		pear = 3,
	}
	return "apple"
end
print(held[swapped()] ~= nil)
-- Where a statement comes first, and in a condition.
local at = 0
local list = { 4, 5 }
local _original = at
at += 1
local _exp = list[_original] ~= nil
local _original_1 = at
at += 1
local _exp_1 = list[_original_1] ~= nil
local _original_2 = at
at += 1
print(_exp, _exp_1, list[_original_2] ~= nil, at)
print(at > 9 and step("never", fruit)[step("never", "apple")] ~= nil)
if at == 3 and step("right", fruit)[step("left", "apple")] ~= nil then
	print("there")
end
while step("numbers", {
	["3"] = 1,
	["4"] = 1,
})[step("turn", `{at}`)] ~= nil do
	at += 1
end
print(at)
-- Each call of `math.random` moves on what the next one gives.
local boxes = { {
	[0] = "none",
}, {
	[1] = "one",
} }
print(boxes[math.random(1) + 1][math.random(1)] ~= nil)
-- Nobody can see the order of these.
local name = "pear"
print(fruit[name] ~= nil, fruit[`ap{"ple"}`] ~= nil, box.held[name] ~= nil)
local wanted = {
	name = "pear",
	at = 2,
}
print(box.held[wanted.name] ~= nil, box.held[key] ~= nil, held[`{wanted.name}`] ~= nil, ({
	[2] = "two",
})[(bit32.band(wanted.at, 2))] ~= nil)
return nil
