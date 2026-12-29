-- Compiled with roblox-ts v3.0.0-dev-d850993
local Late
local function early()
	return Late.new()
end
local Later
do
	Late = setmetatable({}, {
		__tostring = function()
			return "Late"
		end,
	})
	Late.__index = Late
	function Late.new(...)
		local self = setmetatable({}, Late)
		return self:constructor(...) or self
	end
	function Late:constructor()
		self.other = function()
			return Later.new()
		end
	end
	function Late:make()
		return Late.new()
	end
end
do
	Later = setmetatable({}, {
		__tostring = function()
			return "Later"
		end,
	})
	Later.__index = Later
	function Later.new(...)
		local self = setmetatable({}, Later)
		return self:constructor(...) or self
	end
	function Later:constructor()
	end
end
print(early(), Late:make().other())
do
	local Inner
	local f = function()
		return Inner.new()
	end
	do
		Inner = setmetatable({}, {
			__tostring = function()
				return "Inner"
			end,
		})
		Inner.__index = Inner
		function Inner.new(...)
			local self = setmetatable({}, Inner)
			return self:constructor(...) or self
		end
		function Inner:constructor()
		end
	end
	print(f())
end
return {
	Later = Later,
}
