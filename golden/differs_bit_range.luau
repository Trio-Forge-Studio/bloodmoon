-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Numbers beyond 32 bits, and shifts by less than 0 or more than 31: JavaScript cuts both to what fits, and `bit32` doesn't.
local shift = function(n, by)
	return { bit32.lshift(n, by), bit32.rshift(n, by) }
end
local _exp = shift(1, 31)
local _arg0 = function(n)
	return bit32.rshift(n, 0)
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
print("by 31:", unpack(_newValue))
print("by 32:", unpack(shift(1, 32)))
print("by 33:", unpack(shift(1, 33)))
local _exp_1 = shift(2, -1)
local _arg0_1 = function(n)
	return bit32.rshift(n, 0)
end
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#_exp_1)
for _k, _v in _exp_1 do
	_newValue_1[_k] = _arg0_1(_v, _k - 1, _exp_1)
end
-- ▲ ReadonlyArray.map ▲
print("by -1:", unpack(_newValue_1))
local large = 1e21
print("beyond 53 bits:", bit32.rshift((bit32.bor(large, 0)), 0), bit32.rshift((bit32.bxor(large, 1)), 0))
print("beyond 32 bits:", bit32.bor(2 ^ 32 + 5, 0))
return nil
