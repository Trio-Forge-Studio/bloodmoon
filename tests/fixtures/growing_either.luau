-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A variable that begins as `[]` and is given a list of one kind or another.
local function once()
	local list = {}
	list = if more then { 1 } else { "a" }
	print(tostring(list[1]) .. "x")
	return list
end
local function each()
	local list = {}
	while again() do
		list = lists()
		local _value = list[1]
		if _value ~= 0 and _value == _value and _value ~= "" and _value then
			print(`first {list[1]}`)
		end
	end
end
local function pair()
	local list = {}
	list = if more then { 1, "a" } else { true }
	for _, item in list do
		print(item)
	end
	return #list
end
return {
	once = once,
	each = each,
	pair = pair,
}
