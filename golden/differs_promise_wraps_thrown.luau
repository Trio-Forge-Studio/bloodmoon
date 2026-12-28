-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A text that a callback of a promise throws arrives in an object of its own, with the text in `error`. In an `async`
-- function it arrives as it was thrown.
local callback = TS.async(function()
	local _exitType, _returns = TS.try(function()
		TS.await(TS.Promise.resolve(1):andThen(function()
			error("x", 0)
		end))
	end, function(err)
		return TS.TRY_RETURN, table.pack(if err == "x" then "a text" elseif err.error == nil then "no error" else "an object")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return "nothing"
end)
local inAsync = TS.async(function()
	local fails = TS.async(function()
		error("x", 0)
	end)
	local _exitType, _returns = TS.try(function()
		TS.await(fails())
	end, function(err)
		return TS.TRY_RETURN, table.pack(if err == "x" then "a text" else "an object")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return "nothing"
end)
return {
	callback = callback,
	inAsync = inAsync,
}
