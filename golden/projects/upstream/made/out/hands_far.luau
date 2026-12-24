-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local _hands_all = TS.import(script, game:GetService("ReplicatedStorage"), "code", "hands_all")
local first = _hands_all.default
local again = _hands_all.again
print(first.a, again.b())
return nil
