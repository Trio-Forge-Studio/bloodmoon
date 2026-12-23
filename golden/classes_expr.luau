-- Compiled with roblox-ts v3.0.0-dev-d850993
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
	end
	function _class:bar()
		return "A"
	end
end
local Foo = _class
local _class_1
do
	local super = Foo
	local Inner = setmetatable({}, {
		__tostring = function()
			return "Inner"
		end,
		__index = super,
	})
	Inner.__index = Inner
	function Inner.new(...)
		local self = setmetatable({}, Inner)
		return self:constructor(...) or self
	end
	function Inner:constructor(...)
		super.constructor(self, ...)
		self[1] = "one"
	end
	function Inner:make()
		return Inner.new()
	end
	Inner[2] = "two"
	Inner.self = Inner
	_class_1 = Inner
end
local Bar = _class_1
print(Bar.new():make():bar(), Bar.new()[1], Bar[2], Bar.self.new():bar())
local function make()
	local Local
	do
		Local = setmetatable({}, {
			__tostring = function()
				return "Local"
			end,
		})
		Local.__index = Local
		function Local.new(...)
			local self = setmetatable({}, Local)
			return self:constructor(...) or self
		end
		function Local:constructor(n)
			self.n = n
		end
		function Local:get()
			return self.n
		end
	end
	return Local.new(1)
end
print(make():get())
local _class_2
do
	local A = setmetatable({}, {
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
		self["$v"] = 2
	end
	A["$"] = function(self)
		self["$v"] += 1
		return self["$v"]
	end
	_class_2 = A
end
local _self = _class_2.new()
print(_self["$"](_self))
local Outer
do
	Outer = setmetatable({}, {
		__tostring = function()
			return "Outer"
		end,
	})
	Outer.__index = Outer
	function Outer.new(...)
		local self = setmetatable({}, Outer)
		return self:constructor(...) or self
	end
	function Outer:constructor()
	end
	local _class_3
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
		function B:method()
			return Outer.new()
		end
		_class_3 = B
	end
	Outer.member = _class_3
end
print(Outer.member.new():method())
local E
do
	local _class_3
	do
		_class_3 = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
		})
		_class_3.__index = _class_3
		function _class_3.new(...)
			local self = setmetatable({}, _class_3)
			return self:constructor(...) or self
		end
		function _class_3:constructor()
		end
		function _class_3:toString()
			return "B"
		end
		function _class_3:__tostring()
			return self:toString()
		end
	end
	local super = _class_3
	E = setmetatable({}, {
		__tostring = function()
			return "E"
		end,
		__index = super,
	})
	E.__index = E
	function E.new(...)
		local self = setmetatable({}, E)
		return self:constructor(...) or self
	end
	function E:constructor(...)
		super.constructor(self, ...)
	end
	function E:__tostring()
		return self:toString()
	end
end
print(tostring(E.new()))
local i = 0
local Keys
do
	Keys = setmetatable({}, {
		__tostring = function()
			return "Keys"
		end,
	})
	Keys.__index = Keys
	function Keys.new(...)
		local self = setmetatable({}, Keys)
		return self:constructor(...) or self
	end
	function Keys:constructor()
		i += 1
		self["b c"] = i
	end
	Keys[`a`] = function(self)
		return i
	end
end
print(Keys.new()["b c"], Keys.new():a())
return nil
