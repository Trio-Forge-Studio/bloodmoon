-- Compiled with roblox-ts v3.0.0-dev-d850993
local function all(x)
	if x > 1 then
		return "a"
	end
	return nil
end
local function none(x)
	if x > 1 then
		return nil
	end
	print(x)
end
local function maybe(x)
	if x > 1 then
		return print(x)
	end
end
local function never(x)
	if x > 1 then
		return x
	end
	error("no")
end
local function whole(x)
	repeat
		if x == "a" then
			return 1
		end
		if x == "b" then
			return 2
		end
	until true
end
local function falls(x)
	repeat
		local _fallthrough = false
		if x == 1 then
			_fallthrough = true
		end
		if _fallthrough or x == 2 then
			print(x)
			break
		end
		if x == 3 then
			return 1
		end
		if x == 4 then
			error("no")
			_fallthrough = true
		end
		if _fallthrough or x == 5 then
			print("last")
		end
	until true
	return 2
end
local Base
do
	Base = {}
	function Base:constructor()
		self.four = 4
	end
	function Base:two()
		return 2
	end
	Base.three = 3
end
local Derived
do
	local super = Base
	Derived = setmetatable({}, {
		__tostring = function()
			return "Derived"
		end,
		__index = super,
	})
	Derived.__index = Derived
	function Derived.new(...)
		local self = setmetatable({}, Derived)
		return self:constructor(...) or self
	end
	function Derived:constructor(four)
		if four == nil then
			four = 5
		end
		super.constructor(self)
		self.four = four
		self.five = 5
	end
	function Derived:one()
		return 1
	end
	function Derived:two()
		return 3
	end
	Derived.three = 4
end
local function read(x)
	return x.known + x.other
end
return {
	all = all,
	none = none,
	maybe = maybe,
	never = never,
	whole = whole,
	falls = falls,
	read = read,
	Base = Base,
	Derived = Derived,
}
