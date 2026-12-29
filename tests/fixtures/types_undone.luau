-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a mapped type is undone to adds no `undefined` to what may be left out.
local function taken(boxes, read)
	return read(boxes)
end
local values = taken({
	text = {
		value = "",
	},
	count = {
		value = 5,
	},
	inner = {
		value = {
			value = 1,
		},
	},
}, function(boxes)
	return {
		text = boxes.text.value,
		count = boxes.count.value,
		inner = boxes.inner.value,
	}
end)
local _value = values.text
print(if _value ~= "" and _value then "text" else "empty", values.count + 1, values.inner.value + 1)
local function filled(slots, read)
	return read(slots)
end
local slots = {
	head = {
		value = "abc",
	},
	tail = {
		value = 0,
	},
}
local filling = filled(slots, function(held)
	local _object = {}
	local _left = "head"
	local _result = held.head
	if _result ~= nil then
		_result = _result.value
	end
	_object[_left] = _result
	local _left_1 = "tail"
	local _result_1 = held.tail
	if _result_1 ~= nil then
		_result_1 = _result_1.value
	end
	_object[_left_1] = _result_1
	return _object
end)
local _exp = #filling.head
local _value_1 = filling.tail
print(_exp, if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then "some" else "zero", filling.tail + 1)
local head = filling.head
print(if head ~= "" and head then string.upper(head) else "no head")
return nil
