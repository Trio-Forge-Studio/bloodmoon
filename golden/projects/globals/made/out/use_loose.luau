-- Compiled with roblox-ts v3.0.0-dev-d850993
local firsts = function(loose)
	return loose.first + loose.first
end
local seconds = function(loose)
	return loose.second + loose.second
end
local inners = function(outer)
	return outer.inner + outer.inner
end
return {
	firsts = firsts,
	seconds = seconds,
	inners = inners,
}
