-- What requests to stores have in common: they take time, and arrive even when the thread that sent them is no more.

-- How long an answer takes. Roblox gives no number; code that forgets to wait shows itself with any.
local LATENCY = 0.1

local requests = {}

-- Sends a request and waits for its answer. `arrive` runs when it reaches the stores, `later` seconds after its turn. `what`
-- names it for the message of a test that is stuck.
function requests.send(clock: any, what: string, later: number, arrive: () -> any): any
	local thread = coroutine.running()
	clock.sleeps(what)
	clock.after(later + LATENCY, false, function()
		local answer = arrive()
		if coroutine.status(thread) == "suspended" then
			clock.resume(thread, answer)
		end
	end)
	return coroutine.yield()
end

-- Calls the function that a program gave to `UpdateAsync`. It may not wait.
function requests.transform(called: string, change: (...any) -> ...any, ...: any): ...any
	local thread = coroutine.create(change)
	local result = table.pack(coroutine.resume(thread, ...))
	if not result[1] then
		error(result[2], 0)
	elseif coroutine.status(thread) ~= "dead" then
		coroutine.close(thread)
		error(`The function given to {called} may not wait: it has no permission to yield.`, 0)
	end
	return table.unpack(result, 2, result.n)
end

function requests.is_integer(value: any): boolean
	return type(value) == "number" and value % 1 == 0 and math.abs(value) < math.huge
end

return requests
