-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What is made from the type of a list, and has a member left that only a list has, holds a list, whatever else is left out.
-- Its first element is at 0.
local list = { 7, 9, 11 }
local pair = { 4, "b" }
local at = 1
local joinless = list
local sizeless = list
local few = list
local pushing = list
local fromPair = pair
local without = list
local twice = list
local frozen = list
print(joinless[0], joinless[at], sizeless[0], few[0], few[at], pushing[at], fromPair[0], fromPair[1])
print(without[at], twice[at], frozen[at])
-- What holds one, or is built on one.
local built = list
local combo = list
local both = list
print(built[at], combo[at + 1], #combo, both[at], both.kind)
local function any(of)
	local _result = of
	if _result ~= nil then
		_result = _result[at]
	end
	return _result
end
local function bounded(of)
	return of[0]
end
local function open(of, less)
	return { of[0], less[at] }
end
print((any(list)), (any(joinless)), bounded(list), table.concat(open(list, list), ", "))
-- Written, taken apart, copied.
joinless[at] = 20
few[0] += 1
at += 1
pushing[at] += 1
local first = joinless[0]
local _key = at
local last = joinless[_key]
print(list[1], list[2], list[3], first, last)
local _object = table.clone(joinless)
setmetatable(_object, nil)
local copied = _object
print(copied[0])
local kind = built.kind
local _rest = {}
for _key_1, _value in built do
	if _key_1 ~= "kind" then
		_rest[_key_1] = _value
	end
end
local rest = _rest
print(kind, rest[at])
-- These have numbers for keys and are no lists.
local named = {
	[0] = "zero",
	[1] = "one",
	size = 2,
}
local only = {
	[0] = "zero",
	[1] = "one",
}
local record = {
	[1] = "one",
}
print(named[0], named[1], only[0], only[1], record[1])
-- Nothing that only a list has is left in these: an object fits as well, and is what they are read as.
local held = {
	[0] = 5,
	[3] = 1,
}
local bare = held
local loose = held
local sized = {
	[3] = 2,
	size = function()
		return 1
	end,
}
print(bare[0], bare[3], loose[3], sized[3])
return nil
