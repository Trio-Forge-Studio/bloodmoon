-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is known of `Partial` from one type that holds it says no less in the next.
local held = {
	f = {
		a = 1,
		bar = "x",
	},
}
local others = {
	f = {
		a = 2,
		foo = 3,
	},
}
held = others
print(held.f.a, held.f.bar)
others = held
print(others.f.a, others.f.foo)
local named = {
	f = {
		b = 4,
	},
}
local more = {
	f = {
		a = 5,
	},
}
named = more
more = named
print(named.f.a, more.f.a)
local takes = {
	take = function(value)
		return print(value.a, value.b)
	end,
}
local taking = {
	take = function(value)
		return print(value.a, value.foo)
	end,
}
takes = taking
taking = takes
taking.take({
	a = 6,
	foo = 7,
})
takes.take({
	a = 8,
})
local Keeps
do
	Keeps = setmetatable({}, {
		__tostring = function()
			return "Keeps"
		end,
	})
	Keeps.__index = Keeps
	function Keeps.new(...)
		local self = setmetatable({}, Keeps)
		return self:constructor(...) or self
	end
	function Keeps:constructor(part)
		self.part = part
	end
end
local keeps = Keeps.new({
	a = 9,
})
local kept = Keeps.new({
	a = 10,
})
keeps = kept
kept = keeps
print(keeps.part.a, kept.part.a)
return nil
