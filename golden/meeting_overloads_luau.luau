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
-- And for what `new` makes.
print(makers.new(1).left + makers.new(2).left, makers_turned.new(1).left .. makers_turned.new(2).left)
local _value_4 = own_maker.new(1).left
print(if _value_4 ~= 0 and _value_4 == _value_4 and _value_4 then "yes" else "no", own_maker.new(1).left + 1)
print(classes.new(1).left + classes.new(2).left)
-- Two that an interface extends come in the order they are written.
print(inherits(1) + inherits(2), inherits_turned(1) .. inherits_turned(2))
-- One interface written twice: the signatures written last come first.
print(twice(1) + twice(2), twice.new(1).left + twice.new(2).left, twice:pick(1) + twice:pick(2))
return nil
