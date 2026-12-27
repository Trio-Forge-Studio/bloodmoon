-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts gets wrong: functions of roblox-ts behind a cast. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_macros.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
show("typeIs", function()
	return typeIs(1, "number")
end)
show("typeOf", function()
	return typeOf(1)
end)
show("identity", function()
	return identity(1)
end)
show("typeIs in parentheses", function()
	return type(1) == "number"
end)
show("typeIs under a !", function()
	return type(1) == "number"
end)
show("typeIs as what it is", function()
	return type(1) == "number"
end)
show("pcall", function()
	return pcall(function()
		return 1
	end) ~= nil
end)
return nil
