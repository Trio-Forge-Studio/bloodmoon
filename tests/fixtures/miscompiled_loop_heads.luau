-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function in the head of a loop that reads a variable the head declares after it. Luau takes the name for a global in what
-- roblox-ts writes.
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
		if not (i < 2) then
			break
		end
		print(f())
		_i = i
	end
end
-- Its own name.
do
	local _countCopy
	_countCopy = function(n)
		return if n > 0 then 1 + _countCopy(n - 1) else 0
	end
	local i = 0
	local _count = _countCopy
	local _shouldIncrement = false
	while true do
		local count = _count
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		print(count(i + 3))
		_count = count
	end
end
-- More than one, a pattern, and one without a value.
do
	local _aCopy, _bCopy
	local sum = function()
		return _aCopy + _bCopy
	end
	local _binding = { 1, 2 }
	_aCopy = _binding[1]
	_bCopy = _binding[2]
	local i = 0
	local _a = _aCopy
	local _b = _bCopy
	local _shouldIncrement = false
	while true do
		local a = _a
		local b = _b
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		print(sum())
		_a = a
		_b = b
	end
end
do
	local _fiveCopy
	local _binding = { function()
		return _fiveCopy
	end, 5 }
	local get = _binding[1]
	_fiveCopy = _binding[2]
	local i = 0
	local _five = _fiveCopy
	local _shouldIncrement = false
	while true do
		local five = _five
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		print(get())
		_five = five
	end
end
local none = {
	last = 7,
}
do
	local _lastCopy
	local get = none.get
	if get == nil then
		get = function()
			return _lastCopy
		end
	end
	_lastCopy = none.last
	local i = 0
	local _last = _lastCopy
	local _shouldIncrement = false
	while true do
		local last = _last
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		print(get())
		_last = last
	end
end
do
	local _heldCopy
	local f = function()
		return _heldCopy
	end
	local i = 0
	local _held = _heldCopy
	local _shouldIncrement = false
	while true do
		local held = _held
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 2) then
			break
		end
		held = i
		print((f()), held)
		_held = held
	end
end
-- Each turn has its own, which the function of the head does not see, but those of the body do.
local kept = {}
do
	local _iCopy
	local _f = function()
		return _iCopy
	end
	_iCopy = 0
	local _i = _iCopy
	local _shouldIncrement = false
	while true do
		local f = _f
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 3) then
			break
		end
		table.insert(kept, function()
			return i * 10 + f()
		end)
		if i == 1 then
			_f = f
			_i = i
			continue
		end
		i += 0
		_f = f
		_i = i
	end
end
for _, f in kept do
	print(f())
end
-- The same where the turn ends inside of a `switch`.
local turns = {}
do
	local _iCopy
	local _f = function()
		return _iCopy
	end
	_iCopy = 0
	local _i = _iCopy
	local _shouldIncrement = false
	while true do
		local f = _f
		local i = _i
		if _shouldIncrement then
			i += 1
		else
			_shouldIncrement = true
		end
		if not (i < 4) then
			break
		end
		table.insert(turns, function()
			return i * 10 + f()
		end)
		if i == 1 then
			_f = f
			_i = i
			continue
		elseif i == 2 then
			i += 0
		else
			print("turn", i)
		end
		print("after", i)
		_f = f
		_i = i
	end
end
for _, f in turns do
	print(f())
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
