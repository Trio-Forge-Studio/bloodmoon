-- Compiled with roblox-ts v3.0.0
local i = 0
local m1 = {}
local m2 = {
	a = 1,
	b = 2,
}
local m3 = {
	["a b"] = 1,
}
local m4 = {
	[1] = "x",
	[i] = "y",
}
local _map = {}
for _, _v in pairsList do
	_map[_v[1]] = _v[2]
end
local m5 = _map
local _map_1 = {}
for _, _v in make() do
	_map_1[_v[1]] = _v[2]
end
local m6 = _map_1
local m7 = {}
local _array = {}
local _length = #_array
local _pairsListLength = #pairsList
table.move(pairsList, 1, _pairsListLength, _length + 1, _array)
_length += _pairsListLength
_array[_length + 1] = { "z", 3 }
local _map_2 = {}
for _, _v in _array do
	_map_2[_v[1]] = _v[2]
end
local m8 = _map_2
local _original = i
i += 1
local m9 = {
	a = _original,
}
local _original_1 = i
i += 1
local _map_3 = {}
for _, _v in { { "a", _original_1 }, pairsList[1] } do
	_map_3[_v[1]] = _v[2]
end
local m10 = _map_3
local m11 = {
	["in"] = {
		deep = {
			[1] = true,
		},
	},
}
local s1 = {}
local s2 = {
	["a"] = true,
	["b"] = true,
	["c d"] = true,
}
local _exp = i
local _original_2 = i
i += 1
local s3 = {
	[1] = true,
	[2] = true,
	[_exp] = true,
	[_original_2] = true,
}
local _set = {}
for _, _v in xs do
	_set[_v] = true
end
local s4 = _set
local _set_1 = {}
local _array_1 = {}
local _length_1 = #_array_1
local _xsLength = #xs
table.move(xs, 1, _xsLength, _length_1 + 1, _array_1)
_length_1 += _xsLength
_array_1[_length_1 + 1] = 1
for _, _v in _array_1 do
	_set_1[_v] = true
end
local s5 = _set_1
local s6 = {}
local _set_2 = {}
for _, _v in { "a" } do
	_set_2[_v] = true
end
local s7 = _set_2
local _original_3 = i
i += 1
local _exp_1 = i
local _original_4 = i
i += 1
local s8 = {
	[_original_3] = true,
	[_exp_1] = true,
	[_original_4] = true,
}
local wm1 = setmetatable({}, {
	__mode = "k",
})
local wm2 = setmetatable({
	[key] = 1,
}, {
	__mode = "k",
})
local _original_5 = i
i += 1
local wm3 = setmetatable({
	[key] = _original_5,
}, {
	__mode = "k",
})
local ws1 = setmetatable({}, {
	__mode = "k",
})
local ws2 = setmetatable({
	[key] = true,
	[key2] = true,
}, {
	__mode = "k",
})
local _set_3 = {}
local _array_2 = {}
local _length_2 = #_array_2
local _array_3 = { key }
local _Length = #_array_3
table.move(_array_3, 1, _Length, _length_2 + 1, _array_2)
_length_2 += _Length
_array_2[_length_2 + 1] = key2
for _, _v in _array_2 do
	_set_3[_v] = true
end
local ws3 = setmetatable(_set_3, {
	__mode = "k",
})
local rm1 = {
	a = 1,
}
local rm2 = {}
local rs1 = {
	[1] = true,
	[2] = true,
}
local _set_4 = {}
for _, _v in xs do
	_set_4[_v] = true
end
local rs2 = _set_4
local a1 = {}
local a2 = table.create(5)
local a3 = table.create(5, 0)
local a4 = table.create(3, "x")
local _original_6 = i
i += 1
local _original_7 = i
i += 1
local a5 = table.create(_original_6, _original_7)
local typed = {}
local typedSet = {}
local _ = {}
local _map_4 = {}
for _1, _v in pairsList do
	_map_4[_v[1]] = _v[2]
end
local _set_5 = {}
for _1, _v in xs do
	_set_5[_v] = true
end
table.create(3)
-- ▼ ReadonlyMap.size ▼
local _size = 0
for _1 in {
	a = 1,
} do
	_size += 1
end
-- ▲ ReadonlyMap.size ▲
print(_size, ({
	[1] = true,
})[1] ~= nil, #table.create(3));
({}).a = 1
local _exp_2 = {}
_exp_2[1] = true
_exp_2[2] = true
for k, v in {
	a = 1,
} do
	print(k, v)
end
for v in {
	[1] = true,
	[2] = true,
} do
	print(v)
end
local _array_4 = {}
local _length_3 = #_array_4
local _set_6 = {}
for _1, _v in xs do
	_set_6[_v] = true
end
for _v in _set_6 do
	_length_3 += 1
	_array_4[_length_3] = _v
end
local _array_5 = {}
local _length_4 = 0
for _v in {
	[1] = true,
	[2] = true,
} do
	_length_4 += 1
	_array_5[_length_4] = _v
end
print(_array_4, unpack(_array_5))
print(`{({
	[1] = true,
})} {({
	a = 1,
})}`)
local _object = {
	a = {},
}
local _left = "b"
local _original_8 = i
i += 1
_object[_left] = {
	x = _original_8,
}
_object.c = { {
	[1] = true,
} }
print(_object)
local v1 = Vector3.new()
local v2 = Vector3.new(1, 2, 3)
local _vector3 = Vector3.new(1, 2, 3)
local _original_9 = i
i += 1
local _vector3_1 = Vector3.new(_original_9, i, 0)
local v3 = (_vector3 + _vector3_1) * 2
local _cFrame = CFrame.new(0, 1, 0)
local _cFrame_1 = CFrame.new(v1)
local cf = _cFrame * _cFrame_1 + v2
local _uDim2 = UDim2.new(0, i, 1, 0)
local _uDim2_1 = UDim2.new(UDim.new(), UDim.new(1, 2))
local ud = _uDim2 + _uDim2_1
local _exp_3 = Vector2.new(1, 1).Magnitude
local _vector2int16 = Vector2int16.new(1, 2)
local _vector2int16_1 = Vector2int16.new()
print(_exp_3, _vector2int16 + _vector2int16_1, Vector3int16.new(1))
local _zero = Vector3.zero
local _one = Vector3.one
print(_zero + _one, CFrame.identity, UDim2.fromScale(1, 1).X.Scale)
Vector3.new(1)
return nil
