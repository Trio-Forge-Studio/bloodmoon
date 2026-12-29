-- Compiled with roblox-ts v3.0.0-dev-d850993
local function other()
	return 3
end
local function named(n)
	return if n > 0 then named(n - 1) else other()
end
print(named(1))
return {
	default = named,
	other = other,
}
