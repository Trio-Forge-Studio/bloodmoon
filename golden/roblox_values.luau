-- Compiled with roblox-ts v3.0.0-dev-d850993
local function show(value)
	if typeof(value) == "Vector3" then
		return value.X + value.Y
	end
	if typeof(value) == "Instance" then
		return value.Name
	end
	if type(value) == "string" then
		return #value
	end
	if type(value) == "table" then
		return (next(value))
	end
	if type(value) == "function" then
		return value
	end
	return typeof(value)
end
local function sum(limit)
	local total = 0
	for i = 1, limit do
		total += i
	end
	for i = limit, 1, -2 do
		total -= i
	end
	return total
end
local function pressed(input)
	return input.KeyCode == Enum.KeyCode.E
end
local function kind(material)
	local _exp = material
	repeat
		local _caseValue = Enum.Material.Wood
		if _exp == _caseValue then
			return "wood"
		end
		local _caseValue_1 = Enum.Material.Neon
		if _exp == _caseValue_1 then
			return "neon"
		end
		return material.Name
	until true
end
for _, item in Enum.KeyCode:GetEnumItems() do
	print(item.Name, item.Value)
end
local ok, result = pcall(function()
	return 1 + 1
end)
if ok then
	print(result)
end
local found = string.find("abc", "b")
print(found, os.clock(), utf8.char(65), bit32.band(6, 3))
return {
	show = show,
	sum = sum,
	pressed = pressed,
	kind = kind,
}
