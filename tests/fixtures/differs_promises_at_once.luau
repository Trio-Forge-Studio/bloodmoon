-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What waits for a promise that has its value runs at once in Luau, and after the running code in JavaScript.
TS.Promise.resolve("then"):andThen(function(text)
	return print(text)
end)
print("after then")
local waits = TS.async(function()
	print("before await")
	local text = TS.await(TS.Promise.resolve("await"))
	print(text)
end)
waits()
print("after await")
return nil
