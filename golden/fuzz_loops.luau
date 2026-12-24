-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Loops, patterns and keys that generated programs got wrong.
-- A method's decorators and its key are inside it, so they keep the variable of the loop.
do
	local _i = 1
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += i
		else
			_shouldIncrement = true
		end
		if not (i < 9) then
			break
		end
		local Marked
		do
			Marked = setmetatable({}, {
				__tostring = function()
					return "Marked"
				end,
			})
			Marked.__index = Marked
			function Marked.new(...)
				local self = setmetatable({}, Marked)
				return self:constructor(...) or self
			end
			function Marked:constructor()
			end
			function Marked:kept()
			end
			local _descriptor = mark(i)(Marked, "kept", {
				value = Marked.kept,
			})
			if _descriptor then
				Marked.kept = _descriptor.value
			end
		end
		print(Marked)
		_i = i
	end
end
do
	local _i = 1
	local _shouldIncrement = false
	while true do
		local i = _i
		if _shouldIncrement then
			i += i
		else
			_shouldIncrement = true
		end
		if not (i < 9) then
			break
		end
		local Named
		do
			Named = setmetatable({}, {
				__tostring = function()
					return "Named"
				end,
			})
			Named.__index = Named
			function Named.new(...)
				local self = setmetatable({}, Named)
				return self:constructor(...) or self
			end
			function Named:constructor()
			end
			Named[i] = function(self) end
		end
		print(Named, {
			[i] = function(self) end,
		})
		_i = i
	end
end
do
	local i = 1
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			i += i
		else
			_shouldIncrement = true
		end
		if not (i < 9) then
			break
		end
		local Free
		do
			Free = setmetatable({}, {
				__tostring = function()
					return "Free"
				end,
			})
			Free.__index = Free
			function Free.new(...)
				local self = setmetatable({}, Free)
				return self:constructor(...) or self
			end
			function Free:constructor()
				self.held = 1
			end
			mark(i)(Free, "held")
		end
		print(Free)
	end
end
-- What `never` holds is `never`.
for _, _binding in {} do
	local n = _binding.n
	local s = _binding.s
	if s == nil then
		s = 1 - n
	end
	print(n, s)
end
local a = never.a
local _binding = never.b
local c = _binding.c
local text = a
print(text, c + 1)
-- A name or a path may be the key of a field, whatever it holds.
local Keyed
do
	Keyed = setmetatable({}, {
		__tostring = function()
			return "Keyed"
		end,
	})
	Keyed.__index = Keyed
	function Keyed.new(...)
		local self = setmetatable({}, Keyed)
		return self:constructor(...) or self
	end
	function Keyed:constructor()
		self[count] = 1
	end
	Keyed[at.x] = 2
end
print(Keyed.new())
local _ = { 1 }
local _1 = 1
for _2, x in { 1, 2 } do
	for _3, x in { 3 } do
		print(x)
	end
end
for _2, later in { function()
	return later
end } do
	print(later)
end
-- A loop over `$range` goes by the type of what is called.
for i = 1, 2 do
	print(i)
end
for i = 3, 1, -1 do
	print(i)
end
for i = 1, 2 do
	print(i)
end
return nil
