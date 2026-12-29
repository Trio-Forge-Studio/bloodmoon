-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a pattern writes behind a `...` counts as written for a loop. roblox-ts does not see it.
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 4) then
			break
		end
		local _binding = { i + 1 }
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		i = _binding_1[1]
		print(i)
	end
end
do
	local left = { 1, 2, 3 }
	while #left > 0 do
		print(#left)
		local _binding = left
		left = table.move(_binding, 2, #_binding, 1, {})
	end
end
do
	local rest = {
		a = 1,
		b = 2,
	}
	while rest.b ~= nil do
		print(rest.b)
		local _object = table.clone(rest)
		setmetatable(_object, nil)
		_object.b = nil
		local _binding = _object
		rest.b = _binding.b
		local _rest = {}
		for _key, _value in _binding do
			if _key ~= "b" then
				_rest[_key] = _value
			end
		end
		rest = _rest
	end
end
-- These it sees.
do
	local _i = 0
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 4) then
			break
		end
		i = i + 1
		print(i)
		_i = i
	end
end
do
	local _i = 0
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 4) then
			break
		end
		i = ({
			a = i + 1,
		}).a
		print(i)
		_i = i
	end
end
return nil
