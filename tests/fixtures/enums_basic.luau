-- Compiled with roblox-ts v3.0.0-dev-d850993
local Num
do
	local _inverse = {}
	Num = setmetatable({}, {
		__index = _inverse,
	})
	Num.A = 0
	_inverse[0] = "A"
	Num.B = 1
	_inverse[1] = "B"
	Num.C = 10
	_inverse[10] = "C"
	Num.D = 11
	_inverse[11] = "D"
	Num["with space"] = 12
	_inverse[12] = "with space"
	Num.E = -5
	_inverse[-5] = "E"
	Num.F = 1.5
	_inverse[1.5] = "F"
	Num.G = 8
	_inverse[8] = "G"
	Num.H = 1
	_inverse[1] = "H"
	Num.I = 10
	_inverse[10] = "I"
	Num.J = 1024
	_inverse[1024] = "J"
	Num.K = -2
	_inverse[-2] = "K"
	Num.L = 3
	_inverse[3] = "L"
	Num.M = 255
	_inverse[255] = "M"
	Num.N = 1e+21
	_inverse[1e+21] = "N"
	Num.O = 0.30000000000000004
	_inverse[0.30000000000000004] = "O"
	Num.P = 0
	_inverse[0] = "P"
	Num.Q = 0.3333333333333333
	_inverse[0.3333333333333333] = "Q"
end
local Str = {
	A = "a",
	B = [[b
"q']],
	["c d"] = "c",
	D = "t",
	E = "xay",
	F = "az",
	G = "n1",
}
local Mixed
do
	local _inverse = {}
	Mixed = setmetatable({}, {
		__index = _inverse,
	})
	Mixed.A = 0
	_inverse[0] = "A"
	Mixed.B = "b"
	Mixed.C = 3
	_inverse[3] = "C"
	local _value = #"x"
	Mixed.D = _value
	_inverse[_value] = "D"
	Mixed.e = 9
	_inverse[9] = "e"
end
local Empty = {}
print(Num.A, Num.B, Num.E, Str.A, Str.B, Str["c d"], Mixed.D, Mixed.A, 1, "why", DE.A, DE.B, 4, Mixed.e)
print(Num[0], Num[Num.A], Num["with space"])
local n = 3
print(Num[n])
print(Num[k], Str[k])
local z = Num.A
z = Num.B
print(Num)
local function f(x)
	local _exp = x
	repeat
		if _exp == Num.A then
			return 1
		end
		if _exp == Num.B then
			return 2
		end
	until true
	return 3
end
if z then
	print(1)
end
if s then
	print(s)
end
local o = {
	[Num.A] = 1,
	[Str.A] = 2,
}
print(o[Num.A], o[Str.A], o.a)
print(`{Num.A} {Str.A}`, "x" .. Str.A, Str.A .. tostring(1), Num.A + 1, "x" .. tostring(Num.A))
local a1 = Num.A
local a2 = Num.N
local a3 = Num.O
print(-Num.C, Num.E + 1, Num.E ^ 2, Num.C // 2, #Str.A)
return {
	Num = Num,
	a1 = a1,
	a2 = a2,
	a3 = a3,
}
