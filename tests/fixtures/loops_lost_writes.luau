-- Compiled with roblox-ts v3.0.0-dev-d850993
-- roblox-ts does not see these writes to the variable of a loop, so Luau's own loop goes on from
-- its own count: 4 turns, where JavaScript and Bloodmoon take 2.
local turns = 0
local function taken(what)
	print(what, turns)
	turns = 0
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
		if not (i < 4) then
			break
		end
		local _binding = { i + 1 }
		local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
		i = _binding_1[1]
		turns += 1
	end
end
taken("behind a rest")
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
		local _binding = {
			a = { 0, i + 1 },
		}
		local _binding_1 = _binding.a
		local _binding_2 = table.move(_binding_1, 1, #_binding_1, 1, {})
		i = _binding_2[2]
		turns += 1
	end
end
taken("behind a rest in a pattern")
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
		for _, _binding in { { i + 1 } } do
			local _binding_1 = table.move(_binding, 1, #_binding, 1, {})
			i = _binding_1[1]
			turns += 1
		end
	end
end
taken("behind a rest of a loop")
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
		i += 1
		turns += 1
	end
end
taken("under a mark")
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
		i += 1
		turns += 1
	end
end
taken("under a cast")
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
		i = i + 1
		turns += 1
	end
end
taken("under a mark in a pattern")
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
		local _binding = {
			i = i + 1,
		}
		i = _binding.i
		turns += 1
		_i = i
	end
end
taken("a name in patterns")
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
		local _binding = {
			a = i + 1,
		}
		i = _binding.a
		turns += 1
		_i = i
	end
end
taken("in parentheses")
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
		for _, _v in { i + 1 } do
			i = _v
			turns += 1
		end
		_i = i
	end
end
taken("a loop")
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
		for _, _binding in { { i + 1 } } do
			i = _binding[1]
			turns += 1
		end
		_i = i
	end
end
taken("a pattern of a loop")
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
		local add = function()
			local _original = i
			i += 1
			return _original
		end
		add()
		turns += 1
		_i = i
	end
end
taken("a function")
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
		local Add
		do
			Add = setmetatable({}, {
				__tostring = function()
					return "Add"
				end,
			})
			Add.__index = Add
			function Add.new(...)
				local self = setmetatable({}, Add)
				return self:constructor(...) or self
			end
			function Add:constructor()
			end
			do
				i += 1
			end
		end
		turns += 1
		_i = i
	end
end
taken("a class")
return nil
