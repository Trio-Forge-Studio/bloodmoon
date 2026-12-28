-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function in the head of a loop that reads a variable the head declares after it.
do
	local f = function()
		return _iCopy
	end
	local _iCopy = 0
	local _i = _iCopy
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		print(f())
		_i = i
	end
end
-- Declared before it, the variable is found.
do
	local _iCopy = 0
	local f = function()
		return _iCopy
	end
	local _i = _iCopy
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		print(f())
		_i = i
	end
end
return nil
