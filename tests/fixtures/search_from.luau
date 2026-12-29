-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `indexOf` and `includes` with a second argument, where the search begins.
local list = { 1, 2, 3, 1, 2 }
print("written:", (table.find(list, 1, 1) or 0) - 1, (table.find(list, 1, 2) or 0) - 1, (table.find(list, 1, 5) or 0) - 1, table.find(list, 3, 3) ~= nil, table.find(list, 3, 4) ~= nil)
print("from the end:", (table.find(list, 2, math.max(1, #list)) or 0) - 1, (table.find(list, 3, math.max(1, #list - 1)) or 0) - 1, (table.find(list, 1, math.max(1, #list - 4)) or 0) - 1, (table.find(list, 1, math.max(1, #list - 8)) or 0) - 1, table.find(list, 1, math.max(1, #list)) ~= nil)
print("beyond:", (table.find(list, 1, 6) or 0) - 1, (table.find(list, 1, 7) or 0) - 1, (table.find(list, 1, #list + 1) or 0) - 1, table.find(list, 2, #list + 1) ~= nil, (table.find(list, 1) or 0) - 1)
print("nothing:", (table.find(list, 1) or 0) - 1, table.find(list, 2) ~= nil)
local starts = { 0, 1, 4, 5, 6, 2147483647, 2147483648, 1e21, math.huge, 0 / 0, 1.5, -0.5, -1, -1.5, -2, -5, -6, -1e21, -math.huge }
for _, start in starts do
	print((table.find(list, 1, math.max(0, if start <= -1 then #list + math.ceil(start) else math.min(start, #list)) + 1) or 0) - 1, (table.find(list, 2, math.max(0, if start <= -1 then #list + math.ceil(start) else math.min(start, #list)) + 1) or 0) - 1, table.find(list, 3, math.max(0, if start <= -1 then #list + math.ceil(start) else math.min(start, #list)) + 1) ~= nil)
end
local maybe = function(start)
	local _start = start or 0
	return (table.find(list, 2, math.max(0, if _start <= -1 then #list + math.ceil(_start) else math.min(_start, #list)) + 1) or 0) - 1
end
print("maybe:", maybe(), maybe(nil), maybe(2), maybe(-1))
local after = function(start)
	local _start = start + 1
	return (table.find(list, 1, math.max(0, if _start <= -1 then #list + math.ceil(_start) else math.min(_start, #list)) + 1) or 0) - 1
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
local _exp = fresh()
local _arg0 = asked("value", 4)
local _arg1 = asked("start", -1)
print("in order:", (table.find(_exp, _arg0, math.max(0, if _arg1 <= -1 then #_exp + math.ceil(_arg1) else math.min(_arg1, #_exp)) + 1) or 0) - 1)
local empty = {}
local _exp_1 = (table.find(empty, 1, math.max(1, #empty)) or 0) - 1
local _exp_2 = table.find(empty, 1, 1) ~= nil
local _arg1_1 = starts[1]
print("empty:", _exp_1, _exp_2, (table.find(empty, 1, math.max(0, if _arg1_1 <= -1 then #empty + math.ceil(_arg1_1) else math.min(_arg1_1, #empty)) + 1) or 0) - 1)
local at = function(...)
	local values = { ... }
	return values
end
local _spread0, _spread1 = unpack(at(1))
local _start = _spread1 or 0
local _exp_3 = (table.find(list, _spread0, math.max(0, if _start <= -1 then #list + math.ceil(_start) else math.min(_start, #list)) + 1) or 0) - 1
local _spread0_1, _spread1_1 = unpack(at(1, 1))
local _start_1 = _spread1_1 or 0
local _exp_4 = (table.find(list, _spread0_1, math.max(0, if _start_1 <= -1 then #list + math.ceil(_start_1) else math.min(_start_1, #list)) + 1) or 0) - 1
local _spread0_2, _spread1_2 = unpack(at(1, -1))
local _start_2 = _spread1_2 or 0
print("spread:", _exp_3, _exp_4, (table.find(list, _spread0_2, math.max(0, if _start_2 <= -1 then #list + math.ceil(_start_2) else math.min(_start_2, #list)) + 1) or 0) - 1)
local count = 0
do
	local i = (table.find(list, 2) or 0) - 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			local _start_3 = i + 1
			i = (table.find(list, 2, math.max(0, if _start_3 <= -1 then #list + math.ceil(_start_3) else math.min(_start_3, #list)) + 1) or 0) - 1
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
