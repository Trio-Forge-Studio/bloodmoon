-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- A Rojo project among the sources, which the build itself copies.
local saw = TS.import(script, game:GetService("ReplicatedStorage"), "code", "tools", "saw").saw
print(saw)
return nil
