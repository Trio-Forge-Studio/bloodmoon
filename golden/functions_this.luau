-- Compiled with roblox-ts v3.0.0
local counter = {
	count = 0,
	step = function(self, by)
		if by == nil then
			by = 1
		end
		self.count += by
		return self.count
	end,
	reset = function(self)
		self.count = 0
	end,
}
counter:step()
counter:step(2)
counter:reset()
-- `this` is the whole literal, including what comes after the method.
local account = {
	describe = function(self)
		return `{self.owner}: {self:total()}`
	end,
	total = function(self)
		local sum = 0
		for _, n in self.entries do
			sum += n
		end
		return sum
	end,
	add = function(self, n)
		local _entries = self.entries
		local _n = n
		table.insert(_entries, _n)
		return function()
			return #self.entries
		end
	end,
	owner = "me",
	entries = { 1, 2 },
}
print(account:describe(), account:add(3)())
local function size(self, extra)
	return #self.entries + extra
end
local holder = {
	entries = { 1 },
	size = size,
}
print(holder:size(1))
local late = {
	value = 1,
	run = function(self)
		return 0
	end,
}
late.run = function()
	return self.value
end
print(late:run())
local handler = function(self, times)
	local _name = self.name
	local _times = times
	return string.rep(_name, _times)
end
local named = {
	name = "a",
	handler = handler,
}
print(named:handler(3))
-- A bare arrow takes the `this` its context declares, and never reads it.
local arrow = function(self, times)
	return `{times}`
end
local held = {
	name = "b",
	arrow = arrow,
}
print(held:arrow(1))
local plain = function()
	return "p"
end
local simple = {
	name = "c",
	plain = plain,
}
print(simple:plain(1))
return nil
