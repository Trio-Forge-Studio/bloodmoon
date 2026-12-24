-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
local E
do
	local _inverse = {}
	E = setmetatable({}, {
		__index = _inverse,
	})
	E.A = 0
	_inverse[0] = "A"
	E.B = 1
	_inverse[1] = "B"
end
local S = {
	X = "x",
	Y = "y",
}
local v = num()
local c = num()
repeat
	if v == 1 then
		print(1)
		break
	end
	if v == 2 then
		print(2)
	end
until true
local _exp = v
repeat
	if _exp == c then
		print(1)
		break
	end
	if _exp == 2 then
		print(2)
	end
until true
local _exp_1 = v
repeat
	local _caseValue = num()
	if _exp_1 == _caseValue then
		print(1)
		break
	end
	if _exp_1 == 2 then
		print(2)
	end
until true
local _exp_2 = v
repeat
	if _exp_2 == -1 then
		print(1)
	end
until true
repeat
	local _fallthrough = false
	local _caseValue = v
	if c == _caseValue then
		print(1)
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue_1 = num()
		_fallthrough = c == _caseValue_1
	end
	if _fallthrough then
		print(2)
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue_1 = o.a
		_fallthrough = c == _caseValue_1
	end
	if _fallthrough then
		print(3)
	end
	print(4)
until true
local _exp_3 = o.a
repeat
	if _exp_3 == 1 then
		print(1)
	end
until true
local _exp_4 = o:f()
repeat
	local _fallthrough = false
	if _exp_4 == 1 then
		print(1)
		_fallthrough = true
	end
	if _fallthrough or _exp_4 == 2 then
		print(2)
		_fallthrough = true
	end
	if _fallthrough or _exp_4 == 3 then
		print(3)
		break
	end
until true
local _original = v
v += 1
repeat
	if _original == 1 then
		print(1)
	end
until true
local _exp_5 = v
repeat
	if _exp_5 == E.A then
		print(1)
		break
	end
	if _exp_5 == E.B then
		print(2)
		break
	end
	if _exp_5 == 5 then
		print(3)
	end
until true
local _exp_6 = text()
repeat
	local _fallthrough = false
	if _exp_6 == S.X then
		print(1)
		_fallthrough = true
	end
	if _fallthrough or _exp_6 == S.Y then
		print(2)
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue = `t`
		_fallthrough = _exp_6 == _caseValue
	end
	if _fallthrough then
		print(3)
	end
until true
local _exp_7 = v
repeat
	local _fallthrough = false
	local v
	if _exp_7 == 1 then
		v = 1
		print(v)
		_fallthrough = true
	end
	if _fallthrough or _exp_7 == 2 then
		print(v)
	end
until true
repeat
	if v == 1 then
		local function v2()
		end
		print(v2)
		break
	end
	print(v)
until true
repeat
	local _fallthrough = false
	local _caseValue = v > 1
	if true == _caseValue then
		print(1)
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue_1 = v > 2 and c > 1
		_fallthrough = true == _caseValue_1
	end
	if _fallthrough then
		print(2)
		break
	end
	local _caseValue_1 = (v < 1)
	if true == _caseValue_1 then
		print(3)
	end
until true
local _exp_8 = o.kind
repeat
	if _exp_8 == "a" then
		print(1)
		break
	end
	if _exp_8 == "b" then
		print(2)
	end
until true
repeat
	local _fallthrough = false
	if v == 1 then
		_fallthrough = true
	end
	if _fallthrough or v == 2 then
		print(12)
		break
	end
	if v == 3 then
		_fallthrough = true
	end
	local _case
	if not _fallthrough then
		if v == 4 then
			_case = 1
		end
	end
	if not _case then
		print(3)
		_fallthrough = true
	end
	if _fallthrough or _case == 1 then
		print(4)
	end
until true
repeat
	print(0)
until true
repeat
until true
repeat
	local _fallthrough = false
	if v == 1 then
		print(1)
		_fallthrough = true
	end
	if _fallthrough or v == 2 then
	end
until true
local _exp_9 = v
repeat
	local _fallthrough = false
	num()
	if _exp_9 == 1 then
		print(1)
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue = if c ~= 0 and c == c and c then 1 else 2
		_fallthrough = _exp_9 == _caseValue
	end
	if _fallthrough then
		print(2)
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue = c + 1
		_fallthrough = _exp_9 == _caseValue
	end
	if _fallthrough then
		print(3)
		_fallthrough = true
	end
	if not _fallthrough then
		local _caseValue = v + 1
		_fallthrough = _exp_9 == _caseValue
	end
	if _fallthrough then
		print(4)
	end
until true
local return_
repeat
	local _fallthrough = false
	if v == 1 then
		if c ~= 0 and c == c and c then
			break
		end
		print(1)
		_fallthrough = true
	end
	if _fallthrough or v == 2 then
		return_()
	end
until true
function return_()
	repeat
		if v == 1 then
			return 1
		end
		if v == 2 then
			return 2
		end
		if v == 3 then
			v = 4
		end
	until true
	return 3
end
local function param(p, q)
	repeat
		local _fallthrough = false
		if p == 1 then
			p = 2
			_fallthrough = true
		end
		if _fallthrough or p == 2 then
			print(p)
		end
	until true
	local _exp_10 = p
	repeat
		local _fallthrough = false
		local _caseValue = q.k
		if _exp_10 == _caseValue then
			p = 2
			_fallthrough = true
		end
		if _fallthrough or _exp_10 == 2 then
			print(p)
		end
	until true
	local _exp_11 = q.k
	repeat
		if _exp_11 == E.A then
			print(1)
			break
		end
		if _exp_11 == E.B then
			print(2)
		end
	until true
end
print(param)
exports.shared = 1
local _exp_10 = exports.shared
repeat
	local _fallthrough = false
	if _exp_10 == 1 then
		print(1)
		_fallthrough = true
	end
	if _fallthrough or _exp_10 == 2 then
		print(2)
	end
until true
local alias = E
repeat
	local _caseValue = alias.A
	if c == _caseValue then
		print(1)
	end
until true
return exports
