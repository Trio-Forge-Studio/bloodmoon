--!native
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A function is there from the start of its list, whatever stands above its line.
local twice, shared
print("top", twice(2), type(shared) == "function")
-- Twice as much.
function twice(n)
	return shared(n) * 2
end
local later
local by_name = {
	run = later,
	late = function()
		return later(1)
	end,
}
print(by_name.run(1), by_name.late(), by_name.run == later)
function shared(n)
	return n + 0.5
end
-- This one is only used below.
function later(n)
	return `later {n}`
end
local function closures()
	local handler
	local heard = on_event(function(n)
		return handler(n)
	end)
	local waits = function()
		return handler(3)
	end
	return { heard, waits() }
end
-- The common way to write a script: what the function reads is declared below its first use.
local function listens()
	local handler
	local heard = on_event(handler)
	local seen = {}
	handler(1)
	function handler(n)
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in seen do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		seen[n] = _size + 1
		return `{n}`
	end
	-- ▼ ReadonlyMap.size ▼
	local _size = 0
	for _ in seen do
		_size += 1
	end
	-- ▲ ReadonlyMap.size ▲
	local _exp = handler(2)
	-- ▼ ReadonlyMap.size ▼
	local _size_1 = 0
	for _ in seen do
		_size_1 += 1
	end
	-- ▲ ReadonlyMap.size ▲
	return { heard, _size, _exp, _size_1 }
end
local function each_other(n)
	local even
	local found = even(n)
	local function odd(m)
		return if m == 0 then false else even(m - 1)
	end
	function even(m)
		return if m == 0 then true else odd(m - 1)
	end
	return if found then "even" else "odd"
end
local function reads_between(give)
	local count_up
	local early = if give then nil else count_up()
	local count = 5
	local step = 2
	function count_up()
		if give then
			count += step
		end
		return if give then count else -1
	end
	local _condition = early
	if _condition == nil then
		_condition = "none"
	end
	return { _condition, count_up(), count }
end
local function in_loop(list)
	local all = {}
	for _, n in list do
		if n == 2 then
			continue
		end
		local times
		table.insert(all, times)
		local factor = n * 10
		function times()
			return n * factor
		end
	end
	local _arg0 = function(f)
		return f()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#all)
	for _k, _v in all do
		_newValue[_k] = _arg0(_v, _k - 1, all)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local Box
local function in_class()
	local made = Box.new(2):size()
	local grown, key
	local Other
	do
		Other = setmetatable({}, {
			__tostring = function()
				return "Other"
			end,
		})
		Other.__index = Other
		function Other.new(...)
			local self = setmetatable({}, Other)
			return self:constructor(...) or self
		end
		function Other:constructor()
		end
		Other[key()] = function(self)
			return grown(1)
		end
		Other.first = grown(10)
		do
			Other.first += grown(0)
		end
	end
	return { made, Other.first, (Other.new()):named() }
end
local area
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor(n)
		self.n = n
	end
	function Box:size()
		return area(self.n)
	end
end
local Bigger
do
	local super = Box
	Bigger = setmetatable({}, {
		__tostring = function()
			return "Bigger"
		end,
		__index = super,
	})
	Bigger.__index = Bigger
	function Bigger.new(...)
		local self = setmetatable({}, Bigger)
		return self:constructor(...) or self
	end
	function Bigger:constructor()
		local side
		super.constructor(self, side())
		function side()
			return 7
		end
	end
end
local function boxes()
	return Bigger.new():size()
end
function area(n)
	return n * n
end
local waiting = TS.async(function()
	local soon
	local n = TS.await(soon(4))
	local upto
	local _array = {}
	local _length = #_array
	for _result in upto(3).next do
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	local all = _array
	local _array_1 = { n }
	local _length_1 = #_array_1
	table.move(all, 1, #all, _length_1 + 1, _array_1)
	return _array_1
end)
local function in_cases(n)
	repeat
		if n == 1 then
			local inner
			return inner(n)
		end
		do
			local other
			local given = other()
			function other()
				return "other"
			end
			return given
		end
	until true
end
-- In a default, and with several signatures.
local function in_default(make)
	if make == nil then
		make = function()
			local early = add(1, 2)
			local more = 5
			-- Of one.
			-- Of two.
			local function add(n, m)
				if m == nil then
					m = 0
				end
				return if m == 0 then n + more else n + m
			end
			return early + add(1)
		end
	end
	return make()
end
-- What nothing uses above its line stays where it is.
local function stays()
	local b
	local function a()
		return b()
	end
	local c = function()
		return b()
	end
	function b()
		return "b"
	end
	return a() .. c()
end
local named
print(named())
function named()
	return "the default"
end
return {
	closures = closures,
	listens = listens,
	each_other = each_other,
	reads_between = reads_between,
	in_loop = in_loop,
	in_class = in_class,
	boxes = boxes,
	waiting = waiting,
	in_cases = in_cases,
	in_default = in_default,
	stays = stays,
	default = named,
}
