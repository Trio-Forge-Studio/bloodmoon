-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- Declaration files outside `rootDir`: that of a folder is asked for as its child `index`.
local size = TS.import(script, game:GetService("ReplicatedStorage"), "parts", "index").size
local far = TS.import(script, game:GetService("ReplicatedStorage"), "parts", "deep", "index").far
local one = TS.import(script, game:GetService("ReplicatedStorage"), "parts", "one").one
print(size, far, one)
return nil
