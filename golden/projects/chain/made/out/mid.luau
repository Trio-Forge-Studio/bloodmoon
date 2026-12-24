-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _base = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "base")
local amount = _base.amount
local shown = _base.shown
local tag = _base.tag
local _object = table.clone(shown)
setmetatable(_object, nil)
_object.more = amount()
local both = _object
local mid = both
local function pick(of)
	return of.tag
end
local name = tag(shown)
return {
	pick = pick,
	mid = mid,
	name = name,
}
