-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What the promises of the runtime library do otherwise than those of JavaScript, beside running at once.
local got = {
	grown = "nothing",
	none = "nothing",
}
-- A list that gets longer behind `allSettled`, which has read it by then.
local list = { TS.Promise.new(function(resolve)
	return task.defer(function()
		return resolve(1)
	end)
end) }
TS.Promise.allSettled(list):andThen(function()
	got.grown = "ended"
	return got.grown
end)
table.insert(list, TS.Promise.resolve(2))
-- `any` of nothing.
TS.Promise.any({}):andThen(function()
	got.none = "a value"
	return got.none
end, function()
	got.none = "rejected"
	return got.none
end)
local told = TS.async(function(what)
	for i = 0, 19 do
		TS.await(TS.Promise.resolve())
	end
	return got[what]
end)
return {
	told = told,
}
