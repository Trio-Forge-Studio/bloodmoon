-- Compiled with roblox-ts v3.0.0-dev-d850993
local calls = 0
local iterator
iterator = (function()
	calls += 1
	iterator = (function()
		error("replacement iterator", 0)
	end)
	return if calls <= 3 then calls else nil
end)
local _binding = iterator
local _value = _binding()
local _done = _value == nil
local first = _value
local _value_1
if not _done then
	local _value_2 = _binding()
	_done = _value_2 == nil
	_value_1 = _value_2
end
local second = _value_1
local _rest = {}
if not _done then
	local _length = 0
	while true do
		local _value_2 = _binding()
		if _value_2 == nil then
			break
		end
		_length += 1
		_rest[_length] = _value_2
	end
end
local rest = _rest
print(first, second, rest)
return nil
