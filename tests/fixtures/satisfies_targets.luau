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
local function more(x, u)
	if x == nil then
		x = 1
	end
	if x == nil then
		x = 2
	end
	if x == nil then
		x = 3
	end
	x -= 1
	x -= 1
	x -= 1
	x += 1
	x += 1
	x += 1
	x -= 1
	u += 1
	u += 1
	local _original = x
	x += 1
	local _original_1 = x
	x -= 1
	local _original_2 = x
	x += 1
	if x == nil then
		x = 9
	end
	local _exp = x
	if x ~= 0 and x == x and x then
		x = 0
	end
	return { _original, _original_1, _original_2, _exp, x, x, u }
end
return {
	numbers = numbers,
	texts = texts,
	more = more,
}
