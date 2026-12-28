-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `++` and `--` work out a target in parentheses twice where their value is used.
local calls = 0
local held = {
	n = 1,
}
local function f()
	calls += 1
	return held
end
local _original = f().n
f().n += 1
print(_original, calls)
calls = 0
f().n += 1
print(f().n, calls)
calls = 0
local _original_1 = f().n
f().n -= 1
print(_original_1, calls)
-- Other assignments do it once.
calls = 0
local _exp = f()
local _result = _exp.n + 1
_exp.n = _result
print(_result, calls)
calls = 0
local _exp_1 = f()
if _exp_1.z == nil then
	_exp_1.z = 1
end
print(held.z, calls)
-- Without parentheses, or where nothing takes the value, it is once.
calls = 0
local _exp_2 = f()
local _original_2 = _exp_2.n
_exp_2.n += 1
local _exp_3 = f()
_exp_3.n += 1
print(_original_2, _exp_3.n, calls)
calls = 0
f().n += 1
f().n += 1
print(held.n, calls)
return nil
