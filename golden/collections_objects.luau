-- Compiled with roblox-ts v3.0.0
local _object = table.clone(point)
setmetatable(_object, nil)
local a = _object
local _object_1 = {}
if maybe then
	for _k, _v in maybe do
		_object_1[_k] = _v
	end
end
local b = _object_1
local _object_2 = {}
if maybe then
	for _k, _v in maybe do
		_object_2[_k] = _v
	end
end
_object_2.z = 1
local c = _object_2
local _object_3 = {
	z = 1,
}
if maybe then
	for _k, _v in maybe do
		_object_3[_k] = _v
	end
end
local d = _object_3
local _object_4 = {}
if either then
	for _k, _v in either do
		_object_4[_k] = _v
	end
end
for _k, _v in point do
	_object_4[_k] = _v
end
local e = _object_4
local _object_5 = {}
local _spread = make()
if _spread then
	for _k, _v in _spread do
		_object_5[_k] = _v
	end
end
local f = _object_5
local _object_6 = table.clone(point)
setmetatable(_object_6, nil)
local _spread_1 = make()
if _spread_1 then
	for _k, _v in _spread_1 do
		_object_6[_k] = _v
	end
end
if maybe then
	for _k, _v in maybe do
		_object_6[_k] = _v
	end
end
local g = _object_6
local _object_7 = {}
if text ~= "" and text then
	for _k, _v in text do
		_object_7[_k] = _v
	end
end
local h = _object_7
local _object_8 = table.clone({
	x = 1,
})
setmetatable(_object_8, nil)
local i = _object_8
local _object_9 = table.clone({
	x = 1,
})
setmetatable(_object_9, nil)
_object_9.x = 2
if maybe then
	for _k, _v in maybe do
		_object_9[_k] = _v
	end
end
local j = _object_9
local function copy(from, more)
	local _object_10 = {}
	if from then
		for _k, _v in from do
			_object_10[_k] = _v
		end
	end
	local _object_11 = {}
	if more then
		for _k, _v in more do
			_object_11[_k] = _v
		end
	end
	return { _object_10, _object_11 }
end
print(a, b, c, d, e, f, g, h, i, j, copy(point))
if typeof(value) == "Vector3" then
	local _exp = value.X
	local _vector3 = Vector3.new()
	print(_exp, value + _vector3)
end
if typeof(value) == "CFrame" then
	print(value * value)
end
if typeof(value) == "UDim2" or typeof(value) == "UDim" then
	print(value)
end
if type(value) == "function" then
	print((value(1)))
end
if type(value) == "nil" then
	print(value)
end
if type(value) == "table" then
	print(value)
end
return nil
