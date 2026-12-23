-- CASE 1
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in values do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
workspace:SetAttribute("size", _size)
return nil
-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _condition = tonumber(text)
if _condition == nil then
	_condition = 1
end
local value = math.floor(math.log10(_condition))
return nil
-- CASE 3
-- Compiled with roblox-ts v3.0.0-dev-d850993
local change = function()
	x = 9
	return 2
end
local _left = x
local result = _left + change()
return nil
-- CASE 4
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function gaussian(max)
	return function(x)
		return max * math.exp(x)
	end
end
return nil
-- CASE 5
-- Compiled with roblox-ts v3.0.0-dev-d850993
holder.part.Color = Color3.fromRGB(255, 0, 0)
return nil
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _exp = holder.part
local _exp_1 = { 1 }
local _arg0 = function()
	return "name"
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp_1)
for _k, _v in _exp_1 do
	_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
end
-- ▲ ReadonlyArray.map ▲
_exp.Name = _newValue[1]
return nil
-- CASE 7
-- Compiled with roblox-ts v3.0.0-dev-d850993
object.angle += math.min(1, 2)
return nil
-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _self = getPart()
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in values do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
_self:SetAttribute("size", _size)
return nil
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = a + b
return nil
-- REFUSED 10
2:29: TS2307: Cannot find module './stableImports' or its corresponding type declarations.
-- CASE 11
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = table.find(array, 3) ~= nil and #array == 0
return nil
-- CASE 12
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = table.find(holder.values, 3) ~= nil
return nil
-- CASE 13
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = table.remove(array, index())
local large = (table.find(array, 42, index() - 1e16 + 1) or 0) - 1
local fractional = (table.find(array, 42, index() + 0.13 + 1) or 0) - 1
return nil
-- CASE 14
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = (table.find(holder.values, object.value) or 0) - 1
return nil
-- CASE 15
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function value()
	return 1
end
map.key = value()
return nil
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
local x = 7
local function change()
	x += 1
	return x
end
local _exp = x
local a = math.max(_exp, change())
local _exp_1 = x
local b = bit32.bxor(1, _exp_1, change())
local c = math.max(x + 1, change())
local d = { x, change() }
local max = math.max
local _exp_2 = change()
local _exp_3 = x
local e = max(_exp_2, _exp_3, change())
return nil
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local xs = { 1 }
local text = "abc"
local function change()
	xs = {}
	text = "xyz"
	return 1
end
local _exp = xs
table.insert(_exp, change() + 1, 7)
local _exp_1 = xs
table.insert(_exp_1, change())
local _exp_2 = text
local tail = string.sub(_exp_2, change())
local saved = xs
table.insert(saved, change())
return nil
-- CASE 18
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function change()
	box = other
	return 2
end
local saved = box
local _self = box
_self:get(change())
saved:get(change())
box:get(math.abs(2))
return nil
-- CASE 19
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#array)
for _k, _v in array do
	_newValue[_k] = callback(_v, _k - 1, array)
end
-- ▲ ReadonlyArray.map ▲
local result = _newValue
return nil
-- CASE 20
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _arg0 = value()
local _arg1 = value()
-- ▼ Array.push ▼
table.insert(array, _arg0)
table.insert(array, _arg1)
-- ▲ Array.push ▲
return nil
-- CASE 21
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Example
do
	Example = setmetatable({}, {
		__tostring = function()
			return "Example"
		end,
	})
	Example.__index = Example
	function Example.new(...)
		local self = setmetatable({}, Example)
		return self:constructor(...) or self
	end
	function Example:constructor()
		self.track = animator:LoadAnimation(animation)
	end
end
return nil
-- CASE 22
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in values do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
workspace:SetAttribute("size", _size)
return nil
-- CASE 23
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _self = part
local _exp = { 1 }
local _arg0 = function()
	part = Instance.new("Part")
	return 7
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
_self:SetAttribute("value", _newValue[1])
return nil
-- CASE 24
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _result = model
if _result ~= nil then
	local _result_1 = model
	if _result_1 ~= nil then
		_result_1 = _result_1:GetAttribute("MaxHealth")
	end
	local _condition = _result_1
	if _condition == nil then
		_condition = props.maxHealth
	end
	_result:SetAttribute("Health", _condition)
end
return nil
-- CASE 25
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = a - (b + c)
return nil
-- CASE 26
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _result = model
if _result ~= nil then
	-- ▼ ReadonlySet.size ▼
	local _size = 0
	for _ in values do
		_size += 1
	end
	-- ▲ ReadonlySet.size ▲
	_result:SetAttribute("size", _size)
end
return nil
-- CASE 27
-- Compiled with roblox-ts v3.0.0-dev-d850993
local obj = {
	f = function()
		return 1
	end,
}
local function key()
	obj = {
		f = function()
			return 2
		end,
	}
	return "f"
end
local saved = obj
local _exp = obj
local _a = _exp[key()]
if _a ~= nil then
	_a = _a()
end
local a = _a
local _b = saved[key()]
if _b ~= nil then
	_b = _b()
end
local b = _b
return nil
-- CASE 28
-- Compiled with roblox-ts v3.0.0-dev-d850993
local i = 0
local _result = xs
if _result ~= nil then
	local _ = table.find(_result, bump()) ~= nil
end
local _result_1 = xs
if _result_1 ~= nil then
	local _original = i
	i += 1
	local _ = (table.find(_result_1, _original, bump() + 1) or 0) - 1
end
local _result_2 = value
if _result_2 ~= nil then
	local _ = _result_2 // divisors[bump()]
end
local _result_3 = value
if _result_3 ~= nil then
	i += 1
end
return nil
-- CASE 29
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = table.concat(array, if separator == nil then ", " else separator)
return nil
-- CASE 30
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _result = model
if _result ~= nil then
	-- ▼ ReadonlySet.size ▼
	local _size = 0
	for _ in values do
		_size += 1
	end
	-- ▲ ReadonlySet.size ▲
	_result:SetAttribute("size", _size)
end
return nil
-- CASE 31
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _result = model
if _result ~= nil then
	local _exp = { 1 }
	local _arg0 = function()
		model = nil
		return 7
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	_result:SetAttribute("value", _newValue[1])
end
return nil
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _result = object
if _result ~= nil then
	local _fn = _result.SetAttribute
	local _exp = { 1 }
	local _arg0 = function()
		object.SetAttribute = function(self) end
		return 7
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	_fn(_result, "value", _newValue[1])
end
return nil
-- CASE 33
-- Compiled with roblox-ts v3.0.0-dev-d850993
local min = math.min
local _exp = min()
local _exp_1 = { 1 }
local _arg0 = function()
	return 2
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp_1)
for _k, _v in _exp_1 do
	_newValue[_k] = _arg0(_v, _k - 1, _exp_1)
end
-- ▲ ReadonlyArray.map ▲
local result = { _exp, _newValue[1] }
return nil
-- CASE 34
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _exp = array
local _arg0 = function(value, index, original)
	array = {}
	assert(original ~= array)
end
for _k, _v in _exp do
	_arg0(_v, _k - 1, _exp)
end
return nil
-- CASE 35
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- ▼ ReadonlyArray.reduce ▼
local _result = 0
for _i = 1, #array do
	_result = callback(_result, array[_i], _i - 1, array)
end
-- ▲ ReadonlyArray.reduce ▲
local result = _result
return nil
-- CASE 36
-- Compiled with roblox-ts v3.0.0-dev-d850993
local library = {
	floor = function(n)
		return n
	end,
}
local _fn = library.floor
local _exp = { 1 }
local _arg0 = function()
	library.floor = function()
		return 99
	end
	return 2
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#_exp)
for _k, _v in _exp do
	_newValue[_k] = _arg0(_v, _k - 1, _exp)
end
-- ▲ ReadonlyArray.map ▲
local result = _fn(_newValue[1])
return nil
-- CASE 37
-- Compiled with roblox-ts v3.0.0-dev-d850993
local _fn = object.SetAttribute
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in values do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
_fn(object, "size", _size)
return nil
-- CASE 38
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = table.concat(array, separator)
return nil
-- CASE 39
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = typeof((empty()))
return nil
-- CASE 40
-- Compiled with roblox-ts v3.0.0-dev-d850993
table.insert(array, value())
return nil
-- CASE 41
-- Compiled with roblox-ts v3.0.0-dev-d850993
map.key = value()
return nil
-- REFUSED 42
2:29: TS2307: Cannot find module './stableImports' or its corresponding type declarations.
-- CASE 43
-- Compiled with roblox-ts v3.0.0-dev-d850993
local Example
do
	Example = setmetatable({}, {
		__tostring = function()
			return "Example"
		end,
	})
	Example.__index = Example
	function Example.new(...)
		local self = setmetatable({}, Example)
		return self:constructor(...) or self
	end
	function Example:constructor()
		self.value = 0
	end
	function Example:update()
		self.value = math.random()
	end
end
return nil
-- CASE 44
-- Compiled with roblox-ts v3.0.0-dev-d850993
local words = string.split(object.text, ",")
return nil
-- CASE 45
-- Compiled with roblox-ts v3.0.0-dev-d850993
local tuple = { 9 }
local _spread0 = unpack(tuple)
table.insert(array, 1, _spread0)
return nil
-- CASE 46
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function compare(value, object)
	return value + object.value
end
return nil
-- CASE 47
-- Compiled with roblox-ts v3.0.0-dev-d850993
local result = a + change()
return nil
