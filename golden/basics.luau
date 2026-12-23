-- Compiled with roblox-ts v3.0.0-dev-d850993
local items = { {
	name = "a",
	qty = 2,
}, {
	name = "b",
	qty = 0,
} }
local function total(xs, scale)
	if scale == nil then
		scale = 1
	end
	local sum = 0
	for _, x in xs do
		local _value = x.qty
		if _value ~= 0 and _value == _value and _value then
			sum += x.qty * scale
		else
			local _value_1 = x.tag
			if not (_value_1 ~= "" and _value_1) then
				continue
			end
		end
	end
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < #xs) then
				break
			end
			sum += xs[i + 1].qty
		end
	end
	return sum
end
local label = "n=" .. tostring(total(items)) .. "!"
local t = `x {label} y`
local n = 3
while n > 0 do
	n -= 1
	if n == 1 then
		break
	end
end
local f = function(a, b)
	return a + 1
end
local g = function(s)
	return s .. "z"
end
table.insert(items, {
	name = "c",
	qty = f(1),
})
local pick = if n > 1 then "x" else "y"
local q = label ~= "" and n
local _condition = items[1].tag
if _condition == nil then
	_condition = "none"
end
local u = _condition
repeat
	do
		n += 2
	end
until not (n < 10)
for i = 10, 1, -3 do
	print(i, pick, q, u, t, g(t))
end
local bag = {
	items = items,
	n = n,
	["a b"] = 1,
	inc = function(v)
		return v + 1
	end,
}
print(bag.inc(2), -n, not (n ~= 0 and n == n and n), (n + 1) * 2, n % 2, 2 ^ 3)
return {
	total = total,
	bag = bag,
}
