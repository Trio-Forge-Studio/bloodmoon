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
print(joinless[1], joinless[at + 1], sizeless[1], few[1], few[at + 1], pushing[at + 1], fromPair[1], fromPair[2])
print(without[at + 1], twice[at + 1], frozen[at + 1])
-- What holds one, or is built on one.
local built = list
local combo = list
local both = list
print(built[at + 1], combo[at + 1], #combo, both[at + 1], both.kind)
local function any(of)
	local _result = of
	if _result ~= nil then
		_result = _result[at + 1]
	end
	return _result
end
local function bounded(of)
	return of[1]
end
local function open(of, less)
	return { of[1], less[at + 1] }
end
print((any(list)), (any(joinless)), bounded(list), table.concat(open(list, list), ", "))
-- Written, taken apart, copied.
joinless[at + 1] = 20
few[1] += 1
at += 1
pushing[at + 1] += 1
local first = joinless[1]
local _key = at
local last = joinless[_key + 1]
print(list[1], list[2], list[3], first, last)
local _object = table.clone(joinless)
setmetatable(_object, nil)
local copied = _object
print(copied[1])
local kind = built.kind
local _rest = {}
for _key_1, _value in built do
	if _key_1 ~= "kind" then
		_rest[_key_1] = _value
	end
end
local rest = _rest
print(kind, rest[at + 1])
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
