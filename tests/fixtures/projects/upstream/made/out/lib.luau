-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local exports = {}
-- A package with a Rojo project left in it, which is in its game path as well.
exports.answer = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "lib", ".made", "trial", "ReplicatedStorage", "lib", "out").answer
return exports
