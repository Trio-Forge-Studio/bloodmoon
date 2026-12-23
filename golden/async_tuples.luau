-- Compiled with roblox-ts v3.0.0
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local f = TS.async(function()
	local t = TS.await(get())
	local a, b = TS.await(get())
	local n = (TS.await(get()))[1]
	print(unpack((TS.await(get()))))
	return pair()
end)
local g = TS.async(function()
	return 1, "a"
end)
local h = TS.async(function()
	return TS.await(get())
end)
local i = TS.async(function()
	return get()
end)
local j = TS.async(function()
	return pair()
end)
local k = TS.async(function()
	return 1, "a"
end)
local l = TS.async(function(t)
	return unpack(t)
end)
local m = TS.async(function()
	local x = TS.await(f())
	return x
end)
local o = TS.async(function()
	return TS.await(get())
end)
return {
	f = f,
	g = g,
	h = h,
	i = i,
	l = l,
	m = m,
	j = j,
	k = k,
	o = o,
}
