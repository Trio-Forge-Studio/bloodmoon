-- Compiled with roblox-ts v3.0.0
-- Evaluation order.
local i = 0
local xs = { 1, 2, 3 }
local function f(a, b, c)
	if c == nil then
		c = 2
	end
	return a + b * c
end
local _original = i
i += 1
local _original_1 = i
i += 1
i += 1
print(_original, _original_1, i)
local _exp = i
local _original_2 = i
i += 1
local _exp_1 = f(_exp, _original_2)
local _exp_2 = xs
local _original_3 = i
i += 1
print(_exp_1, _exp_2[_original_3 + 1], xs[i + 1])
local _object = {}
local _left = "a"
local _original_4 = i
i += 1
_object[_left] = _original_4
_object.b = i
local _left_1 = "k" .. tostring(i)
local _original_5 = i
i += 1
_object[_left_1] = _original_5
local o = _object
local _exp_3 = i
local _original_6 = i
i += 1
local _exp_4 = f(1, 2)
local _original_7 = i
i -= 1
local arr = { _exp_3, _original_6, _exp_4, _original_7 }
local _original_8 = i
i += 1
xs[_original_8 + 1] += 2
xs[1] += 1
local _original_9 = xs[1]
xs[1] += 1
local y = _original_9
i += 2
local z = i
i = 4
z = i
local n = -xs[1] + (z - 1) * 2 - (3 - 1)
local m = (1 + 2) * 3 ^ 2
local _original_10 = i
i += 1
local t = `a{_original_10}b{i}c`
local s = "x"
s ..= tostring(1)
s ..= "y"
s = s .. tostring(i) .. "z"
local b1 = bit32.band(i, 3)
local b2 = bit32.bxor((bit32.bor(i, 1)), (bit32.lshift(i, 2)))
local b3 = bit32.arshift(bit32.bnot(i), 1)
local b4 = bit32.rshift(i, 2)
i = bit32.lshift(i, 1)
i = bit32.bor(i, 4)
local _ = 0
local _1 = nil
f(1, 2)
local _2 = nil
local _result
if i > 2 then
	_result = f(1, i)
else
	local _original_11 = i
	i += 1
	_result = _original_11
end
local cond = _result
if i > 1 then
	print("a")
else
	print("b")
end
print(o, arr, y, n, m, t, b1, b2, b3, b4, cond, z == 3, z ~= 4)
-- block comment 
return nil
