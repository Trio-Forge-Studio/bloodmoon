-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Type parameters of a method whose bounds have each other in them, beside the one of the class.
local function adds(j, part)
	local a = j:Add(part, "Destroy")
	local b = j:Add(part, nil, "instances")
	local c = j:Add(function()
		return print(1)
	end, true)
	return { a.Position, b.Name, c, j:Add({
		x = 1,
		go = function() end,
	}, "go").x }
end
return {
	adds = adds,
}
