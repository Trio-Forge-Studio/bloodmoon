-- Compiled with roblox-ts v3.0.0-dev-d850993
local function isText(value)
	return type(value) == "string"
end
local Tester
do
	Tester = setmetatable({}, {
		__tostring = function()
			return "Tester"
		end,
	})
	Tester.__index = Tester
	function Tester.new(...)
		local self = setmetatable({}, Tester)
		return self:constructor(...) or self
	end
	function Tester:constructor()
	end
	function Tester:has(value)
		return isText(value)
	end
end
local make = function(is)
	return function(value)
		return is(value)
	end
end
return {
	isText = isText,
	Tester = Tester,
	make = make,
}
