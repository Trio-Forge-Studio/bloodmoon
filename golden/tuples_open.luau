-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Lists spread into arguments, optional and rest items, and what `pcall` gives.
local o1 = opt[1]
local o2 = opt[2]
local o3 = table.move(opt, 3, #opt, 1, {})
local q = opt[1]
if q == nil then
	q = 1
end
local w = opt[2]
if w == nil then
	w = "d"
end
local l1 = lead[1]
local l2 = table.move(lead, 2, #lead, 1, {})
rest("a", unpack(list))
take({ 1, 2 })
local named = { 1, 2 }
local function forward(fn)
	return fn()
end
print(select("#", pcall(read)))
print(select("#", pcall(readAt, 7)))
print(forward(read))
local _binding = { pcall(read) }
local good = _binding[1]
local others = table.move(_binding, 2, #_binding, 1, {})
local each = (function()
	return 1, nil
end)
return {
	o1 = o1,
	o2 = o2,
	o3 = o3,
	q = q,
	w = w,
	l1 = l1,
	l2 = l2,
	named = named,
	good = good,
	others = others,
	each = each,
}
