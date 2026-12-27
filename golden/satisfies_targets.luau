-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A `satisfies` around what is assigned to leaves its type as it is.
local function numbers(a, b)
	if a ~= 0 and a == a and a then
		a = 2
	end
	a += 1
	a *= 3
	if b == nil then
		b = 4
	end
	if not (b ~= 0 and b == b and b) then
		b = 5
	end
	b -= 1
	return { a, b }
end
local function texts(held)
	local _value = held.a
	if not (_value ~= "" and _value) then
		held.a = "a"
	end
	local _value_1 = held.b
	if _value_1 ~= "" and _value_1 then
		held.b = "b"
	end
	held.b ..= "c"
	if held.a == nil then
		held.a = "d"
	end
	return { held.a, held.b }
end
return {
	numbers = numbers,
	texts = texts,
}
