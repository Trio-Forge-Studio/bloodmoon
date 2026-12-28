-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Enums and namespaces of one name, of which everything is written here.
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
print(Out.B, Out.C, 4)
local F = {
	A = "x",
}
local f = F.A
print(f, 3)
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
local all = { E.A, E.B }
print(all, E[0], E[5])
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
print(name(E.A), name(E.B))
local k = "B"
print(E[k])
return nil
