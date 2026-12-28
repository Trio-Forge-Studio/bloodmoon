-- Compiled with roblox-ts v3.0.0-dev-d850993
-- 3124, 3132: the left side of a loop's condition, and closures that hold what its head declares.
local LIMIT = 10
local function sides()
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i * 2 < LIMIT) then
				break
			end
			print(i)
		end
	end
	local j = 0
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (j < LIMIT) then
				break
			end
			j += 3
		end
	end
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i + 1 < LIMIT) then
				break
			end
			print(i)
		end
	end
	do
		local i = 9
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i -= 1
			else
				_shouldIncrement = true
			end
			if not (i - 1 >= 0) then
				break
			end
			print(i)
		end
	end
end
local function heads()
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
			if not (i < 3) then
				break
			end
			print(f())
			_i = i
		end
	end
	do
		local _iCopy
		local f = function()
			return _iCopy
		end
		_iCopy = 0
		local _i = _iCopy
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			print(f())
			_i = i
		end
	end
	do
		local _iCopy = num()
		local j = (function()
			return _iCopy
		end)()
		local _i = _iCopy
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				local _original = i
				i += 1
				local _original_1 = j
				j += 1
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			print(j)
			_i = i
		end
	end
	do
		local _iCopy = 0
		local _fCopy = function()
			return _iCopy
		end
		local _g = function()
			return _fCopy
		end
		local _i = _iCopy
		local _f = _fCopy
		local _shouldIncrement = false
		while true do
			local i = _i
			local f = _f
			local g = _g
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			run(function()
				return print(i, f, g)
			end)
			_i = i
			_f = f
			_g = g
		end
	end
	do
		local _aCopy
		local _binding = { 0, function()
			return _aCopy
		end }
		_aCopy = _binding[1]
		local b = _binding[2]
		local _a = _aCopy
		local _shouldIncrement = false
		while true do
			local a = _a
			if _shouldIncrement then
				a += 1
			else
				_shouldIncrement = true
			end
			if not (a < 3) then
				break
			end
			print(b())
			_a = a
		end
	end
	do
		local _binding = {
			x = 1,
		}
		local _xCopy = _binding.x
		local y = _binding.y
		if y == nil then
			y = function()
				return _xCopy
			end
		end
		local _x = _xCopy
		local _shouldIncrement = false
		while true do
			local x = _x
			if _shouldIncrement then
				x += 1
			else
				_shouldIncrement = true
			end
			if not (x < 3) then
				break
			end
			print(y())
			_x = x
		end
	end
	do
		local _iCopy = 0
		local o = {
			get = function()
				return _iCopy
			end,
			i = 3,
		}
		local _i = _iCopy
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < o.i) then
				break
			end
			print(o.get())
			_i = i
		end
	end
	-- Its step changes the variable of the first round, so nothing but the `break` ends it.
	do
		local _iCopy
		local step = function()
			local _original = _iCopy
			_iCopy += 1
			return _original
		end
		_iCopy = 0
		local _i = _iCopy
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				step()
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			print(i)
			if step() > 0 then
				break
			end
			_i = i
		end
	end
	do
		local _againCopy
		local _iCopy = 0
		_againCopy = function()
			return if _iCopy > 1 then _iCopy else _againCopy()
		end
		local _i = _iCopy
		local _again = _againCopy
		local _shouldIncrement = false
		while true do
			local i = _i
			local again = _again
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			print(again)
			_i = i
			_again = again
		end
	end
end
return {
	sides = sides,
	heads = heads,
}
