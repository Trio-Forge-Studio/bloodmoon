-- Compiled with roblox-ts v3.0.0-dev-d850993
local function sign(x)
	if x > 0 then
		return 1
	elseif x < 0 then
		return -1
	end
	return 0
end
return {
	sign = sign,
}
