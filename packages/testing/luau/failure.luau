-- What a matcher that fails raises: the shape is in packages/testing/README.md.

-- With a text of its own, a failure reads well where a spec or a Promise writes it with tostring.
local shape = {
	__tostring = function(failure)
		return failure.message
	end,
}

local function new(message: string, expected: string?, received: string?, trace: string?)
	return setmetatable({
		kind = "failure",
		message = message,
		expected = expected,
		received = received,
		trace = trace or debug.traceback(),
	}, shape)
end

return {
	new = new,
	raise = function(message: string, expected: string?, received: string?, trace: string?): never
		return error(new(message, expected, received, trace), 0)
	end,
}
