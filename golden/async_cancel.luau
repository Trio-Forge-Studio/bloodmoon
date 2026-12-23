-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local first = TS.async(function()
	local ok, value = TS.Promise.resolve(1):andThen(function(value)
		return value + 1
	end):await()
	local status, rest = TS.Promise.resolve("a"):awaitStatus()
	local both = { TS.Promise.resolve(2):await() }
	print(ok, value, status == TS.Promise.Status.Resolved, rest, both[1])
	return (select(2, TS.Promise.resolve(3):await()))
end)
local function later()
	local step
	local other
	local plain
	local run = TS.async(function()
		step = 1
		resume()
		step = 2
	end)
	local promise = run()
	promise:cancel()
	plain = step
	other = "b"
	return { promise:getStatus(), `{plain}{other}` }
end
local function failed(e)
	if TS.Promise.Error.isKind(e, TS.Promise.Error.Kind.TimedOut) then
		return e.kind
	end
	local made = TS.Promise.Error.new({
		kind = "ExecutionError",
		trace = "t",
	})
	return if TS.Promise.Error.is(e) then e.error else #made:getErrorChain()
end
return {
	first = first,
	later = later,
	failed = failed,
}
