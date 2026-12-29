-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An exported class beside a namespace of the same name that is only declared.
local X
do
	X = setmetatable({}, {
		__tostring = function()
			return "X"
		end,
	})
	X.__index = X
	function X.new(...)
		local self = setmetatable({}, X)
		return self:constructor(...) or self
	end
	function X:constructor()
	end
end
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
	A.X = X
end
local Y
do
	Y = setmetatable({}, {
		__tostring = function()
			return "Y"
		end,
	})
	Y.__index = Y
	function Y.new(...)
		local self = setmetatable({}, Y)
		return self:constructor(...) or self
	end
	function Y:constructor()
	end
end
return {
	A = A,
	Y = Y,
}
