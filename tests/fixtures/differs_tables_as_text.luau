-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A list, an object or a function in a text. JavaScript writes what is in a list, and `[object Object]` for the rest; Luau writes
-- `table:` and a place in memory. Of these only the beginnings are printed.
local start = function(text)
	return string.sub(text, 1, 6)
end
print(start(`{({ 1, 2 })}`))
print(start(`{({
	a = 1,
})}`))
print(start(`{({
	a = 1,
})}`))
print(start(tostring({ 1, 2 })))
print(start(`{"a"} {1} {true}`))
print(start(`{function()
	return 1
end}`))
return nil
