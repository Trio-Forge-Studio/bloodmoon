-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Members read through types that wait for a type parameter.
local clicked = function(shown)
	return shown.clicked + 1
end
local function sign(packet, id)
	local _exp = packet.type
	repeat
		if _exp == "subscribe" then
			return {
				type = "subscribe",
				id = id,
			}
		end
		if _exp == "update" then
			return {
				type = "update",
				id = id,
				value = packet.value,
			}
		end
		error("no such packet")
	until true
end
local function label(row, change)
	local name = row.name
	local _rest = {}
	for _key, _value in row do
		if _key ~= "name" then
			_rest[_key] = _value
		end
	end
	local rest = _rest
	local _condition = change.size
	if _condition == nil then
		_condition = row.size
	end
	local size = _condition
	local _object = table.clone(row)
	setmetatable(_object, nil)
	local all = _object
	local _result = change.tags
	if _result ~= nil then
		_result = #_result
	end
	local _condition_1 = _result
	if _condition_1 == nil then
		_condition_1 = 0
	end
	return `{name}: {size + 1}, {_condition_1} {#all.name} {rest ~= nil}`
end
print(clicked({
	clicked = 1,
}))
print(sign({
	type = "update",
	value = 3,
}, 4).value, sign({
	type = "subscribe",
}, 5).id)
print(label({
	name = "a",
	size = 1,
}, {
	size = 4,
	tags = { "x" },
}))
return {
	sign = sign,
	label = label,
	clicked = clicked,
}
