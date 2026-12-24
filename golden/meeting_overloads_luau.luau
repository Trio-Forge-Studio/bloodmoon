-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What the first signature gives decides the Luau: no other error tells when another is taken.
print(both:pick(1) + both:pick(2), turned:pick(1) .. turned:pick(2))
local _value = both:pick(1)
local _exp = if _value ~= 0 and _value == _value and _value then "yes" else "no"
local _value_1 = turned:pick(1)
print(_exp, if _value_1 ~= "" and _value_1 then "yes" else "no")
local count, text = both:pair(1)
local _binding = turned:pair(1)
local other = _binding[1]
local more = _binding[2]
print(count, text, other, more)
print({ both:pair(1) }, turned:pair(1))
local _exp_1 = #both:list(1)
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in turned:list(1) do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
print(_exp_1, _size)
for _, x in both:list(1) do
	print(x)
end
for x in turned:list(1) do
	print(x)
end
-- The same for functions and call signatures.
local _exp_2 = call(1) + call(2)
local _value_2 = call(1)
print(_exp_2, if _value_2 ~= 0 and _value_2 == _value_2 and _value_2 then "yes" else "no")
local _exp_3 = own(1) + own(2)
local _value_3 = own(1)
print(_exp_3, if _value_3 ~= 0 and _value_3 == _value_3 and _value_3 then "yes" else "no")
return nil
