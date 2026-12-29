-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `%` takes the sign of its right side in Luau, and of its left side in JavaScript.
local function remainder(a, b)
	return a % b
end
local function assigned(a, b)
	local left = a
	left %= b
	return left
end
print(7 % 3, remainder(7, 3), assigned(7, 3))
print(-7 % 3, remainder(-7, 3), assigned(-7, 3))
print(7 % -3, remainder(7, -3), assigned(7, -3))
print(-7 % -3, remainder(-7, -3), assigned(-7, -3))
print(-6 % 3 == 0, remainder(6, -3) == 0)
print(remainder(-0.5, 2))
-- 1 / 0.1 is rounded to 10, and Luau takes ten times 0.1 off.
print(1 % 0.1, remainder(1, 0.1), assigned(1, 0.1))
print(5.5 % 0.5, remainder(5.75, 0.5))
-- What comes out right in both, for a place in a ring.
print(((-7 % 3) + 3) % 3)
return nil
