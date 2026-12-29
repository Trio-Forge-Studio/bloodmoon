-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The left side of `in` runs before the right one. In Luau's `right[left]` it is the other way round.
local step = function(name, value)
	print("step", name)
	return value
end
local fruit = {
	apple = 1,
}
local _key = step("left", "apple")
print(step("right", fruit)[_key] ~= nil)
print(fruit[step("left", "pear")] ~= nil, step("right", fruit).apple ~= nil)
-- The right side changes what the left one is.
local key = "apple"
local turned = function()
	key = "pear"
	return fruit
end
local _key_1 = key
print(turned()[_key_1] ~= nil, key)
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
local _key_2 = emptied()
print(box.held[_key_2] ~= nil)
local held = fruit
local swapped = function()
	held = {
		pear = 3,
	}
	return "apple"
end
local _key_3 = swapped()
print(held[_key_3] ~= nil)
-- Where a statement comes first, and in a condition.
local at = 0
local list = { 4, 5 }
local _original = at
at += 1
local _exp = list[_original + 1] ~= nil
local _original_1 = at
at += 1
local _exp_1 = list[_original_1 + 1] ~= nil
local _original_2 = at
at += 1
print(_exp, _exp_1, list[_original_2 + 1] ~= nil, at)
local _condition = at > 9
if _condition then
	local _key_4 = step("never", "apple")
	_condition = step("never", fruit)[_key_4] ~= nil
end
print(_condition)
local _condition_1 = at == 3
if _condition_1 then
	local _key_4 = step("left", "apple")
	_condition_1 = step("right", fruit)[_key_4] ~= nil
end
if _condition_1 then
	print("there")
end
while true do
	local _key_4 = step("turn", `{at}`)
	if not (step("numbers", {
		["3"] = 1,
		["4"] = 1,
	})[_key_4] ~= nil) then
		break
	end
	at += 1
end
print(at)
-- Each call of `math.random` moves on what the next one gives.
local boxes = { {
	[0] = "none",
}, {
	[1] = "one",
} }
local _key_4 = math.random(1)
print(boxes[math.random(1) + 1][_key_4] ~= nil)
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
