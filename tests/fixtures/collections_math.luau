-- Compiled with roblox-ts v3.0.0-dev-d850993
local n = 1
print(a + b, a - b, a * b, a * 2, a / b, a / n, a // 3, a // b)
print((a + b) * 2, a + b * 2, a * (n + 1), a - (b - a))
local _exp = a + next3()
local _exp_1 = next3() + a
local _exp_2 = next3() * next3()
local _original = n
n += 1
print(_exp, _exp_1, _exp_2 / _original)
print(c + a, c - a, c * c, c * a, (c * c * c * a).X)
print(v2 + v2, v2 - v2, v2 * v2, v2 * 3, v2 / v2, v2 // 2)
print(d + d, d - d, d2 + d2, d2 - d2)
print(i2 + i2, i2 - i2, i2 * i2, i2 / i2)
print(i3 + i3, i3 - i3, i3 * i3, i3 / i3)
print(a:Cross(b), a:Dot(b), a:Lerp(b, 0.5), c:Inverse() * c, c:PointToWorldSpace(a))
print((a.Unit + b.Unit).Magnitude, (a + b):Cross(a))
local _ = a + b
local _1 = a * 2
print(7 // 2, n // (n + 1), a.X // 2)
local list = { 1, 2, 3 }
local target = {}
print(table.move(list, 1, 3, 2), table.move(list, 1, 3, n + 1), table.move(list, 1, 3, 1, target))
table.move(list, 1, 2, 3)
table.move(list, n + 1, n + 2, n, target)
return nil
