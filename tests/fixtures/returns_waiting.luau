-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A conditional type on a function whose return type nobody wrote, inside a generic one: it waits for the type
-- parameter that the body names, and is told once that is filled in. `+` shows which branch it took.
local function plain(y, made)
	local get = function()
		return y
	end
	return made
end
local function joined(text)
	local made = plain(text, text)
	return made .. made
end
local function added(count)
	local made = plain(count, count)
	return made + made
end
local function wrapped(y, made)
	local get = function()
		return y
	end
	return made
end
local function joinedWrapped(text)
	local made = wrapped(text, text)
	return made .. made
end
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor(y)
		self.y = y
	end
	function Holder:made(given)
		local get = function()
			return self.y
		end
		return given
	end
end
local function joinedInMethod(text)
	local made = Holder.new(text):made(text)
	return made .. made
end
local function addedInMethod(count)
	local made = Holder.new(count):made(count)
	return made + made
end
local function listed(y, made)
	local function list()
		return { {
			y = y,
		} }
	end
	return made
end
local function joinedListed(text)
	local made = listed(text, text)
	return made .. made
end
local function second(x, y, made)
	local get = function(given)
		return if given == x then y else nil
	end
	return made
end
local function joinedSecond(text)
	local made = second(5, text, text)
	return made .. made
end
local function addedSecond(text, count)
	local made = second(text, count, count)
	return made + made
end
local function through(u, made)
	local get = (function(y)
		return function()
			return y
		end
	end)(u)
	return made
end
local function joinedThrough(text)
	local made = through(text, text)
	return made .. made
end
local function picked(y)
	local get = function()
		return y
	end
	local some = get
	return some()
end
local function kept(y)
	local get = function()
		return y
	end
	local held = get()
	return held
end
local function joinedKept(text)
	local made = kept(text)
	return made .. made
end
local Member
do
	Member = setmetatable({}, {
		__tostring = function()
			return "Member"
		end,
	})
	Member.__index = Member
	function Member.new(...)
		local self = setmetatable({}, Member)
		return self:constructor(...) or self
	end
	function Member:constructor(y)
		self.y = y
	end
	function Member:get()
		return self.y
	end
	function Member:made(given)
		return given
	end
end
local function joinedByMember(text)
	local made = Member.new(text):made(text)
	return made .. made
end
local function addedByMember(count)
	local made = Member.new(count):made(count)
	return made + made
end
local function inObject(y, made)
	local held = {
		get = function(self)
			return y
		end,
	}
	return made
end
local function joinedInObject(text)
	local made = inObject(text, text)
	return made .. made
end
local function inClass(y, made)
	local Made
	do
		Made = setmetatable({}, {
			__tostring = function()
				return "Made"
			end,
		})
		Made.__index = Made
		function Made.new(...)
			local self = setmetatable({}, Made)
			return self:constructor(...) or self
		end
		function Made:constructor()
			self.held = y
		end
	end
	return { Made.new(), made }
end
local function joinedInClass(text)
	local _binding = inClass(text, text)
	local made = _binding[2]
	return made .. made
end
local function addedInClass(count)
	local _binding = inClass(count, count)
	local made = _binding[2]
	return made + made
end
local function bare(text, made)
	local get = function()
		return text
	end
	return made
end
local function joinedBare(text)
	local made = bare(text, text)
	return made .. made
end
return {
	joined = joined,
	added = added,
	joinedWrapped = joinedWrapped,
	joinedInMethod = joinedInMethod,
	addedInMethod = addedInMethod,
	joinedListed = joinedListed,
	joinedSecond = joinedSecond,
	addedSecond = addedSecond,
	joinedThrough = joinedThrough,
	picked = picked,
	joinedKept = joinedKept,
	joinedByMember = joinedByMember,
	addedByMember = addedByMember,
	joinedInObject = joinedInObject,
	joinedInClass = joinedInClass,
	addedInClass = addedInClass,
	joinedBare = joinedBare,
}
