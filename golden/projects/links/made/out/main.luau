-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
--/ <reference types="globals" />
local Deep = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@org", "deep", "lib").Deep
local make = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "thing").make
local near = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "thing", "near").near
local thing = make()
local deep = thing.deep
local more = {
	more = near,
}
print(deep:say(), more.more, VERSION, Deep.new())
return nil
