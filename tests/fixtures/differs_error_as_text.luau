-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a `catch` gets when the language itself stops: an object in JavaScript, a text in Luau.
local box = {}
TS.try(function()
	print(box.inner.n)
end, function(e)
	print("a text:", type(e) == "string")
	print("a table:", type(e) == "table")
end)
-- What the program throws itself comes as it is.
TS.try(function()
	error({
		code = 1,
	})
end, function(e)
	print(e.code)
end)
return nil
