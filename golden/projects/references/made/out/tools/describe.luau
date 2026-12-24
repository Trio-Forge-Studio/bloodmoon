-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local clampTo = TS.import(script, game:GetService("ReplicatedStorage"), "common", "clamp").clampTo
local function describe(counted)
	return `{clampTo(counted.count)} on {counted.side}`
end
local later = TS.async(function()
	return (TS.await(TS.Promise.new(function(resolve)
		resolve(TS.import(script, game:GetService("ReplicatedStorage"), "shared", "box"))
	end))).default
end)
return {
	describe = describe,
	later = later,
}
