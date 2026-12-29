-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local _mid = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "mid")
local mid = _mid.mid
local name = _mid.name
local pick = _mid.pick
local sum = mid.more + mid.amount
print(sum, mid.tag .. tostring(sum), #mid.list, pick(mid) .. name)
local _value = mid.amount
if _value ~= 0 and _value == _value and _value then
	print("some")
end
local _value_1 = mid.tag
if _value_1 ~= "" and _value_1 then
	print("named")
end
return nil
