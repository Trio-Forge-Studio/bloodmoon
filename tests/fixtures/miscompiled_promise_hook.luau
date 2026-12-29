-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a promise does when it is cancelled throws, while another one ends the race, or ends `all` by failing: neither ever ends.
-- JavaScript has no `onCancel`.
local got = {
	race = "nothing",
	all = "nothing",
}
local slow = function()
	return TS.Promise.new(function(_resolve, _reject, onCancel)
		local _result = onCancel
		if _result ~= nil then
			_result(function()
				error("hook", 0)
			end)
		end
	end)
end
local bad = function()
	return TS.Promise.new(function(_resolve, reject)
		return task.defer(function()
			return reject("bad")
		end)
	end)
end
TS.Promise.race({ slow(), bad() }):andThen(function()
	got.race = "a value"
	return got.race
end, function(e)
	got.race = `{e}`
	return got.race
end)
TS.Promise.all({ slow(), bad() }):andThen(function()
	got.all = "a value"
	return got.all
end, function(e)
	got.all = `{e}`
	return got.all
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
