-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `indexOf` and `includes` with a second argument, where the search begins.
local list = { 1, 2, 3, 1, 2 }
print("written:", (table.find(list, 1, 1) or 0) - 1, (table.find(list, 1, 2) or 0) - 1, (table.find(list, 1, 5) or 0) - 1, table.find(list, 3, 3) ~= nil, table.find(list, 3, 4) ~= nil)
print("from the end:", (table.find(list, 2, 0) or 0) - 1, (table.find(list, 3, -1) or 0) - 1, (table.find(list, 1, -4) or 0) - 1, (table.find(list, 1, -8) or 0) - 1, table.find(list, 1, 0) ~= nil)
print("beyond:", (table.find(list, 1, 6) or 0) - 1, (table.find(list, 1, 7) or 0) - 1, (table.find(list, 1, 1e+21) or 0) - 1, table.find(list, 2, 1e+21) ~= nil, (table.find(list, 1, -1e+21) or 0) - 1)
print("nothing:", (table.find(list, 1, nil + 1) or 0) - 1, table.find(list, 2, nil + 1) ~= nil)
local starts = { 0, 1, 4, 5, 6, 2147483647, 2147483648, 1e21, math.huge, 0 / 0, 1.5, -0.5, -1, -1.5, -2, -5, -6, -1e21, -math.huge }
for _, start in starts do
	print((table.find(list, 1, start + 1) or 0) - 1, (table.find(list, 2, start + 1) or 0) - 1, table.find(list, 3, start + 1) ~= nil)
end
local maybe = function(start)
	return (table.find(list, 2, start + 1) or 0) - 1
end
print("maybe:", maybe(), maybe(nil), maybe(2), maybe(-1))
local after = function(start)
	return (table.find(list, 1, start + 2) or 0) - 1
end
print("worked out:", after(-1), after(0), after(3), after(-3))
local asked = function(name, value)
	print(name)
	return value
end
local fresh = function()
	print("list")
	return { 3, 4 }
end
print("in order:", (table.find(fresh(), asked("value", 4), asked("start", -1) + 1) or 0) - 1)
local empty = {}
print("empty:", (table.find(empty, 1, 0) or 0) - 1, table.find(empty, 1, 1) ~= nil, (table.find(empty, 1, starts[1] + 1) or 0) - 1)
local at = function(...)
	local values = { ... }
	return values
end
local _spread0, _spread1 = unpack(at(1))
local _exp = (table.find(list, _spread0, _spread1 + 1) or 0) - 1
local _spread0_1, _spread1_1 = unpack(at(1, 1))
local _exp_1 = (table.find(list, _spread0_1, _spread1_1 + 1) or 0) - 1
local _spread0_2, _spread1_2 = unpack(at(1, -1))
print("spread:", _exp, _exp_1, (table.find(list, _spread0_2, _spread1_2 + 1) or 0) - 1)
local count = 0
do
	local i = (table.find(list, 2) or 0) - 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i = (table.find(list, 2, i + 2) or 0) - 1
		else
			_shouldIncrement = true
		end
		if not (i ~= -1) then
			break
		end
		count += 1
	end
end
print("each of them:", count)
return nil
