-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- Shrunk from generated programs: flow through chained operators and functions called where
-- they are written, arrow functions beside conditional expressions, and object literals in unions.
local a = given()
local b = 1
-- What each `??` of a chain knows.
local _condition = a
if _condition == nil then
	_condition = given()
	if _condition == nil then
		_condition = a or 1
	end
end
local _condition_1 = a
if _condition_1 == nil then
	_condition_1 = (if x then b else nil)
	if _condition_1 == nil then
		_condition_1 = 3
	end
end
print(_condition, _condition_1 + 1)
-- A declaration runs whenever it is called; an expression keeps what cannot change.
local _condition_2 = given()
if _condition_2 == nil then
	_condition_2 = 1
end
local sure = _condition_2
exports.flag = true
local function later()
	local _condition_3 = exports.flag
	if _condition_3 == nil then
		_condition_3 = 2
	end
	return _condition_3
end
if sure ~= nil then
	print(function()
		return sure + 1
	end)
end
-- Flow goes through a function called at once.
(function()
	a = 1
end)()
print(a + 1)
local late;
(function()
	late = 1
	if late > 3 then
		return nil
	end
	late = 2
end)()
print(late + 1)
-- A default that calls its own function.
local function again(n)
	if n == nil then
		n = again(1)
	end
	return n
end
-- `(` after `?` opens an arrow function only when what follows allows it.
print(if x then (if x then a else b) else 0, if x then b else function(y)
	return y
end, if x then b else function(y)
	return y
end)
local _exp = if x then ({
	q = b,
}) else 3
local _result
if x then
	b = 2
	_result = b
else
	_result = 4
end
print(if x then function(_param)
	local q = _param.q
	return q
end else nil, _exp, _result)
print(function(_param)
	local q = _param.q
	return q
end, function(_param)
	local q = _param[1]
	return q
end, if x then TS.async(function(y)
	return y
end) else 1)
local pick = if x then function(y)
	return y
end else function(z)
	return ({
		z = z,
	}).z
end
-- A union of object literals has the properties of each.
print((fo().o or {}).q)
local either = if x then {
	l = 1,
} else {
	r = 2,
}
print(either.l, either.r)
-- An empty object could be anything that is there.
local empty = {}
if empty ~= 0 and empty == empty and empty ~= "" and empty then
	local _condition_3 = empty
	if not (_condition_3 ~= 0 and _condition_3 == _condition_3 and _condition_3 ~= "" and _condition_3) then
		_condition_3 = 1
	end
	print(_condition_3)
end
exports.later = later
exports.again = again
exports.pick = pick
return exports
