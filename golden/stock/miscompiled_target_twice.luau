-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `++` and `--` work out their target once, also in parentheses, behind a `!` or a cast. roblox-ts does it twice
-- where their value is used.
local calls = 0
local held = {
	n = 1,
	z = 3,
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
-- Its key too.
local keys = 0
local list = { 5, 6, 7 }
local function all()
	calls += 1
	return list
end
local function key()
	local _original_2 = keys
	keys += 1
	return _original_2
end
calls = 0
local _original_2 = all()[key() + 1]
all()[key() + 1] -= 1
print(_original_2, calls, keys)
calls = 0
all()[key() + 1] += 1
print(all()[key() + 1], calls, keys)
calls = 0
local _original_3 = all()[key() + 1]
all()[key() + 1] += 1
print(_original_3, calls, keys)
print(list[1], list[2], list[3])
-- Behind a `!`, a cast and several of them.
calls = 0
local _original_4 = f().z
f().z += 1
f().n -= 1
local _exp = f().n
local _original_5 = f().n
f().n += 1
print(_original_4, _exp, _original_5, calls)
print(held.n, held.z)
-- Other assignments do it once.
calls = 0
local _exp_1 = f()
local _result = _exp_1.n + 1
_exp_1.n = _result
print(_result, calls)
calls = 0
held.z = nil
local _exp_2 = f()
if _exp_2.z == nil then
	_exp_2.z = 1
end
print(held.z, calls)
-- Without parentheses, or where nothing takes the value, it is once.
calls = 0
local _exp_3 = f()
local _original_6 = _exp_3.n
_exp_3.n += 1
local _exp_4 = f()
_exp_4.n += 1
print(_original_6, _exp_4.n, calls)
calls = 0
f().n += 1
f().n += 1
print(held.n, calls)
return nil
