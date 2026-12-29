-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Types that TypeScript finds the same, or lets through, when it compares what waits for a type parameter.
local Held
do
	Held = setmetatable({}, {
		__tostring = function()
			return "Held"
		end,
	})
	Held.__index = Held
	function Held.new(...)
		local self = setmetatable({}, Held)
		return self:constructor(...) or self
	end
	function Held:constructor()
	end
end
local optional = { true, true, true, true, true, true }
local apart = { false, false, false }
-- The bound of `Collect<F, F>` leads back to itself, so its parameters are those of any function.
local function pipe(args, f)
	f(unpack(args))
end
-- `A<T>` does not fit the bound of `B`, which TypeScript does not see: it is still working out how `A`
-- changes with `T`.
local A
do
	A = setmetatable({}, {
		__tostring = function()
			return "A"
		end,
	})
	A.__index = A
	function A.new(...)
		local self = setmetatable({}, A)
		return self:constructor(...) or self
	end
	function A:constructor()
	end
	local _class
	do
		local B = setmetatable({}, {
			__tostring = function()
				return "B"
			end,
		})
		B.__index = B
		function B.new(...)
			local self = setmetatable({}, B)
			return self:constructor(...) or self
		end
		function B:constructor()
		end
		_class = B
	end
	A.B = _class
end
print(optional, apart, pipe, A.new())
return nil
