-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A class that extends nothing sets its fields before it works out the defaults of its constructor's parameters.
local count = 0
local step = function(name)
	count += 1
	print(name, count)
	return count
end
local words = { "one", "two", "three" }
local shared = {}
local keep = function(value)
	shared.held = value
	return value.size
end
local Popped
do
	Popped = setmetatable({}, {
		__tostring = function()
			return "Popped"
		end,
	})
	Popped.__index = Popped
	function Popped.new(...)
		local self = setmetatable({}, Popped)
		return self:constructor(...) or self
	end
	function Popped:constructor(other)
		-- ▼ Array.pop ▼
		local _length = #words
		local _result = words[_length]
		words[_length] = nil
		-- ▲ Array.pop ▲
		self.word = _result
		if other == nil then
			-- ▼ Array.pop ▼
			local _length_1 = #words
			local _result_1 = words[_length_1]
			words[_length_1] = nil
			-- ▲ Array.pop ▲
			other = _result_1
		end
		self.other = other
	end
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
	function Several:constructor(third, fourth)
		self.first = step("first")
		self.second = step("second")
		self.plain = 7
		if third == nil then
			third = step("third")
		end
		if fourth == nil then
			fourth = step("fourth") + third
		end
		self.fourth = fourth
		print("body", self.first, self.second, third, self.fourth)
	end
end
local Pattern
do
	Pattern = setmetatable({}, {
		__tostring = function()
			return "Pattern"
		end,
	})
	Pattern.__index = Pattern
	function Pattern.new(...)
		local self = setmetatable({}, Pattern)
		return self:constructor(...) or self
	end
	function Pattern:constructor(_param, _param_1, ...)
		self.made = step("made")
		local a = _param.a
		if a == nil then
			a = step("a")
		end
		local b = _param.b
		local c = _param_1[1]
		if c == nil then
			c = step("c")
		end
		local rest = { ... }
		self.sum = a + b + c + #rest
	end
end
local Reads
do
	Reads = setmetatable({}, {
		__tostring = function()
			return "Reads"
		end,
	})
	Reads.__index = Reads
	function Reads.new(...)
		local self = setmetatable({}, Reads)
		return self:constructor(...) or self
	end
	function Reads:constructor(started)
		self.at = count
		self.list = { count, 1 }
		if started == nil then
			started = step("started")
		end
		self.started = started
	end
end
local Conditional
do
	Conditional = setmetatable({}, {
		__tostring = function()
			return "Conditional"
		end,
	})
	Conditional.__index = Conditional
	function Conditional.new(...)
		local self = setmetatable({}, Conditional)
		return self:constructor(...) or self
	end
	function Conditional:constructor(start)
		self.word = if count > 100 then step("much") else step("little")
		self.key = {
			[`k{step("key")}`] = true,
		}
		if start == nil then
			start = step("start")
		end
		self.start = start
	end
end
-- A field hands the new object on, and a default looks at it.
local Given
do
	Given = setmetatable({}, {
		__tostring = function()
			return "Given"
		end,
	})
	Given.__index = Given
	function Given.new(...)
		local self = setmetatable({}, Given)
		return self:constructor(...) or self
	end
	function Given:constructor(size)
		self.size = 3
		self.kept = keep(self)
		self.wide = 4
		if size == nil then
			size = (shared.held).wide
		end
		self.seen = size
	end
end
-- The order of these shows nowhere.
local Plain
do
	Plain = setmetatable({}, {
		__tostring = function()
			return "Plain"
		end,
	})
	Plain.__index = Plain
	function Plain.new(...)
		local self = setmetatable({}, Plain)
		return self:constructor(...) or self
	end
	function Plain:constructor(start, name)
		if start == nil then
			start = 5
		end
		if name == nil then
			name = "none"
		end
		self.name = name
		self.list = {}
		self.size = 0
		self.act = function()
			return self.size
		end
		self.size = start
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
	function Alone:constructor(start, name)
		self.made = step("alone")
		if start == nil then
			start = 5
		end
		if name == nil then
			name = "none"
		end
		self.name = name
		print(start, self.made)
	end
end
-- `super(…)` comes before the fields of a class that extends another.
local Derived
do
	local super = Alone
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
	function Derived:constructor(start)
		if start == nil then
			start = step("before")
		end
		super.constructor(self, start)
		self.mine = step("mine")
	end
end
local function popped()
	local first = Popped.new("ten")
	print(first.word, first.other)
	local second = Popped.new()
	print(second.word, second.other)
end
local function several()
	Several.new()
	Several.new(1)
	Several.new(1, 2)
end
local function patterns()
	local all = Pattern.new({
		b = 1,
	}, {})
	print(all.made, all.sum)
	print(Pattern.new({
		a = 1,
		b = 2,
	}, { 3 }, 4, 5).sum)
end
local function others()
	local reads = Reads.new()
	print(reads.at, reads.list[1], reads.started)
	local chosen = Conditional.new()
	print(chosen.word, chosen.start)
	print(Given.new().seen, Given.new(9).seen)
	local plain = Plain.new()
	print(plain.act(), plain.name, Plain.new(2, "two").act())
	Alone.new()
	print(Derived.new().mine, Derived.new(8).mine)
end
return {
	popped = popped,
	several = several,
	patterns = patterns,
	others = others,
	Popped = Popped,
	Several = Several,
	Pattern = Pattern,
	Reads = Reads,
	Conditional = Conditional,
	Given = Given,
	Plain = Plain,
	Alone = Alone,
	Derived = Derived,
}
