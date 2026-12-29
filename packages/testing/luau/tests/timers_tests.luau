-- `jest.useFakeTimers` in a world of the stand-ins.
local help = require("./roblox_world")
local make = require("../timers").make

local function faked(): (any, any, any)
	local world = help.world()
	local real = world.env.task
	local own = make({ env = world.env, typeof = world.typeof })
	own.jest.useFakeTimers()
	return own.jest, world.env, { world = world, task = real, waiting = own.waiting }
end

-- Adds what it is given to a list that `text()` joins.
local function log(): (any, () -> string)
	local list = {}
	return function(value)
		table.insert(list, tostring(value))
	end, function()
		return table.concat(list, " ")
	end
end

local tests = {}

tests["time stands still, and moves when it is told"] = function()
	local jest, env = faked()
	help.same(env.os.clock(), 0)
	help.same(env.time(), 0)
	help.same(env.os.time(), 1_700_000_000)
	jest.advanceTimersByTime(1500)
	help.same(env.os.clock(), 1.5)
	help.same(env.tick(), 1_700_000_001.5)
	jest.setSystemTime(50)
	help.same(env.os.time(), 50)
	help.same(env.DateTime.now().UnixTimestamp, 50)
	jest.setSystemTime(env.DateTime.fromUnixTimestamp(70))
	help.same(env.os.time(), 70)
	help.same(env.os.clock(), 1.5)
	help.same(jest.getRealSystemTime().UnixTimestamp, 1_700_000_000)
	help.same(type(env.os.date), "function")
end

tests["timers run in the order of their time"] = function()
	local jest, env = faked()
	local add, text = log()
	env.task.delay(2, add, "two")
	env.delay(1, function() add(env.os.clock()) end)
	env.task.delay(2, add, "two again")
	env.task.delay(3, add, "three")
	help.same(jest.getTimerCount(), 4)
	jest.advanceTimersByTime(999)
	help.same(text(), "")
	jest.advanceTimersByTime(1)
	help.same(text(), "1")
	jest.advanceTimersToNextTimer()
	help.same(text(), "1 two two again")
	jest.runAllTimers()
	help.same(text(), "1 two two again three")
	help.same(env.os.clock(), 3)
	help.same(jest.getTimerCount(), 0)
end

tests["timers that set timers"] = function()
	local jest, env = faked()
	local add, text = log()
	local function again()
		add(env.os.clock())
		env.task.delay(1, again)
	end
	env.task.delay(1, again)
	jest.runOnlyPendingTimers()
	help.same(text(), "1")
	jest.advanceTimersByTime(2500)
	help.same(text(), "1 2 3")
	jest.advanceTimersToNextTimer(2)
	help.same(text(), "1 2 3 4 5")
	add = function() end
	help.raises(jest.runAllTimers, "assuming an infinite loop")
	jest.clearAllTimers()
	help.same(jest.getTimerCount(), 0)
end

tests["task.wait and task.cancel"] = function()
	local jest, env, more = faked()
	local add, text = log()
	more.task.spawn(function()
		add(env.task.wait(2))
		add(env.os.clock())
	end)
	env.task.cancel(env.task.delay(1, add, "cancelled"))
	help.same(more.waiting()[1], "1 fake timer, which jest.advanceTimersByTime and the like run")
	jest.advanceTimersByTime(5000)
	help.same(text(), "2 2")
end

tests["what a program kept in a local is faked too, and real again after"] = function()
	local world = help.world()
	local own = make({ env = world.env, typeof = world.typeof })
	local delay, clock = world.env.task.delay, world.env.os.clock
	local add, text = log()
	own.jest.useFakeTimers()
	delay(1, add, "fake")
	own.jest.useRealTimers()
	help.same(clock() > 0, true)
	delay(1, add, "real")
	world.wait_for(function() return false end, 2)
	help.same(text(), "real")
	help.raises(function() own.jest.runAllTimers() end, "Call `jest.useFakeTimers()` in this test")
	-- Begins at nothing.
	own.jest.useFakeTimers()
	help.same(own.jest.getTimerCount(), 0)
end

tests["the length of a frame"] = function()
	local jest, env = faked()
	jest.setEngineFrameTime(100)
	help.same(jest.getEngineFrameTime(), 100)
	jest.advanceTimersByTime(250)
	help.near(env.os.clock(), 0.3)
	local at
	env.task.delay(0, function() at = env.os.clock() end)
	jest.advanceTimersToNextTimer()
	help.near(at, 0.4)
	help.raises(function() jest.setEngineFrameTime(-1) end, "greater than 0")
end

tests["no wait and no frame gives the warning of Jest on Roblox"] = function()
	local jest, env, more = faked()
	env.task.delay(0, function() end)
	assert(string.find(more.world.said[1], "Undefined behavior with a delay of 0 seconds", 1, true))
	jest.runAllTimers()
end

return tests
