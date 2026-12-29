-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The ends of a `$range` as a tuple.
local ends = { 1, 3 }
local _spread0, _spread1 = unpack(ends)
for x = _spread0, _spread1 do
	print("both", x)
end
local _spread0_1, _spread1_1, _spread2 = unpack({ 5, 1, -2 })
for x = _spread0_1, _spread1_1, _spread2 or 1 do
	print("all three", x)
end
local _spread0_2, _spread1_2 = unpack({ 5, 3 })
for x = 1, _spread0_2, _spread1_2 or 1 do
	print("the last two", x)
end
local _spread0_3, _spread1_3 = unpack(ends)
for x = _spread0_3, _spread1_3, 2 do
	print("the first two", x)
end
local some = { 1, 2 }
local _spread0_4, _spread1_4, _spread2_1 = unpack(some)
for x = _spread0_4, _spread1_4, _spread2_1 or 1 do
	print("no step", x)
end
local none = {}
local _ = unpack(none)
for x = 3, 4 do
	print("nothing", x)
end
local said = function(name, value)
	print(name)
	return value
end
local pair = function()
	print("pair")
	return { 2, 1 }
end
local _exp = said("start", 2)
local _spread0_5, _spread1_5 = unpack(pair())
for x = _exp, _spread0_5, _spread1_5 or 1 do
	print("in order", x)
end
local _spread0_6, _spread1_6 = unpack(pair())
for x = _spread0_6, _spread1_6, said("step", -1) or 1 do
	print("in order", x)
end
local from = 1
local moved = function()
	from = 5
	local _1 = from
	return { 2 }
end
local _exp_1 = from
local _spread0_7 = unpack(moved())
for x = _exp_1, _spread0_7 do
	print("read before", x)
end
-- Of any length: what comes after the last argument is not asked for.
local open = function(...)
	local values = { ... }
	return values
end
local _spread0_8, _spread1_7 = unpack(open(2))
for x = 0, _spread0_8, _spread1_7 or 1 do
	print("open, no step", x)
end
local _spread0_9, _spread1_8 = unpack(open(6, 3))
for x = 0, _spread0_9, _spread1_8 or 1 do
	print("open, a step", x)
end
local _spread0_10, _spread1_9 = unpack(open(0, -3, 9))
for x = 6, _spread0_10, _spread1_9 or 1 do
	print("open, one too many", x)
end
return nil
