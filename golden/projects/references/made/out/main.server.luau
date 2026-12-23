-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local _index = TS.import(script, game:GetService("ReplicatedStorage"), "shared")
local Box = _index.Box
local Counter = _index.Counter
local __common = TS.import(script, game:GetService("ReplicatedStorage"), "common")
local Stage = __common.Stage
local limits = __common.limits
local describe = TS.import(script, game:GetService("ServerScriptService"), "tools", "describe").describe
local counter = Counter.new():add(3)
counter.side = 0
print(describe(counter), Box.new("one"):open(), Stage.Late, limits.HIGH)
