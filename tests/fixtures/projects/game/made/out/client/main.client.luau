-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local bump = TS.import(script, game:GetService("ReplicatedStorage"), "TS", "counter").bump
local view = TS.import(script, script.Parent, "ui").view
TS.Promise.new(function(resolve)
	resolve(TS.import(script, game:GetService("ReplicatedStorage"), "TS", "util"))
end):andThen(function(util)
	return print(util.twice(1))
end)
TS.Promise.new(function(resolve)
	resolve(TS.import(script, game:GetService("ServerScriptService"), "TS", "secret"))
end):andThen(function(m)
	return print(m.secret)
end)
print(view, bump())
