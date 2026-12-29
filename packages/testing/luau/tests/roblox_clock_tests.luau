local help = require("./roblox_world")
local world, run, same, near, list, raises = help.world, help.run, help.same, help.near, help.list, help.raises

local tests = {}

-- `debounce` and its like begin with a last time of 0, and take the first call for one long after it.
tests["os.clock begins long after 0, and the other clocks do not"] = function()
	local env = world().env
	assert(env.os.clock() > 3600)
	assert(env.elapsedTime() > 3600)
	same(env.time(), 0)
	near(env.tick(), 1_700_000_000, 0.001)
end

tests["task.wait takes the world's time and gives it back"] = function()
	local w = world()
	local env = w.env
	same(
		run(w, function()
			local before = env.os.clock()
			same(env.task.wait(5), 5)
			assert(env.os.clock() - before >= 5)
			near(env.time(), 5)
			near(env.task.wait(), 1 / 60)
		end),
		"done"
	)
end

tests["threads resume by the time they are due, then by when they asked"] = function()
	local w = world()
	local task = w.env.task
	local order = {}
	run(w, function()
		task.delay(0.1, table.insert, order, "late")
		task.delay(0.05, table.insert, order, "a")
		task.delay(0.05, table.insert, order, "b")
		task.delay(0, table.insert, order, "soon")
		task.wait(0.2)
	end)
	list(order, "soon a b late")
end

tests["a frame has Roblox's order"] = function()
	local w = world(true)
	local env = w.env
	local order = {}
	local function note(name)
		return function()
			table.insert(order, name)
		end
	end
	run(w, function()
		local service = env.game:GetService("RunService")
		for _, name in
			{ "Heartbeat", "Stepped", "PreSimulation", "PostSimulation", "RenderStepped", "PreRender", "PreAnimation" }
		do
			service[name]:Once(note(name))
		end
		env.spawn(note("spawn"))
		env.task.delay(0, note("delay"))
		env.task.defer(note("defer"))
		note("now")()
		env.task.wait()
		env.task.wait()
	end)
	list(
		order,
		"now defer PreRender RenderStepped spawn PreAnimation PreSimulation Stepped PostSimulation delay Heartbeat"
	)
end

tests["spawn runs at once, defer after"] = function()
	local w = world()
	local task = w.env.task
	local order = {}
	run(w, function()
		task.defer(table.insert, order, "deferred")
		task.spawn(function(...)
			table.insert(order, select("#", ...))
			task.defer(table.insert, order, "last")
		end, nil, nil)
		table.insert(order, "after")
		task.wait()
	end)
	list(order, "2 after deferred last")
end

tests["an error in a thread is reported and not lost"] = function()
	local w = world()
	run(w, function()
		w.env.task.spawn(error, "first", 0)
		w.env.task.delay(1, error, "second", 0)
		w.env.task.wait(2)
	end)
	list(w.thrown, "first second")
end

tests["cancel stops what was asked for"] = function()
	local w = world()
	local task = w.env.task
	local order = {}
	run(w, function()
		task.cancel(task.delay(0.1, table.insert, order, "delay"))
		task.cancel(task.defer(table.insert, order, "defer"))
		local thread = task.spawn(function()
			task.wait(0.1)
			table.insert(order, "wait")
		end)
		task.cancel(thread)
		same(coroutine.status(thread), "dead")
		task.wait(1)
		raises(function()
			task.cancel(coroutine.running())
		end, "cannot cancel thread")
		raises(function()
			task.cancel(nil)
		end, "thread expected, got nil")
	end)
	list(order, "")
	list(w.thrown, "")
end

tests["nothing left to happen is stuck, at once"] = function()
	local w = world()
	same(
		run(w, function()
			coroutine.yield()
		end, 1e6),
		"stuck"
	)
	near(w.env.time(), 0)
	same(
		run(w, function()
			w.env.task.wait(math.huge)
		end),
		"stuck"
	)
end

tests["a wait longer than the limit is late"] = function()
	local w = world()
	same(
		run(w, function()
			w.env.task.wait(10)
		end, 5),
		"late"
	)
	near(w.env.time(), 5)
end

tests["a connection to Heartbeat may count frames, but does not wait for ever"] = function()
	local w = world()
	local heartbeat = w.env.game:GetService("RunService").Heartbeat
	local thread
	local frames = 0
	heartbeat:Connect(function(dt)
		near(dt, 1 / 60)
		frames += 1
		if frames == 30 then
			w.env.task.spawn(thread)
		end
	end)
	same(
		run(w, function()
			thread = coroutine.running()
			coroutine.yield()
		end, 5),
		"done"
	)
	near(w.env.time(), 0.5)
	same(
		run(w, function()
			coroutine.yield()
		end, 5),
		"stuck"
	)
end

tests["Heartbeat:Wait wakes in the next frame"] = function()
	local w = world()
	same(
		run(w, function()
			near(w.env.game:GetService("RunService").Heartbeat:Wait(), 1 / 60)
		end),
		"done"
	)
end

tests["a loop that waits for the clock ends"] = function()
	local env = world().env
	local before = env.os.clock()
	while env.os.clock() - before < 0.01 do
	end
	same(env.time(), 0)
end

tests["the date goes on with the clock"] = function()
	local w = world()
	run(w, function()
		same(w.env.os.time(), 1_700_000_000)
		w.env.task.wait(90)
		same(w.env.os.time(), 1_700_000_090)
		same(w.env.os.date("!%Y-%m-%d %H:%M:%S"), "2023-11-14 22:14:50")
		near(w.env.tick(), 1_700_000_090, 1e-3)
	end, 100)
end

tests["the old wait takes 29 ms at least"] = function()
	local w = world()
	run(w, function()
		local took, at = w.env.wait()
		near(took, 2 / 60)
		near(at, 2 / 60)
	end)
end

tests["a thread that defers itself for ever is stopped"] = function()
	local w = world()
	local task = w.env.task
	local function again()
		task.defer(again)
	end
	run(w, function()
		task.defer(again)
		task.wait()
	end)
	same(#w.thrown, 1)
end

tests["what is not a function or a thread is refused"] = function()
	local task = world().env.task
	raises(function()
		task.spawn(nil)
	end, "invalid argument #1 to 'spawn' (function or thread expected)")
	raises(function()
		task.synchronize()
	end, "task.synchronize does not exist in bloodmoon test (there are no Actors). Mock it")
	same(task.nothing, nil)
end

return tests
