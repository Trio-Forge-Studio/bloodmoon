-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a clause of a `switch` declares is there for the others: a function from the start, a variable, a class and an enum
-- from their line on. What only its own clause uses stays in it.
local function functions(n)
	repeat
		if n == 1 then
			return early() + 1
		end
		if n == 2 then
			-- Says ten.
			local function early()
				return 10
			end
			return early() + 2
		end
		return early() + 3
	until true
end
print("functions", functions(one), functions(one + 1), functions(one + 2))
local function together(n)
	repeat
		local _fallthrough = false
		if n == 1 then
			return isEven(4)
		end
		if n == 2 then
			local depth = 0
			local isOdd
			local function isEven(m)
				depth += 1
				return if m == 0 then true else isOdd(m - 1)
			end
			function isOdd(m)
				return if m == 0 then false else isEven(m - 1)
			end
			local function apart()
				return "apart"
			end
			print(apart(), isOdd(3), depth)
			_fallthrough = true
		end
		if _fallthrough or n == 3 then
			return isEven(3)
		end
	until true
	return nil
end
print("together", together(one + 1))
local function in_label(n)
	local _exp = n
	repeat
		local _caseValue = wanted()
		if _exp == _caseValue then
			return "asked"
		end
		if _exp == 2 then
			local function wanted()
				return 1
			end
			return "two"
		end
	until true
	return "none"
end
print("in a label", in_label(one), in_label(one + 1), in_label(one + 2))
local function later(n)
	local reads = {}
	repeat
		local _fallthrough = false
		if n == 1 then
			-- ▼ Array.push ▼
			table.insert(reads, function()
				return held
			end)
			table.insert(reads, function()
				return first + second
			end)
			table.insert(reads, function()
				return last
			end)
			-- ▲ Array.push ▲
			_fallthrough = true
		end
		local held, first, second
		if _fallthrough or n == 2 then
			held = "held"
			local _binding = { 1, 2 }
			first = _binding[1]
			second = _binding[2]
			local _binding_1 = {
				size = 3,
				name = "name",
			}
			local big = _binding_1.size
			local name = _binding_1.name
			-- ▼ Array.push ▼
			table.insert(reads, function()
				return big
			end)
			table.insert(reads, function()
				return name
			end)
			-- ▲ Array.push ▲
		end
		local last = "last"
		last ..= "!"
	until true
	local _arg0 = function(read)
		return tostring((read()))
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#reads)
	for _k, _v in reads do
		_newValue[_k] = _arg0(_v, _k - 1, reads)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, " ")
end
print("later", later(one), later(one + 1), later(one + 2))
local function hides(value)
	local key = value
	local seen = {}
	repeat
		local _fallthrough = false
		local key
		if key == 1 then
			key = "inside"
			table.insert(seen, key)
			_fallthrough = true
		end
		if _fallthrough or key == 2 then
			if value == 1 then
				key = "changed"
			end
			local read = function()
				return key
			end
			table.insert(seen, if value == 1 then read() else "two")
		end
	until true
	table.insert(seen, key)
	-- ▼ ReadonlyArray.join ▼
	local _result = table.create(#seen)
	for _k, _v in seen do
		_result[_k] = tostring(_v)
	end
	-- ▲ ReadonlyArray.join ▲
	return table.concat(_result, " ")
end
print("hides", hides(one), hides(one + 1), hides(one + 2))
local function hides_function(value)
	local pick = value
	repeat
		if pick == 1 then
			return tostring(pick())
		end
		if pick == 2 then
			local function pick()
				return "picked"
			end
		end
	until true
	return tostring(pick)
end
print("hides a function", hides_function(one), hides_function(one + 1), hides_function(one + 2))
local function outside(n)
	local held = "outside"
	repeat
		local _fallthrough = false
		local held
		if n == 1 then
			held = "inside"
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			if n == 1 then
				held = "changed"
			else
				print("two")
			end
		end
	until true
	return held
end
print("outside", outside(one))
local function classes(n)
	repeat
		local _fallthrough = false
		if n == 1 then
			local Kind
			local Box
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
				function Box:constructor()
					self.value = size() + Kind.Two
				end
			end
			do
				local _inverse = {}
				Kind = setmetatable({}, {
					__index = _inverse,
				})
				Kind.One = 1
				_inverse[1] = "One"
				Kind.Two = 2
				_inverse[2] = "Two"
			end
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			local function size()
				return 5
			end
			return Box.new().value + Kind.One
		end
	until true
	return 0
end
print("classes", classes(one))
local function waits(n)
	local seen = {}
	repeat
		if n == 1 then
			table.insert(seen, if wait() ~= nil then 7 else 0)
			for _result in count(2).next do
				if _result.done then
					break
				end
				local v = _result.value
				table.insert(seen, v)
			end
			break
		end
		local wait = TS.async(function()
			return 1
		end)
		local function count(to)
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
						if not (i <= to) then
							break
						end
						coroutine.yield(i)
					end
				end
				if to > 1 then
					local _next = count(to - 1).next
					local _currentInput
					while true do
						local _result = _next(_currentInput)
						if _result.done then
							break
						end
						_currentInput = coroutine.yield(_result.value)
					end
				end
			end)
		end
	until true
	return table.concat(seen, " ")
end
print("waits", waits(one))
-- Without a loop, for the `continue`.
for _, n in { 1, 2, 3 } do
	local kind = n
	repeat
		if kind == 1 then
			print("chain", name_of(kind))
			break
		end
		if kind == 2 then
			local function name_of(m)
				return `number {m}`
			end
			continue
		end
		print("chain", name_of(4))
	until true
	print("chain", "after", n)
end
local function nested(n, m)
	repeat
		local _fallthrough = false
		if n == 1 then
			repeat
				if m == 2 then
					return inner() .. outer()
				end
				if m == 3 then
					local function inner()
						return "inner "
					end
				end
			until true
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			local function outer()
				return "outer"
			end
		end
	until true
	return ""
end
print("nested", nested(one, 1), nested(one, 2), nested(one, 3), nested(one + 1, 1))
local function own(n)
	repeat
		if n == 1 then
			local held = "block"
			return held
		end
		if n == 2 then
			local function held()
				return "own"
			end
			local value = held()
			return value
		end
		local rest = "rest"
		return rest
	until true
end
print("own", own(one), own(one + 1), own(one + 2))
-- All clauses are one, in a loop that goes on: what it declares is not for the code after the `switch`.
local function grouped(list)
	local wanted = function()
		return "outside"
	end
	local held = "outside"
	for _, n in list do
		repeat
			local _caseValue = wanted()
			if n == _caseValue then
			end
			if n == 1 then
				continue
			end
			local wanted
			print(wanted(), n)
			function wanted()
				return 2
			end
		until true
		print(wanted(), n)
		repeat
			if n == 5 then
			end
			local function other()
				return "inside"
			end
			local held = other()
			if n == 2 then
				continue
			end
			print(held, n)
		until true
		print(held, n)
	end
end
grouped({ 1, 2, 3 })
return nil
