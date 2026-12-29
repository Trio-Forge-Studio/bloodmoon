-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
local values = {}
return {
	values = values,
}
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in values do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
print(_size)
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local value = 123
return {
	value = value,
}
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function values()
	return 1, 2
end
return {
	values = values,
}
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
local a, b = values()
return {
	a = a,
	b = b,
}
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local value = TS.Promise.resolve(1)
return {
	value = value,
}
