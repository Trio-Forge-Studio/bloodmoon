-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a mapped type inside itself came from, however deep: TypeScript works out each part when
-- something looks at it.
local function same(value)
	return value
end
local function merge(value, part)
	return part
end
local function taken(boxes, read)
	return read(boxes)
end
local settings = same({
	a = {
		b = {
			c = {
				d = {
					e = {
						f = {
							g = {
								h = {
									list = { "some" },
								},
							},
						},
					},
				},
			},
		},
	},
})
local deepest = settings.a.b.c.d.e.f.g.h
print(if deepest.list then "list" else "none")
local root = {
	kids = {},
	name = {
		text = "root",
	},
}
root.next = root
local loop = same(root)
print(if loop.next.next.next.next.next.next.next.next.name then "named" else "none")
print(#loop.next.next.next.next.next.next.next.next.kids)
local merged = merge({
	a = {
		b = {
			c = {
				d = {
					e = {
						f = {
							g = 1,
						},
					},
				},
			},
		},
	},
}, {
	a = {
		b = {
			c = {
				d = {
					e = {
						f = {
							g = 0,
						},
					},
				},
			},
		},
	},
})
local _value = merged.a.b.c.d.e.f.g
print(if _value ~= 0 and _value == _value and _value then "some" else "zero")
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
local _value_1 = values.text
print(if _value_1 ~= "" and _value_1 then "text" else "empty", values.count + 1, values.inner.value + 1)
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
local _value_2 = filling.tail
print(_exp, if _value_2 ~= 0 and _value_2 == _value_2 and _value_2 then "some" else "zero", filling.tail + 1)
local head = filling.head
print(if head ~= "" and head then string.upper(head) else "no head")
return nil
