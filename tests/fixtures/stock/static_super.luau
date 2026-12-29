-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a static field or block calls through `super` has the class as its `this`.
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
	function A:read()
		return `{self.hits} by A`
	end
	function A:twice(n)
		return n * 2 + self.hits
	end
	function A:go()
		return "go A"
	end
	A.hits = 3
	A.named = function(self, by)
		return `{self.hits} named {by}`
	end
end
local B
do
	local super = A
	B = setmetatable({}, {
		__tostring = function()
			return "B"
		end,
		__index = super,
	})
	B.__index = B
	function B.new(...)
		local self = setmetatable({}, B)
		return self:constructor(...) or self
	end
	function B:constructor(...)
		super.constructor(self, ...)
		self.own = super.go(self)
	end
	function B:read()
		return `{super.read(self)} and B`
	end
	B.early = super.read(self)
	B.hits = 4
	B.start = super.read(self)
	B.two = super.twice(self, super.twice(self, 1)) + 1
	B.held = super.hits
	B.later = function()
		return super.read(self)
	end
	local _result = super.read
	if _result ~= nil then
		_result = _result(self)
	end
	B.asked = _result
	local _result_1 = super.named
	if _result_1 ~= nil then
		_result_1 = _result_1(self, "B")
	end
	B.other = _result_1
	B.byKey = super.read(self)
	local _exp = { 1, 2 }
	local _arg0 = function(n)
		return super.twice(self, n)
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	B.deep = _newValue
	B.inner = {
		go = function()
			return super.read(self)
		end,
	}
	do
		local _exp_1 = super.read(self)
		local _exp_2 = B.hits
		local _result_2 = super.read
		if _result_2 ~= nil then
			_result_2 = _result_2(self)
		end
		print("block", _exp_1, _exp_2, _result_2)
		for _, n in { 5, 6 } do
			print(super.twice(self, n))
		end
	end
end
print(B.early, B.start, B.two, B.held, B.later(), B.asked, B.other, B.byKey)
print(B.deep[1], B.deep[2], B.inner.go(), B.new().own, B:read())
-- A class in a class, and one without a name.
local Outer
do
	local super = B
	Outer = setmetatable({}, {
		__tostring = function()
			return "Outer"
		end,
		__index = super,
	})
	Outer.__index = Outer
	function Outer.new(...)
		local self = setmetatable({}, Outer)
		return self:constructor(...) or self
	end
	function Outer:constructor(...)
		super.constructor(self, ...)
	end
	Outer.hits = 10
	local _class
	do
		local super = A
		_class = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
			__index = super,
		})
		_class.__index = _class
		function _class.new(...)
			local self = setmetatable({}, _class)
			return self:constructor(...) or self
		end
		function _class:constructor(...)
			super.constructor(self, ...)
		end
		_class.hits = 20
		_class.start = super.read(self)
	end
	Outer.Inner = _class
	Outer.start = super.read(self)
end
print(Outer.start, Outer.Inner.start)
local _class
do
	local super = A
	_class = setmetatable({}, {
		__tostring = function()
			return "Anonymous"
		end,
		__index = super,
	})
	_class.__index = _class
	function _class.new(...)
		local self = setmetatable({}, _class)
		return self:constructor(...) or self
	end
	function _class:constructor(...)
		super.constructor(self, ...)
	end
	_class.hits = 30
	_class.start = super.read(self)
	do
		print(super.twice(self, 1))
	end
end
local Unnamed = _class
print(Unnamed.start)
return nil
