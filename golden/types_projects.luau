-- Compiled with roblox-ts v3.0.0-dev-d850993
-- How libraries for Roblox type what they pass on.
local Signal
do
	Signal = setmetatable({}, {
		__tostring = function()
			return "Signal"
		end,
	})
	Signal.__index = Signal
	function Signal.new(...)
		local self = setmetatable({}, Signal)
		return self:constructor(...) or self
	end
	function Signal:constructor()
		self.list = {}
	end
	function Signal:connect(callback)
		table.insert(self.list, callback)
	end
	function Signal:relay(callback)
		self:connect(function(...)
			local args = { ... }
			return callback(unpack(args))
		end)
	end
	function Signal:fire(...)
		local args = { ... }
		for _, f in self.list do
			f(unpack(args))
		end
	end
end
local function create()
	local list = {}
	return {
		fire = function(self, ...)
			local args = { ... }
			for _, f in list do
				f(unpack(args))
			end
		end,
		all = function(self)
			return list
		end,
	}
end
local made = create()
local size = function(m)
	return #m:all()
end
local Life
do
	Life = setmetatable({}, {
		__tostring = function()
			return "Life"
		end,
	})
	Life.__index = Life
	function Life.new(...)
		local self = setmetatable({}, Life)
		return self:constructor(...) or self
	end
	function Life:constructor(both)
		self.callbacks = {}
		self.fire = if both then function(...)
			local args = { ... }
			return self:each(unpack(args))
		end else function(...)
			local args = { ... }
			return self:first(unpack(args))
		end
	end
	function Life:each(...)
		local args = { ... }
		for _, c in self.callbacks do
			c(unpack(args))
		end
	end
	function Life:first(...)
		local args = { ... }
		self.callbacks[1](unpack(args))
	end
	function Life:register(callback)
		table.insert(self.callbacks, callback)
	end
end
local Attributes
do
	Attributes = setmetatable({}, {
		__tostring = function()
			return "Attributes"
		end,
	})
	Attributes.__index = Attributes
	function Attributes.new(...)
		local self = setmetatable({}, Attributes)
		return self:constructor(...) or self
	end
	function Attributes:constructor(held)
		self.held = held
	end
	function Attributes:change(key, value)
		return value ~= nil and key ~= ""
	end
	function Attributes:set(key, value)
		if not self:change(key, value) then
			return false
		end
		self.held[key] = value
		return true
	end
	function Attributes:get(key)
		return self.held[key]
	end
end
local function once(c)
	local held = c
	if held.single == nil then
		held.single = c.new()
	end
	return held.single
end
local Service
do
	Service = setmetatable({}, {
		__tostring = function()
			return "Service"
		end,
	})
	Service.__index = Service
	function Service.new(...)
		local self = setmetatable({}, Service)
		return self:constructor(...) or self
	end
	function Service:constructor()
		self.calls = 0
	end
end
local signal = Signal.new()
signal:connect(function(name, n)
	return print(name, n)
end)
signal:relay(function(name)
	return print("relayed", name)
end)
signal:fire("a", 1)
local lone = Signal.new()
lone:connect(function(n)
	return print(n + 1)
end)
lone:fire(2)
table.insert(made:all(), function()
	return print("made")
end)
made:fire()
print(size(made))
local life = Life.new(true)
life:register(function(name)
	return print("first", name)
end)
life:register(function(name)
	return print("second", name)
end)
life.fire("x")
local attributes = Attributes.new({
	a = 1,
	b = "b",
})
print(attributes:set("a", 5), attributes:get("a"), attributes:get("b"))
once(Service).calls += 1
print(once(Service).calls, bit32.lshift(bit32.lshift(1, 2), 1))
return {
	Signal = Signal,
}
