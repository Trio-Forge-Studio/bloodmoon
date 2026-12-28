-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The bits of a number are never negative in Luau, and have a sign in JavaScript.
local function flipped(a)
	return bit32.bnot(a)
end
local kept = -1
print(bit32.band(5, 3), bit32.bor(5, 3), bit32.bxor(5, 3), bit32.lshift(5, 1), bit32.arshift(5, 1), bit32.rshift(5, 1))
print(flipped(0), bit32.bnot(5))
print(bit32.bor(-1, 0), bit32.band(-8, -4))
print(bit32.bxor(-1, 1))
print(bit32.lshift(1, 31))
print(bit32.arshift(-8, 1))
kept = bit32.band(kept, -2)
print(kept)
print(bit32.rshift(-8, 1), bit32.rshift(-1, 0))
-- `>>> 0` makes one of both.
print(bit32.rshift(flipped(0), 0), bit32.rshift((bit32.lshift(1, 31)), 0))
return nil
