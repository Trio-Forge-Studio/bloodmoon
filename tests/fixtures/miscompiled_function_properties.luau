-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A property of a function: Luau cannot give a function any.
local set = pcall(function()
	local f = function()
		return 1
	end
	f.held = 2
	return f.held + f()
end)
print(set)
local read = pcall(function()
	local told
	told = function()
		return told.text
	end
	told.text = "a"
	return told()
end)
print(read)
return nil
