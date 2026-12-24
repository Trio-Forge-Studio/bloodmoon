-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A variable without a type takes that of what it is given, also where the assignment is a value.
local function inLoop(values)
	do
		local _i
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			i = #values
			if not (i < 3) then
				break
			end
			table.insert(values, i)
			_i = i
		end
	end
	return #values
end
local function inTest(values)
	local n
	n = #values
	if n > 2 then
		return n + 1
	end
	local list
	list = { n }
	local same = list
	return #same + list[1]
end
local function chained()
	local a
	local b
	b = 4
	a = b
	return a + b
end
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.A = 0
	_inverse[0] = "A"
	Kind.B = 1
	_inverse[1] = "B"
	Kind.C = 2
	_inverse[2] = "C"
end
local function byEnum(at)
	local names = {}
	names[at + 1] = "one"
	local held = {}
	held[at + 1] = "two"
	local map = {}
	map[at] = "three"
	return `{names[at + 1]} {held[at + 1]} {map[at]}`
end
local first = byEnum(Kind.A)
return {
	inLoop = inLoop,
	inTest = inTest,
	chained = chained,
	byEnum = byEnum,
	first = first,
}
