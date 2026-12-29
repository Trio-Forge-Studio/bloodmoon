-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Assignments to a variable without a type, used as a value: what is written is not `any`.
local out
out = 1
out = out
local chained = out
out = "x"
print(out)
out = 2
if out then
	print(out)
end
local later = function(x)
	out = x
	return out
end
local list = {}
local fill = function()
	list = { 1 }
	return list
end
local maybe
if maybe == nil then
	maybe = 1
end
local _exp = maybe
maybe = 2
print(_exp, maybe + 1)
local either
if not (either ~= 0 and either == either and either ~= "" and either) then
	either = 1
end
print(either)
local both
if both ~= 0 and both == both and both ~= "" and both then
	both = 1
end
print(both)
-- Written by a pattern, where it is the only one in a list.
local single
single = 1
single = "a"
print(single)
local part
local other = 0
local _binding = {
	part = 1,
	other = 2,
}
part = _binding.part
other = _binding.other
local _binding_1 = { "b" }
part = _binding_1[1]
other = 3
print(part, other)
return {
	chained = chained,
	later = later,
	fill = fill,
}
