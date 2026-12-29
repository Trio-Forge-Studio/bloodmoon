-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- An object with a `then` of its own: JavaScript waits for what it gives.
local job = {
	["then"] = function(self, resolve)
		resolve(25)
	end,
}
local awaited = TS.async(function()
	return type(TS.await(job)) == "number"
end)
local together = TS.async(function()
	local _binding = TS.await(TS.Promise.all({ job }))
	local first = _binding[1]
	return type(first) == "number"
end)
local returned = TS.async(function()
	local early = TS.async(function()
		return job
	end)
	return type(TS.await(early())) == "number"
end)
return {
	awaited = awaited,
	together = together,
	returned = returned,
}
