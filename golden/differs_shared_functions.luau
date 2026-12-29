-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function that uses nothing from around it: JavaScript makes a new one each time, and Luau gives the same one again.
local alone = function()
	return function()
		return 1
	end
end
local a, b = alone(), alone()
print("the same:", a == b)
-- ▼ ReadonlySet.size ▼
local _size = 0
for _ in {
	[a] = true,
	[b] = true,
} do
	_size += 1
end
-- ▲ ReadonlySet.size ▲
print("in a set:", _size)
local counts = {}
for _, f in { a, b } do
	local _condition = counts[f]
	if _condition == nil then
		_condition = 0
	end
	counts[f] = _condition + 1
end
print("as a key:", (counts[a]))
-- One that uses something of the call that makes it is new each time in both.
local holding = function(n)
	return function()
		return n
	end
end
print("with a value:", holding(1) == holding(2))
return nil
