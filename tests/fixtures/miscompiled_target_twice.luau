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
local _exp = f()
local _original = _exp.n
_exp.n += 1
print(_original, calls)
calls = 0
local _exp_1 = f()
_exp_1.n += 1
print(_exp_1.n, calls)
calls = 0
local _exp_2 = f()
local _original_1 = _exp_2.n
_exp_2.n -= 1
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
local _exp_3 = all()
local _index = key() + 1
local _original_2 = _exp_3[_index]
_exp_3[_index] -= 1
print(_original_2, calls, keys)
calls = 0
local _exp_4 = all()
local _index_1 = key() + 1
_exp_4[_index_1] += 1
print(_exp_4[_index_1], calls, keys)
calls = 0
local _exp_5 = all()
local _index_2 = key() + 1
local _original_3 = _exp_5[_index_2]
_exp_5[_index_2] += 1
print(_original_3, calls, keys)
print(list[1], list[2], list[3])
-- Behind a `!`, a cast and several of them.
calls = 0
local _exp_6 = f()
local _original_4 = _exp_6.z
_exp_6.z += 1
local _exp_7 = f()
_exp_7.n -= 1
local _exp_8 = _exp_7.n
local _exp_9 = f()
local _original_5 = _exp_9.n
_exp_9.n += 1
print(_original_4, _exp_8, _original_5, calls)
print(held.n, held.z)
-- Other assignments do it once.
calls = 0
local _exp_10 = f()
local _result = _exp_10.n + 1
_exp_10.n = _result
print(_result, calls)
calls = 0
held.z = nil
local _exp_11 = f()
if _exp_11.z == nil then
	_exp_11.z = 1
end
print(held.z, calls)
-- Without parentheses, or where nothing takes the value, it is once.
calls = 0
local _exp_12 = f()
local _original_6 = _exp_12.n
_exp_12.n += 1
local _exp_13 = f()
_exp_13.n += 1
print(_original_6, _exp_13.n, calls)
calls = 0
f().n += 1
f().n += 1
print(held.n, calls)
return nil
