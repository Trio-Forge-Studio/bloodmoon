-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Declarations that stand where a block would. TypeScript 7.1 refuses a class there.
if go then
	local E1
	do
		local _inverse = {}
		E1 = setmetatable({}, {
			__index = _inverse,
		})
		E1.A = 0
		_inverse[0] = "A"
		E1.B = 1
		_inverse[1] = "B"
	end
else
	local E2
	do
		local _inverse = {}
		E2 = setmetatable({}, {
			__index = _inverse,
		})
		E2.C = 0
		_inverse[0] = "C"
	end
end
if go then
	local function f1()
		return 1
	end
end
print(f1())
local function g()
	return h()
end
return nil
