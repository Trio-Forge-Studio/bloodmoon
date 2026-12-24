-- Compiled with roblox-ts v3.0.0-dev-d850993
do
	local i = 0
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		print(i)
	end
end
do
	local _i = 3
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i -= 2
		else
			_shouldIncrement = true
		end
		if not (i > 0) then
			break
		end
		if i == 1 then
			_i = i
			continue
		end
		task.defer(function()
			return print(i)
		end)
		_i = i
	end
end
return nil
