-- The `coroutine` of a program under test: it keeps what was thrown.
local help = require("./roblox_world")
local make = require("../coroutines")

local function library(): (any, any)
	local reported = {}
	return make(function(thrown)
		table.insert(reported, thrown)
	end), reported
end

local tests = {}

tests["resume gives the value that was thrown, also after a yield"] = function()
	local coroutine, reported = library()
	local value = { a = 1 }
	local thread = coroutine.create(function(first)
		help.same(coroutine.yield(first + 1), "in")
		error(value)
	end)
	help.list({ coroutine.resume(thread, 1) }, "true 2")
	local ok, thrown = coroutine.resume(thread, "in")
	help.same(ok, false)
	help.same(thrown, value)
	help.same(coroutine.status(thread), "dead")
	help.list({ coroutine.resume(thread) }, "false cannot resume dead coroutine")
	help.same(#reported, 0)
end

tests["nil is thrown as nil, and nils are handed on"] = function()
	local coroutine = library()
	help.same(select("#", coroutine.resume(coroutine.create(function() return nil, nil end))), 3)
	local ok, thrown = coroutine.resume(coroutine.create(function() error(nil) end))
	help.list({ ok, tostring(thrown) }, "false nil")
end

tests["wrap raises what was thrown"] = function()
	local coroutine = library()
	local value = {}
	local ok, thrown = pcall(coroutine.wrap(function() error(value) end))
	help.same(ok, false)
	help.same(thrown, value)
	local next_one = coroutine.wrap(function()
		coroutine.yield(1, nil)
		error("text", 0)
	end)
	help.same(select("#", next_one()), 2)
	help.raises(next_one, "text")
	help.raises(next_one, "cannot resume dead coroutine")
end

tests["one inside another"] = function()
	local coroutine, reported = library()
	local value = {}
	local ok, thrown = coroutine.resume(coroutine.create(function()
		local inner = coroutine.create(function() error(value) end)
		local inner_ok, inner_thrown = coroutine.resume(inner)
		assert(not inner_ok and inner_thrown == value)
		error("outer", 0)
	end))
	help.list({ ok, thrown }, "false outer")
	help.same(#reported, 0)
end

tests["a thread that something else runs reports its error"] = function()
	local world = help.world()
	local coroutine, reported = library()
	local value = {}
	world.env.task.spawn(coroutine.create(function() error(value) end))
	help.same(reported[1], value)
	-- Begun by `resume`, ended by the scheduler.
	coroutine.resume(coroutine.create(function()
		world.env.task.wait(1)
		error("later", 0)
	end))
	world.wait_for(function() return false end, 2)
	help.same(reported[2], "later")
	help.same(#world.thrown, 0)
end

tests["close"] = function()
	local coroutine = library()
	local value = {}
	local failed = coroutine.create(function() error(value) end)
	coroutine.resume(failed)
	local ok, thrown = coroutine.close(failed)
	help.same(ok, false)
	help.same(thrown, value)
	local asleep = coroutine.create(function() coroutine.yield() end)
	coroutine.resume(asleep)
	help.same(coroutine.close(asleep), true)
	help.same(coroutine.status(asleep), "dead")
end

return tests
