-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `assert` with a spread asks what JavaScript takes for true too, also behind a cast.
local holds = function(f)
	return (pcall(f))
end
local none = { 0 }
local why = { "", "is empty" }
print("plain:", holds(function()
	local _spread0 = unpack(none)
	return assert(_spread0 ~= 0 and _spread0 == _spread0 and _spread0)
end), holds(function()
	local _spread0, _spread1 = unpack(why)
	return assert(_spread0 ~= "" and _spread0, _spread1)
end), holds(function()
	local _spread0 = unpack({ 1 })
	return assert(_spread0)
end))
print("object:", holds(function()
	local _spread0, _spread1 = unpack({ {} })
	return assert(_spread0, _spread1)
end), holds(function()
	local _spread0 = unpack({ nil })
	return assert(_spread0)
end))
print("behind a cast:", holds(function()
	local _spread0 = unpack({ 1 })
	return assert(_spread0)
end))
print("behind a cast:", holds(function()
	local _spread0, _spread1 = unpack({ 0, "no" })
	return assert(_spread0 ~= 0 and _spread0 == _spread0 and _spread0, _spread1)
end))
return nil
