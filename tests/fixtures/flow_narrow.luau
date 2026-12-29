-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a test says about a value, in the forms TypeScript understands.
local function area(shape)
	if shape.kind == "circle" then
		return shape.radius * shape.radius
	elseif "square" == shape.kind then
		return shape.side * shape.side
	end
	local sum = 0
	for _, inner in shape.shapes do
		sum += area(inner)
	end
	return sum
end
local function unwrap(result)
	if result.ok then
		return result.value
	end
	local why = result.why
	return why
end
local function unwrapNot(result)
	return if not result.ok then result.why else result.value
end
local function unwrapTrue(result)
	return if result.ok == true then result.value else result.why
end
local function load(from)
	if from.why ~= nil then
		return from.why + 1
	end
	return from.data .. "!"
end
local function loadTruthy(from)
	local _value = from.data
	if _value ~= "" and _value then
		return from.data
	end
	return from.why
end
local function levels(x)
	local _exp = x.level
	repeat
		if _exp == 0 then
			return x.zero
		end
		if _exp == 1 then
			return x.one
		end
		return x.level
	until true
end
local function aliased(shape, name)
	local isCircle = shape.kind == "circle"
	local named = name ~= nil and name ~= ""
	if isCircle and named then
		return tostring(shape.radius) .. name
	end
	local kind = shape.kind
	if kind == "square" then
		return shape.side
	end
	return nil
end
local function paired(shape, result)
	local kind = shape.kind
	if kind == "circle" then
		return shape.radius
	end
	return shape.side
end
local function chains(node)
	local _result = node
	if _result ~= nil then
		_result = _result.next
		if _result ~= nil then
			_result = _result.name
		end
	end
	if _result ~= nil then
		return node.next.name
	end
	local _result_1 = node
	if _result_1 ~= nil then
		_result_1 = _result_1.value
	end
	if _result_1 == 3 then
		return node.value
	end
	local _result_2 = node
	if _result_2 ~= nil then
		_result_2 = _result_2.next
	end
	if _result_2 then
		return node.next.value + node.value
	end
	local _result_3 = node
	if _result_3 ~= nil then
		_result_3 = _result_3.next
		if _result_3 ~= nil then
			_result_3 = _result_3.next
		end
	end
	if _result_3 == nil then
		return node
	end
	return node.next
end
local function same(a, b)
	if a == b then
		return a .. b
	end
	return a
end
local function literals(x)
	if x == "a" or x == "b" then
		return x
	end
	if x ~= nil then
		return x
	end
	return x
end
local function truthy(s, n, b)
	local _condition = s
	if not (_condition ~= "" and _condition) then
		_condition = "none"
	end
	local x = _condition
	local _condition_1 = n
	if _condition_1 == nil then
		_condition_1 = 0
	end
	local y = _condition_1
	local z = b and 1
	local _condition_2 = s
	if _condition_2 ~= "" and _condition_2 then
		_condition_2 = #s
	end
	local w = _condition_2
	if not (s ~= "" and s) then
		return s
	end
	if not (n ~= 0 and n == n and n) then
		return n
	end
	if not b then
		return b
	end
	return { x, y, z, w }
end
local function either(a, b)
	if a ~= nil or b ~= nil then
		local _condition = a
		if _condition == nil then
			_condition = b
		end
		return _condition
	end
	if not (a == nil and b == nil) then
		return a
	end
	return b
end
local function assigned(x)
	x = "text"
	local one = x
	x = 3
	local two = x
	x = nil
	local three = x
	if x == nil then
		x = 5
	end
	return { one, two, three, x }
end
local function keys(map, i, list)
	local key = "a"
	if map[key] ~= nil then
		return map[key]
	end
	local _value = map.b
	if _value ~= "" and _value then
		return map.b
	end
	if list[1] ~= nil then
		return list[1]
	end
	local at = i
	if list[at + 1] ~= nil then
		return list[at + 1]
	end
	return nil
end
local function calls(node)
	local _first = node.run
	if _first ~= nil then
		_first = _first()
	end
	local first = _first
	if node.run then
		return node.run()
	end
	return first
end
local function switchTrue(x)
	repeat
		local _caseValue = x == nil
		if true == _caseValue then
			return x
		end
		local _caseValue_1 = x == 5
		if true == _caseValue_1 then
			return x
		end
		return x
	until true
end
print(area({
	kind = "circle",
	radius = 2,
}), unwrap({
	ok = true,
	value = 1,
}), unwrapNot({
	ok = false,
	why = "e",
}))
print(unwrapTrue({
	ok = true,
	value = 1,
}), load({
	data = "d",
}), (loadTruthy({
	why = 4,
})), levels({
	level = 2,
}))
print((aliased({
	kind = "square",
	side = 1,
}, "n")), paired({
	kind = "square",
	side = 1,
}, {
	ok = true,
	value = 1,
}))
print((chains({
	value = 3,
})), same("a", "a"), (literals("c")), (truthy("s", 1, true)), (either(nil, "b")))
print(assigned(1), (keys({
	a = 1,
}, 0, { "x" })), (calls({
	value = 1,
})), (switchTrue(5)))
return nil
