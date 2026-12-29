-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Classes with an index signature by symbol, and members that symbols name.
local Handlers
do
	Handlers = setmetatable({}, {
		__tostring = function()
			return "Handlers"
		end,
	})
	Handlers.__index = Handlers
	function Handlers.new(...)
		local self = setmetatable({}, Handlers)
		return self:constructor(...) or self
	end
	function Handlers:constructor()
		self[some] = function(by)
			return by * 2
		end
	end
	Handlers[one] = function(self, by)
		return by + 1
	end
	function Handlers:run(by)
		return self[one](self, by) + self[some](by)
	end
end
local Fixed
do
	Fixed = setmetatable({}, {
		__tostring = function()
			return "Fixed"
		end,
	})
	Fixed.__index = Fixed
	function Fixed.new(...)
		local self = setmetatable({}, Fixed)
		return self:constructor(...) or self
	end
	function Fixed:constructor()
	end
	Fixed[one] = function(self)
		return 5
	end
	function Fixed:sum()
		return self[one](self) + 1
	end
	Fixed[some] = 7
end
local Several
do
	Several = setmetatable({}, {
		__tostring = function()
			return "Several"
		end,
	})
	Several.__index = Several
	function Several.new(...)
		local self = setmetatable({}, Several)
		return self:constructor(...) or self
	end
	function Several:constructor()
		self[either] = "either"
		self[loose] = "loose"
	end
	function Several:length()
		return #self[either]
	end
end
local Alone
do
	Alone = setmetatable({}, {
		__tostring = function()
			return "Alone"
		end,
	})
	Alone.__index = Alone
	function Alone.new(...)
		local self = setmetatable({}, Alone)
		return self:constructor(...) or self
	end
	function Alone:constructor()
	end
	Alone[either] = function(self)
		return { 1, 2, 3 }
	end
	function Alone:count()
		return #self[either](self)
	end
end
-- What the interface says by symbol is the class's too.
local Merged
do
	Merged = setmetatable({}, {
		__tostring = function()
			return "Merged"
		end,
	})
	Merged.__index = Merged
	function Merged.new(...)
		local self = setmetatable({}, Merged)
		return self:constructor(...) or self
	end
	function Merged:constructor()
		self[one] = { 1, 2 }
	end
	function Merged:add(value)
		self[two] = { value }
		table.insert(self[two], self[one][1])
		return #self[two]
	end
end
local function use()
	local handlers = Handlers.new()
	print(handlers:run(3), handlers[one](handlers, 1), handlers[some](4))
	print(Fixed:sum(), Fixed[one](Fixed), Fixed[some])
	local several = Several.new()
	print(several:length(), several[either], several[loose])
	print(Alone.new():count(), Merged.new():add(4))
end
return {
	use = use,
	Handlers = Handlers,
	Fixed = Fixed,
	Several = Several,
	Alone = Alone,
	Merged = Merged,
}
