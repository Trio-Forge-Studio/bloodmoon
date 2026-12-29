-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local effects = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "effects").effects
table.insert(effects, "loaded")
return nil
