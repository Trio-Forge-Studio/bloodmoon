-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Calls through `super`, tuples that macros and constructors give, and types that hold themselves.
local Derived
do
	local super = Base
	Derived = setmetatable({}, {
		__tostring = function()
			return "Derived"
		end,
		__index = super,
	})
	Derived.__index = Derived
	function Derived.new(...)
		local self = setmetatable({}, Derived)
		return self:constructor(...) or self
	end
	function Derived:constructor(...)
		super.constructor(self, ...)
	end
	function Derived:run(n)
		super.callback(n)
		super.callback(n)
		super.method(self, n)
		local _original = n
		n += 1
		super.method(self, _original)
		local first = super.several(self, n)
		return (select(2, super.several(self, first)))
	end
end
use((pair()), (select(2, pair())), (pair()), (select(2, pair())))
local function macros()
	local first = (table.remove(stored, 1))[1]
	local _binding = (table.remove(stored, 1))
	local number = _binding[1]
	local text = _binding[2]
	stored[#stored] = nil
	local _exp = (table.remove(stored, 1))
	local _exp_1 = (table.remove(stored, 2))
	local _result = optional
	if _result ~= nil then
		_result = (table.remove(_result, 1))
	end
	use(_exp, _exp_1, _result)
	-- ▼ Array.pop ▼
	local _length = #stored
	local _result_1 = stored[_length]
	stored[_length] = nil
	-- ▲ Array.pop ▲
	local kept = _result_1
	return { first, number, text, kept }
end
local function made()
	local a, b = Made.new(1)
	a, b = Made.new(2)
	local second = (select(2, Made.new(3)))
	local whole = { Made.new(4) }
	use(Made.new(5))
	Made.new(6)
	return { a, b, second, whole }
end
object:first(1)
object.second(object)
use(Derived, macros, made)
return nil
