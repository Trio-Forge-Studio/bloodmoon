-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `{}` for a mapped type that waits for its keys, when each member is optional.
local function mapAll(object, change)
	local result = {}
	for key, value in object do
		result[key] = change(value, key)
	end
	return result
end
local function sums(value)
	local seen = {}
	local marks = {}
	for key in pairs(value) do
		marks[key] = seen[key] == nil
	end
	return marks
end
return {
	mapAll = mapAll,
	sums = sums,
}
