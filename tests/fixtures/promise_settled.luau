-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `Promise.allSettled` waits for the promises that the list had, and takes their failures.
-- A promise that is done when `finish` is called.
local function open(value)
	local finish
	local promise = TS.Promise.new(function(resolve)
		finish = function()
			return resolve(value)
		end
		return finish
	end)
	return {
		promise = promise,
		finish = finish,
	}
end
local growing = TS.async(function()
	local first, second = open(1), open(2)
	local list = { first.promise, second.promise }
	local all = TS.Promise.allSettled(list)
	table.insert(list, open(3).promise)
	first.finish()
	second.finish()
	return #(TS.await(all))
end)
local shrinking = TS.async(function()
	local first, second = open(1), open(2)
	local list = { first.promise, second.promise }
	local all = TS.Promise.allSettled(list)
	list[#list] = nil
	local size = 0
	all:andThen(function(states)
		size = #states
		return size
	end)
	first.finish()
	local early = size
	second.finish()
	TS.await(all)
	return { early, size }
end)
-- Nothing warns of the failure, now or later.
TS.Promise.allSettled({ TS.Promise.reject("bad"), TS.Promise.resolve(1) }):andThen(function(states)
	return print("settled", #states)
end)
return {
	growing = growing,
	shrinking = shrinking,
}
