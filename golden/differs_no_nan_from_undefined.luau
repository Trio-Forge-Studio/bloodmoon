-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A sum with `undefined` is an error in Luau, and NaN in JavaScript. So is joining it to a text, where
-- JavaScript writes the word.
local list = { 1, 2, 3 }
local record = {
	a = 1,
}
local here, sum = pcall(function()
	return list[3] + 1
end)
print(here, sum)
local added = pcall(function()
	return list[10] + 1
end)
print("list[9] + 1 ends:", added)
local negated = pcall(function()
	return -record.b
end)
print("-record.b ends:", negated)
local counted = pcall(function()
	record.c += 1
end)
print("record.c += 1 ends:", counted)
local texts = { "a" }
local joined = pcall(function()
	return texts[10] .. "b"
end)
print('texts[9] + "b" ends:', joined)
local _condition = list[10]
if _condition == nil then
	_condition = 0
end
print(_condition + 1, record.a + 1)
local _condition_1 = texts[10]
if _condition_1 == nil then
	_condition_1 = ""
end
print(_condition_1 .. "b")
return nil
