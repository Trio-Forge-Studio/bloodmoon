-- The source of `Effect` and of what programs need beside it. As every module of the library it only declares functions: a game gets
-- those it uses, and those they call. After a change, run `node packages/library/write.mjs`.
--
-- A program is a function that gives `failure, value`: one of them is `nil`, or both. The compiler writes `yield* f(x)` as a call and
-- a test of the failure, so nothing waits for anything but Roblox itself. A program that is kept as a value is a table with that
-- function, `{ run = function() ... end }`.
local state = {}

-- The class of the failures with the tag `tag`, as the compiler writes classes.
local function TaggedError(tag: string)
	local class: any = setmetatable({}, { __tostring = function() return tag end })
	class.__index = class
	function class.new(...)
		local self = setmetatable({}, class)
		return self:constructor(...) or self
	end
	function class:constructor(fields: { [string]: any }?)
		if fields then
			for name, value in fields do
				self[name] = value
			end
		end
		self._tag = tag
	end
	return class
end

-- Runs what is a program or a failure. Which of the two shows only when it runs: TypeScript's types can be behind.
local function perform(it: any): (any, any)
	if it._tag ~= nil then
		return it
	end
	return it.run()
end

-- `Effect.fn` for a function that takes any number of values.
local function fn(body: (...any) -> (any, any))
	return function(...)
		local given = table.pack(...)
		return {
			run = function()
				return body(table.unpack(given, 1, given.n))
			end,
		}
	end
end

-- What a thread of `run` does.
local function begin(running: { [string]: any }, body: () -> (any, any))
	state.running = state.running or setmetatable({}, { __mode = "k" })
	state.running[coroutine.running()] = running
	local failure = body()
	running.is_done = true
	if failure ~= nil then
		error(`a program that runs by itself failed with {failure._tag}, and nobody answered`, 0)
	end
end

-- Runs a program beside the code that calls this, up to its first wait before this gives back.
local function run(body: () -> (any, any))
	local running: { [string]: any } = {}
	task.spawn(begin, running, body)
	return {
		stop = function()
			running.is_stopped = true
		end,
	}
end

-- Waits until `wake` ends it, and gives what it was woken with, `failure, value`, as a program does.
local function suspend(): (any, any)
	state.asleep = state.asleep or setmetatable({}, { __mode = "k" })
	state.asleep[coroutine.running()] = true
	return coroutine.yield()
end

-- Ends the wait of `thread`. Does nothing unless that thread waits in `suspend`.
local function wake(thread: thread, value: any, failure: any)
	if state.asleep and state.asleep[thread] and coroutine.status(thread) == "suspended" then
		state.asleep[thread] = nil
		task.spawn(thread, failure, value)
	end
end
