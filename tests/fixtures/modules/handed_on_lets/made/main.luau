-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `export { count }` of an imported `let` gives the value that it has when that file has loaded, and `export default count` the
-- value of its line.
local _mid = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "mid")
local byDefault = _mid.default
local held = _mid.held
local MORE = _mid.MORE
local _relay = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "relay")
local relayed = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "relay").default
local _star = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "star")
local mid = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "mid")
local relay = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "relay")
print(_mid.count, _mid.other, byDefault, _mid.length, _mid.step, held, MORE)
local _condition = _mid.name
if _condition == nil then
	_condition = "nobody"
end
local _exp = _mid.name == nil
local _condition_1 = _relay.name
if _condition_1 == nil then
	_condition_1 = "nobody"
end
print(_condition, _exp, _condition_1)
print(_relay.count, _relay.size, relayed, _star.count)
print(mid.count, mid.other, mid.default, mid.length, relay.count, relay.size, relay.default, relay.first)
local default = byDefault
return {
	count = _mid.count,
	other = _mid.other,
	default = default,
}
