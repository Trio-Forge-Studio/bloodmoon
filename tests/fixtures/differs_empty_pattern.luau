-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A pattern without names reads nothing, so in Luau nothing stops it, whatever stands behind it.
local box = {}
print("a declaration:", (pcall(function()
	local _ = box.inner
end)))
local taken = function(_param)
	return 1
end
print("a parameter:", (pcall(function()
	return taken(box.inner)
end)))
local _ = {
	n = 1,
}
print("something there:", taken({
	n = 1,
}))
return nil
