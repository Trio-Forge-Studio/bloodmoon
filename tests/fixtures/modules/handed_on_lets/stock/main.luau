-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- `export { count }` of an imported `let` gives the value that it has when that file has loaded, and `export default count` the
-- value of its line.
local _mid = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "mid")
local byDefault = _mid.default
local count = _mid.count
local held = _mid.held
local length = _mid.length
local MORE = _mid.MORE
local name = _mid.name
local other = _mid.other
local step = _mid.step
local _relay = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "relay")
local again = _relay.count
local nameAgain = _relay.name
local size = _relay.size
local relayed = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "relay").default
local starred = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "star").count
local mid = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "mid")
local relay = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "relay")
print(count, other, byDefault, length, step, held, MORE)
local _condition = name
if _condition == nil then
	_condition = "nobody"
end
local _condition_1 = nameAgain
if _condition_1 == nil then
	_condition_1 = "nobody"
end
print(_condition, name == nil, _condition_1)
print(again, size, relayed, starred)
print(mid.count, mid.other, mid.default, mid.length, relay.count, relay.size, relay.default, relay.first)
local default = byDefault
return exports
