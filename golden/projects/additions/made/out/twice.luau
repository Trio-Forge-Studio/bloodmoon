-- Compiled with roblox-ts v3.0.0-dev-d850993
local twice = function(kept)
	return kept.saved + kept.saved
end
local all = function(kept)
	return kept.coins + kept.saved
end
return {
	twice = twice,
	all = all,
}
