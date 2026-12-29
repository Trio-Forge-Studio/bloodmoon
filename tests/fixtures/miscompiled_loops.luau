-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Writes to the variable of a counting loop, some of which roblox-ts does not see.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
show("spread", function()
	local turns = 0
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 9) then
				break
			end
			local _binding = { 20 }
			local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
			i = _binding_1[1]
			turns += 1
		end
	end
	return turns
end)
show("!", function()
	local turns = 0
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 9) then
				break
			end
			i += 20
			turns += 1
		end
	end
	return turns
end)
show("cast", function()
	local turns = 0
	do
		local i = 9
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i -= 2
			else
				_shouldIncrement = true
			end
			if not (i > 0) then
				break
			end
			i = -20
			turns += 1
		end
	end
	return turns
end)
show("in a pattern", function()
	local turns = 0
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 9) then
				break
			end
			i = 20
			turns += 1
		end
	end
	return turns
end)
show("by itself", function()
	local turns = 0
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
			if not (i < 9) then
				break
			end
			i = 20
			turns += 1
			_i = i
		end
	end
	return turns
end)
show("in a plain pattern", function()
	local turns = 0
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
			if not (i < 9) then
				break
			end
			i = 20
			turns += 1
			_i = i
		end
	end
	return turns
end)
show("a limit that is not known", function()
	local turns = 0
	local limit = #"nine letters"
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < limit) then
				break
			end
			i += 20
			turns += 1
		end
	end
	return turns
end)
show("read in the same turn", function()
	local seen = {}
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 9) then
				break
			end
			i += 20
			table.insert(seen, i)
			break
		end
	end
	return seen
end)
return nil
