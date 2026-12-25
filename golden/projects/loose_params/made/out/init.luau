-- Compiled with roblox-ts v3.0.0-dev-d850993
-- With `strictFunctionTypes` off, what a function takes goes both ways, as for a method.
local narrow = function(value)
	return print(#value)
end
local wide = narrow
local wider = box
-- What `T` is comes from what the functions take, all of them, as from any other place.
local function common(first, second)
	return nil
end
local found = common(function(value)
	return print(value)
end, function(value)
	return print(value)
end)
print(if found ~= "" and found then "found" else "nothing")
-- `infer` goes the strict way all the same.
local both = 5
return {
	wide = wide,
	wider = wider,
	found = found,
	both = both,
}
