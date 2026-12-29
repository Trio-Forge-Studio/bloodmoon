-- Compiled with roblox-ts v3.0.0-dev-d850993
local extras = function(coin)
	return coin.extra + coin.extra
end
local metals = function(coin)
	return coin.metal .. coin.metal
end
return {
	extras = extras,
	metals = metals,
}
