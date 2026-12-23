-- Compiled with roblox-ts v3.0.0-dev-d850993
local v = 2
local Out
do
	local _inverse = {}
	Out = setmetatable({}, {
		__index = _inverse,
	})
	Out.A = 3
	_inverse[3] = "A"
	Out.B = 2
	_inverse[2] = "B"
	Out.C = 3
	_inverse[3] = "C"
end
print(Out.B, Out.C, Out.v)
local E
do
	local _inverse = {}
	E = setmetatable({}, {
		__index = _inverse,
	})
	E.A = 0
	_inverse[0] = "A"
	E.B = 5
	_inverse[5] = "B"
end
print(E.A, E.v, E.f(), E.B, E[0])
local F = {
	A = "x",
}
local f = F.A
print(f, 3)
local G
do
	local _inverse = {}
	G = setmetatable({}, {
		__index = _inverse,
	})
	G.A = 0
	_inverse[0] = "A"
end
print(G.v, G.A)
local H
do
	local _inverse = {}
	H = setmetatable({}, {
		__index = _inverse,
	})
	H.A = 0
	_inverse[0] = "A"
end
print(3, H.A)
print(I.v, I.A)
local J = {}
do
	local _container = J
	local v = 1
	_container.v = v
end
print(J.v, J.A)
local all = { E.A, E.B }
print(all)
local function name(e)
	local _exp = e
	repeat
		if _exp == E.A then
			return "a"
		end
		if _exp == E.B then
			return "b"
		end
	until true
end
print(name(E.A))
local k = "v"
print(E[k])
return nil
