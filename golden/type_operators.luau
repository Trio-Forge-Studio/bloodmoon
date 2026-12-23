-- Compiled with roblox-ts v3.0.0-dev-d850993
local part = {
	name = "a",
	size = 1,
	order = { 1, 2 },
}
local function read(key)
	return part[key]
end
local key = "size"
print(part[key] + 1, #read("name"), read("size") + 1)
local getters = {
	get_name = function()
		return part.name
	end,
	get_size = function()
		return part.size
	end,
}
print(string.upper(getters.get_name()), getters.get_size() - 1)
local rest = { "b", 2 }
print(#rest[1], rest[2] * 2)
local frozen = part
if frozen.order then
	for _, n in frozen.order do
		print(n)
	end
	print(frozen.order[1])
end
local _value = frozen.tag
if _value ~= "" and _value then
	print(#frozen.tag)
end
local function filled(box)
	return box.value ~= nil
end
local box = {
	value = "x",
}
if filled(box) then
	print(#box.value)
end
local json = {
	a = { 1, "b", {
		c = 2,
	} },
}
print(type(json) == "string")
local pair = { 1 }
local _exp = pair[1]
local _condition = pair[2]
if _condition == nil then
	_condition = "none"
end
print(_exp, _condition)
return nil
