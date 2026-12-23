-- Compiled with roblox-ts v3.0.0
local n = 1
local _exp = a + b
local _exp_1 = a - b
local _exp_2 = a * b
local _exp_3 = a * 2
local _exp_4 = a / b
local _n = n
print(_exp, _exp_1, _exp_2, _exp_3, _exp_4, a / _n, a // 3, a // b)
local _exp_5 = (a + b) * 2
local _arg0 = b * 2
local _exp_6 = a + _arg0
local _arg0_1 = n + 1
local _exp_7 = a * _arg0_1
local _arg0_2 = b - a
print(_exp_5, _exp_6, _exp_7, a - _arg0_2)
local _arg0_3 = next3()
local _exp_8 = a + _arg0_3
local _exp_9 = next3() + a
local _exp_10 = next3()
local _arg0_4 = next3()
local _original = n
n += 1
print(_exp_8, _exp_9, _exp_10 * _arg0_4 / _original)
print(c + a, c - a, c * c, c * a, (c * c * c * a).X)
print(v2 + v2, v2 - v2, v2 * v2, v2 * 3, v2 / v2, v2 // 2)
print(d + d, d - d, d2 + d2, d2 - d2)
print(i2 + i2, i2 - i2, i2 * i2, i2 / i2)
print(i3 + i3, i3 - i3, i3 * i3, i3 / i3)
print(a:Cross(b), a:Dot(b), a:Lerp(b, 0.5), c:Inverse() * c, c:PointToWorldSpace(a))
local _unit = a.Unit
local _unit_1 = b.Unit
print((_unit + _unit_1).Magnitude, (a + b):Cross(a))
local _ = a + b
local _1 = a * 2
local _exp_11 = 7 // 2
local _n_1 = n
local _arg0_5 = n + 1
print(_exp_11, _n_1 // _arg0_5, a.X // 2)
local list = { 1, 2, 3 }
local target = {}
local _exp_12 = table.move(list, 1, 3, 2)
local _n_2 = n
print(_exp_12, table.move(list, 1, 3, _n_2 + 1), table.move(list, 1, 3, 1, target))
table.move(list, 1, 2, 3)
local _n_3 = n
local _arg1 = n + 1
local _arg2 = n - 1
table.move(list, _n_3 + 1, _arg1 + 1, _arg2 + 1, target)
return nil
