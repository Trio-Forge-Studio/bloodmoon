-- What the tests of the matchers share.
local host = require("./stand_in")

local matching = { host = host }

-- `call` has to raise a failure with just this message, but for the place in this folder that `toThrow` puts last. Gives the
-- failure.
function matching.fails(call, message: string)
	local finished, problem = pcall(call)
	if finished then
		error(`it passed, instead of:\n{message}`, 2)
	elseif type(problem) ~= "table" or problem.kind ~= "failure" then
		error(`not a failure of a matcher: {problem}`, 2)
	elseif string.gsub(problem.message, "\n\n      at [^\n]*_tests%.luau:%d+$", "") ~= message then
		error(`expected:\n{message}\nreceived:\n{problem.message}`, 2)
	end
	assert(type(problem.trace) == "string" and #problem.trace > 0, "no trace")
	return problem
end

-- `call` has to raise this text.
function matching.raises(call, message: string)
	local finished, problem = pcall(call)
	if finished then
		error(`it passed, instead of: {message}`, 2)
	elseif not string.find(tostring(problem), message, 1, true) then
		error(`expected:\n{message}\nreceived:\n{problem}`, 2)
	end
end

-- A class as roblox-ts writes it.
function matching.class(name: string, super)
	local class = setmetatable({}, {
		__tostring = function()
			return name
		end,
		__index = super,
	})
	class.__index = class
	function class.new(fields)
		return setmetatable(fields or {}, class)
	end
	return class
end

-- A promise that has settled, with as much of evaera's Promise as `resolves` needs.
function matching.promise(state: string, value)
	local promise = { state = state, value = value }
	function promise:andThen(resolved, rejected)
		local callback = if self.state == "Resolved" then resolved else rejected
		local finished, result = pcall(callback, self.value)
		return matching.promise(if finished then "Resolved" else "Rejected", result)
	end
	return promise
end

return matching
