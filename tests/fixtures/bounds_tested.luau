-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is tested, joined and iterated by the bound of its type, not by the type as written.
local function any_defined(x, y)
	local _exp = if x ~= 0 and x == x and x ~= "" and x then 1 else 2
	local _exp_1 = not (x ~= 0 and x == x and x ~= "" and x)
	local _condition = x
	if not (_condition ~= 0 and _condition == _condition and _condition ~= "" and _condition) then
		_condition = 5
	end
	return { _exp, _exp_1, _condition, if y ~= 0 and y == y and y ~= "" and y then 1 else 2, not (y ~= 0 and y == y and y ~= "" and y) }
end
print(any_defined(0, "")[1], any_defined("", 1)[2], any_defined(0, 0)[3], any_defined("a", 0)[4], any_defined(1, 1)[5])
local function label(x, n)
	if x ~= "" and x then
		print(x)
	end
	return not (x ~= "" and x) or n
end
print(label("", 1), label("b", 2))
local function solid(x, y)
	return if x ~= 0 and x == x and x then not (y ~= 0 and y == y and y) else y
end
print(solid(0, 3), solid(1, 0))
local function upper(x, y, z)
	local out = { if x ~= "" and x then 1 else 2, if y ~= "" and y then 1 else 2, if z then 1 else 2 }
	for c in string.gmatch(x, utf8.charpattern) do
		print(c)
	end
	return out
end
local three = upper("AB", "", "a")
print(three[1], three[2], three[3])
local function narrowed(x, y)
	return if type(x) == "number" then x + 1 else `{x}{y}`
end
print(narrowed("a", 1))
local function branded(x)
	return table.concat({ x, x }, "-")
end
print(branded(4))
-- `Readonly<T>` of a list is a list.
local function listed(x)
	for _, v in x do
		print(v)
	end
	local first = x[1]
	local others = table.move(x, 2, #x, 1, {})
	local _exp = #x
	local _exp_1 = #x == 0
	local _exp_2 = x[1] == first
	local _exp_3 = #others
	local _array = {}
	local _length = #_array
	local _xLength = #x
	table.move(x, 1, _xLength, _length + 1, _array)
	_length += _xLength
	_array[_length + 1] = 1
	print(_exp, _exp_1, _exp_2, _exp_3, #_array)
	return x[#x]
end
print((listed({ 1, 2, 3 })))
local function mapped(x)
	local _arg0 = function(v)
		return string.upper(v)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#x)
	for _k, _v in x do
		_newValue[_k] = _arg0(_v, _k - 1, x)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, "")
end
print(mapped({ "a", "b" }))
local function looked(x, from)
	return from[x]
end
print(looked(1, {
	a = 1,
}))
local function copied(x)
	local _object = table.clone(x)
	setmetatable(_object, nil)
	return _object.count
end
print(copied({
	count = 7,
}))
return {
	any_defined = any_defined,
	label = label,
	solid = solid,
	upper = upper,
	narrowed = narrowed,
	branded = branded,
	listed = listed,
	mapped = mapped,
	looked = looked,
	copied = copied,
}
