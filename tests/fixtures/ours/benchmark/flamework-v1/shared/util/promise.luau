-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function delay(seconds)
	return TS.Promise.delay(seconds):andThen(function()
		return nil
	end)
end
-- Tries `attempt` up to `times` times, waiting longer after each failure.
local retry = TS.async(function(attempt, times, backoff)
	if backoff == nil then
		backoff = 1
	end
	local lastError
	do
		local i = 0
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < times) then
				break
			end
			local _success, _left, _value = pcall(function()
				local value = TS.await(attempt())
				return true, value
			end)
			if not _success then
				local e = _left
				lastError = e
				if i < times - 1 then
					TS.await(delay(backoff * 2 ^ i))
				end
			elseif _left then
				return _value
			end
		end
	end
	error(lastError, 0)
end)
local function withTimeout(promise, seconds, reason)
	if reason == nil then
		reason = "timed out"
	end
	return TS.Promise.race({ promise, TS.Promise.delay(seconds):andThen(function()
		return error(reason)
	end) })
end
local settleAll = TS.async(function(promises)
	local results = TS.await(TS.Promise.allSettled(promises))
	local _arg0 = function(result)
		return result == TS.Promise.Status.Resolved
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#results)
	for _k, _v in results do
		_newValue[_k] = _arg0(_v, _k - 1, results)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end)
return {
	delay = delay,
	retry = retry,
	withTimeout = withTimeout,
	settleAll = settleAll,
}
