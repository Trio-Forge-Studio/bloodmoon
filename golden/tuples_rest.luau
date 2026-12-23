-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `...` over what gives several values at once.
local _binding = { many() }
local m1 = _binding[1]
local m2 = table.move(_binding, 2, #_binding, 1, {})
local _value = { pairs() }
local _done = _value[1] == nil
local p1 = if _done then nil else _value
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_1 = { pairs() }
		if _value_1[1] == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_1
	end
end
local p2 = _rest
local _value_1 = pairs()
local _done_1 = _value_1 == nil
local _value_2
if not _done_1 then
	local _value_3 = { pairs() }
	_done_1 = _value_3[1] == nil
	_value_2 = if _done_1 then nil else _value_3
end
local p3 = _value_2
local wrap
local function first()
	local _binding_1 = { wrap() }
	local a = _binding_1[1]
	local b = table.move(_binding_1, 2, #_binding_1, 1, {})
	return { a, b }
end
return {
	first = first,
	m1 = m1,
	m2 = m2,
	p1 = p1,
	p2 = p2,
	p3 = p3,
}
