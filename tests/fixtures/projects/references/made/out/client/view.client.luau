-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local START = TS.import(script, game:GetService("ReplicatedStorage"), "common").START
local shared = TS.import(script, game:GetService("ReplicatedStorage"), "shared")
local boxes = {}
table.insert(boxes, shared.Box.new(START))
print(#boxes)
