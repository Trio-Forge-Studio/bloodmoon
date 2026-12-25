-- Compiled with roblox-ts v3.0.0-dev-d850993
local x = 1
local Ks = {}
do
	local _container = Ks
	local o = {
		[k] = 1,
	}
	_container.o = o
end
local o = {
	[Ks.k] = 1,
}
local iter = {
	[Symbol.iterator] = 1,
}
return {
	x = x,
	Ks = Ks,
	o = o,
	iter = iter,
	Other = Ks,
}
