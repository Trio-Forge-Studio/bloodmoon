-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Fields and methods whose names are only known at run time.
local key = "first"
local bang = "!"
local names = {
	inner = "second",
}
local Table
do
	Table = setmetatable({}, {
		__tostring = function()
			return "Table"
		end,
	})
	Table.__index = Table
	function Table.new(...)
		local self = setmetatable({}, Table)
		return self:constructor(...) or self
	end
	function Table:constructor()
		self[key] = 1
		self[names.inner] = "two"
		self.plain = 3
	end
	Table[key] = true
end
local made = Table.new()
print(made.first, made.second, made.plain)
print(Table.first)
local Named
do
	Named = setmetatable({}, {
		__tostring = function()
			return "Named"
		end,
	})
	Named.__index = Named
	function Named.new(...)
		local self = setmetatable({}, Named)
		return self:constructor(...) or self
	end
	function Named:constructor()
	end
	Named[bang] = function(self, by)
		return `called {by}`
	end
end
local _self = Named.new()
local _exp = _self["!"](_self, "by its name")
local _self_1 = Named.new()
print(_exp, _self_1[bang](_self_1, "by a variable"))
local _class
do
	_class = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
	})
	_class.__index = _class
	function _class.new(...)
		local self = setmetatable({}, _class)
		return self:constructor(...) or self
	end
	function _class:constructor()
		self[key] = "in an expression"
	end
end
local Anonymous = _class
print(Anonymous.new().first)
-- They can be read by any name.
local entry = Table.new()
for _, name in { "first", "second", "none" } do
	print(name, entry[name] ~= nil)
end
entry.other = 5
print(entry.other)
return nil
