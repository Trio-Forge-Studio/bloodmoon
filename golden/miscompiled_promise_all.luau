-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `Promise.all` takes values that are no promises, by its types and in JavaScript.
local every = pcall(function()
	return TS.Promise.all({ TS.Promise.resolve(1), "plain" })
end)
print(every)
local promised = pcall(function()
	return TS.Promise.all({ TS.Promise.resolve(1), TS.Promise.resolve("plain") })
end)
print(promised)
return nil
