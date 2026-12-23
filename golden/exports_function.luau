-- Compiled with roblox-ts v3.0.0
local named
print(named(1))
local other
function named(n)
	return if n > 0 then named(n - 1) else other()
end
function other()
	return 3
end
return {
	default = named,
	other = other,
}
