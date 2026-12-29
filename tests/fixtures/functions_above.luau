--!native
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function shared(n)
	return n + 0.5
end
-- Twice as much.
local function twice(n)
	return shared(n) * 2
end
-- A function is there from the start of its list, whatever stands above its line.
print("top", twice(2), type(shared) == "function")
-- This one is only used below.
local function later(n)
	return `later {n}`
end
local by_name = {
	run = later,
	late = function()
		return later(1)
	end,
}
print(by_name.run(1), by_name.late(), by_name.run == later)
local function closures()
	local function handler(n)
		return `handled {n}`
	end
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
	local seen
	local function handler(n)
		-- ▼ ReadonlyMap.size ▼
		local _size = 0
		for _ in seen do
			_size += 1
		end
		-- ▲ ReadonlyMap.size ▲
		seen[n] = _size + 1
		return `{n}`
	end
	local heard = on_event(handler)
	seen = {}
	handler(1)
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
	local odd
	local function even(m)
		return if m == 0 then true else odd(m - 1)
	end
	function odd(m)
		return if m == 0 then false else even(m - 1)
	end
	local found = even(n)
	return if found then "even" else "odd"
end
local function reads_between(give)
	local count, step
	local function count_up()
		if give then
			count += step
		end
		return if give then count else -1
	end
	local early = if give then nil else count_up()
	count = 5
	step = 2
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
		local factor
		local function times()
			return n * factor
		end
		table.insert(all, times)
		factor = n * 10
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
	local function grown(n)
		return n + 1
	end
	local function key()
		return "named"
	end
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
function area(n)
	return n * n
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
		local function side()
			return 7
		end
		super.constructor(self, side())
	end
end
local function boxes()
	return Bigger.new():size()
end
local waiting = TS.async(function()
	local soon = TS.async(function(m)
		return m
	end)
	local n = TS.await(soon(4))
	local function upto(m)
		return TS.generator(function()
			do
				local i = 1
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += 1
					else
						_shouldIncrement = true
					end
					if not (i <= m) then
						break
					end
					coroutine.yield(i)
				end
			end
		end)
	end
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
			local function inner(m)
				return `inner {m}`
			end
			return inner(n)
		end
		do
			local function other()
				return "other"
			end
			local given = other()
			return given
		end
	until true
end
-- In a default, and with several signatures.
local function in_default(make)
	if make == nil then
		make = function()
			-- Of one.
			-- Of two.
			local more
			local function add(n, m)
				if m == nil then
					m = 0
				end
				return if m == 0 then n + more else n + m
			end
			local early = add(1, 2)
			more = 5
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
local function named()
	return "the default"
end
print(named())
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
