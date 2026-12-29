-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An error in a default of an array pattern leaves the iterator open.
local closed = false
local Holes
do
	Holes = setmetatable({}, {
		__tostring = function()
			return "Holes"
		end,
	})
	Holes.__index = Holes
	function Holes.new(...)
		local self = setmetatable({}, Holes)
		return self:constructor(...) or self
	end
	function Holes:constructor()
	end
	function Holes:next()
		return {
			done = false,
			value = nil,
		}
	end
	Holes["return"] = function(self)
		closed = true
		return {
			done = true,
			value = nil,
		}
	end
	Holes["@@iterator"] = function(self)
		return self
	end
end
local fail = function()
	error("no default")
end
local ok = pcall(function()
	local _binding = Holes.new()
	local _iterator = _binding["@@iterator"](_binding)
	local _next = _iterator.next
	local _result = _next(_iterator)
	local _done = _result.done
	local a = if _done then nil else _result.value
	if a == nil then
		a = fail()
	end
	if not _done then
		_iterator["return"](_iterator)
	end
	print(a)
end)
print(ok)
print(closed)
return nil
