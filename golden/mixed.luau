--!strict
-- Compiled with roblox-ts v3.0.0
-- A file with a bit of everything at once.
local nextId = 0
local function make(x, y, ...)
	if y == nil then
		y = x
	end
	local tags = { ... }
	local _object = {}
	local _left = "id"
	nextId += 1
	_object[_left] = nextId
	_object.pos = {
		x = x,
		y = y,
	}
	_object.tags = tags
	function _object:scale(by)
		self.pos.x *= by
		self.pos.y *= by
	end
	return _object
end
local function where(list, pred)
	local out = {}
	for _, item in list do
		if not pred(item) then
			continue
		end
		table.insert(out, item)
	end
	return out
end
local world = { make(1), make(2, 3, "a", "b"), make(4) }
world[2].parent = world[1]
world[1]:scale(2)
-- ▼ ReadonlyArray.forEach ▼
local _callback = function(e)
	local _e = e
	local _original = nextId
	nextId += 1
	return _e:scale(_original)
end
for _k, _v in world do
	_callback(_v, _k - 1, world)
end
-- ▲ ReadonlyArray.forEach ▲
local tagged = where(world, function(e)
	return #e.tags > 0
end)
local _exp = table.concat(tagged[1].tags, ", ")
local _result = tagged[1].parent
if _result ~= nil then
	_result = _result.pos.x
end
print(_exp, _result)
local _original = nextId
nextId += 1
world[(if nextId > 100 then 1 else 0) + 1].pos.x += _original
world[1].pos[if nextId % 2 == 0 then "x" else "y"] = 5
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#world)
local _callback_1 = function(e)
	return e.pos.x
end
for _k, _v in world do
	_newValue[_k] = _callback_1(_v, _k - 1, world)
end
-- ▲ ReadonlyArray.map ▲
local _exp_1 = function(a, b)
	return a + b
end
local _original_1 = nextId
nextId += 1
-- ▼ ReadonlyArray.reduce ▼
local _result_1 = _original_1
local _callback_2 = _exp_1
for _i = 1, #_newValue do
	_result_1 = _callback_2(_result_1, _newValue[_i], _i - 1, _newValue)
end
-- ▲ ReadonlyArray.reduce ▲
local total = _result_1 + nextId
local _result_2 = world[1].onHit
if _result_2 ~= nil then
	_result_2 = _result_2(3)
end
local _condition = _result_2
if _condition == nil then
	_condition = false
end
local hit = _condition
-- ▼ ReadonlyArray.filter ▼
local _newValue_1 = {}
local _callback_3 = function(e)
	return e.pos.x > 1 and #e.tags == 0
end
local _length = 0
for _k, _v in world do
	if _callback_3(_v, _k - 1, world) == true then
		_length += 1
		_newValue_1[_length] = _v
	end
end
-- ▲ ReadonlyArray.filter ▲
-- ▼ ReadonlyArray.find ▼
local _callback_4 = function(e)
	return e.id > 1
end
local _result_3
for _i, _v in _newValue_1 do
	if _callback_4(_v, _i - 1, _newValue_1) == true then
		_result_3 = _v
		break
	end
end
-- ▲ ReadonlyArray.find ▲
local _best = _result_3
if _best ~= nil then
	_best = _best.pos
end
local best = _best
--[[
	* Doc comment.
	 * second line
	 
]]
local clamp = function(n, lo, hi)
	if lo == nil then
		lo = 0
	end
	if hi == nil then
		hi = 1
	end
	return if n < lo then lo elseif n > hi then hi else n
end
local nested = function(a)
	return function(b)
		return function(c)
			return a + b * c
		end
	end
end
print(nested(1)(2)(3), clamp(5), clamp(-1), clamp(0.5), (function()
	return 3
end)())
local str = ""
for i = 0, 2 do
	str ..= tostring(i)
	str ..= `{i}{str}`
	-- last
end
local table1 = {}
table1.a = 1
table1.b = 2
local _original_2 = table1.a
table1.a += 1
table1.b -= 1
table1[str] = _original_2 + table1.b
local _condition_1 = table1.zz
if _condition_1 == nil then
	_condition_1 = 0
end
local count = _condition_1
local val = 1
local _val = val
if type(_val) == "string" then
	print(#val)
else
	print(val + 1)
end
local _arg0 = world[1]
assert(_arg0)
local _arg0_1 = #world > 0 and str
assert(_arg0_1 ~= "" and _arg0_1, "message")
local _val_1 = val
print(total, hit, best, count, typeof(_val_1), tostring(5) .. tostring(tonumber("3")), math.random() < 2)
if hit then
else
	-- nothing
end
local q = 0
local r
q = 3
r = q
r *= 2
q -= r
local chain = if q > 0 and r > 0 then "both" elseif q > 0 or (r > 0 and str ~= "") then "one" else "none"
local _exp_2 = q
local _exp_3 = r
local _array = { #world }
local _length_1 = #_array
local _array_1 = { 1, 2 }
table.move(_array_1, 1, #_array_1, _length_1 + 1, _array)
print(chain, _exp_2, _exp_3, _array, "a" < "b", q ~= r)
return {
	where = where,
	clamp = clamp,
}
