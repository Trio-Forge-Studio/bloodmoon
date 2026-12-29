-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The names that a loop over a map declares in its head may be those of Luau's globals.
local kinds = {
	a = { {
		id = 1,
	}, {
		id = 2,
	} },
}
local pairs2 = {
	p = { 3, 4 },
}
local function find(id)
	for type_1, next_1 in kinds do
		local _arg0 = function(e)
			return e.id == id
		end
		-- ▼ ReadonlyArray.find ▼
		local _result
		for _i, _v in next_1 do
			if _arg0(_v, _i - 1, next_1) == true then
				_result = _v
				break
			end
		end
		-- ▲ ReadonlyArray.find ▲
		local found = _result
		if found then
			return `{type_1} {found.id}`
		end
	end
	return "none"
end
local function sum()
	local total = 0
	for error_1, _binding in pairs2 do
		local a = _binding[1]
		local b = _binding[2]
		total += #error_1 + a + b
	end
	return total
end
print(find(2), find(3), sum())
return {
	find = find,
	sum = sum,
}
