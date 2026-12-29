-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Functions and classes whose bound is made of what they take and give themselves.
local function passed(p, t)
	t(unpack(p))
	local _array = {}
	local _length = #_array
	table.move(p, 1, #p, _length + 1, _array)
	local copy = _array
	local _array_1 = { 1 }
	local _length_1 = #_array_1
	local _pLength = #p
	table.move(p, 1, _pLength, _length_1 + 1, _array_1)
	_length_1 += _pLength
	_array_1[_length_1 + 1] = 2
	local more = _array_1
	print(if p then 1 else 2, p or 1, not p, #copy, #more)
	return copy
end
local function made(p, t)
	return { p or 1, if p then 1 else 2, t.new() or p }
end
local Empty
do
	Empty = setmetatable({}, {
		__tostring = function()
			return "Empty"
		end,
	})
	Empty.__index = Empty
	function Empty.new(...)
		local self = setmetatable({}, Empty)
		return self:constructor(...) or self
	end
	function Empty:constructor()
		self.kind = "empty"
	end
end
passed({ "a", 2 }, (function(a, b)
	return print(a, b)
end))
print((made(Empty.new(), Empty)[1]).kind)
return {
	passed = passed,
	made = made,
}
