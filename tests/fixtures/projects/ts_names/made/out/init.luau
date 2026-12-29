-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local _lib_ts = TS.import(script, script, "lib")
local make = _lib_ts.default
local n = _lib_ts.n
local sub = TS.import(script, script, "sub")
local required = TS.import(script, script, "view")
local hidden = TS.import(script, script, "sub", "hidden").hidden
local k = {
	k = n,
	o = 1,
}
local made = make()
local c = sub.c
local h = hidden
local s = required.shown
local later = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "view"))
end)
return {
	k = k,
	made = made,
	c = c,
	h = h,
	s = s,
	later = later,
}
