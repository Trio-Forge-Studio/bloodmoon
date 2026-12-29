local signal = require("../roblox/signal")
local make_clock = require("../roblox/clock")
local kind = require("../roblox/kind")
local help = require("./roblox_world")
local same, list, raises = help.same, help.list, help.raises

local tests = {}

local function made(deferred: boolean?)
	local thrown = {}
	local clock = make_clock(function(value)
		table.insert(thrown, value)
	end, function()
		return 0
	end)
	return signal.new("Test", clock, function()
		return deferred == true
	end), clock, thrown
end

local function settle(clock: any)
	clock.wait_for(function()
		return false
	end, 1)
end

tests["the last connected is called first"] = function()
	local s = made()
	local order = {}
	for at = 1, 3 do
		s:Connect(function(value)
			table.insert(order, at * 10 + value)
		end)
	end
	signal.fire(s, 1)
	list(order, "31 21 11")
end

tests["a connection can end, also while the signal fires"] = function()
	local s = made()
	local order = {}
	local first
	first = s:Connect(function()
		table.insert(order, "first")
	end)
	s:Connect(function()
		first:Disconnect()
		s:Connect(function()
			table.insert(order, "new")
		end)
	end)
	same(first.Connected, true)
	signal.fire(s)
	same(first.Connected, false)
	list(order, "")
end

tests["Once runs once, even when it fires the signal itself"] = function()
	local s = made()
	local count = 0
	s:Once(function()
		count += 1
		signal.fire(s)
	end)
	signal.fire(s)
	signal.fire(s)
	same(count, 1)
end

tests["Wait gives what the signal was fired with"] = function()
	local s = made()
	local got
	coroutine.resume(coroutine.create(function()
		got = table.pack(s:Wait())
	end))
	same(signal.count(s), 0)
	signal.fire(s, nil, 2, nil)
	same(got.n, 3)
	same(got[2], 2)
end

tests["an error in one does not stop the others"] = function()
	local s, _, thrown = made()
	local count = 0
	s:Connect(function()
		count += 1
	end)
	s:Connect(function()
		error("bad", 0)
	end)
	signal.fire(s)
	same(count, 1)
	list(thrown, "bad")
end

tests["deferred ones run at the end, and not after Disconnect"] = function()
	local s, clock = made(true)
	local order = {}
	local gone = s:Connect(function()
		table.insert(order, "gone")
	end)
	s:Once(function(value)
		table.insert(order, value)
	end)
	signal.fire(s, "a")
	signal.fire(s, "b")
	gone:Disconnect()
	list(order, "")
	settle(clock)
	list(order, "a")
end

tests["deferred signals stop at a depth of 10"] = function()
	local s, clock, thrown = made(true)
	local count = 0
	s:Connect(function()
		count += 1
		signal.fire(s)
	end)
	signal.fire(s)
	settle(clock)
	same(count, 10)
	same(#thrown, 1)
end

tests["a signal is not a table to a program"] = function()
	local s = made()
	same(kind.typeof(s), "RBXScriptSignal")
	same(kind.type(s), "userdata")
	same(tostring(s), "Signal Test")
	same(kind.typeof(s:Connect(print)), "RBXScriptConnection")
	-- Roblox writes "Attempt to connect failed", and gives a connection all the same.
	same(kind.typeof(s:Connect(nil)), "RBXScriptConnection")
	raises(function()
		return s.Fire
	end, "Fire is not a valid member of RBXScriptSignal")
	raises(function()
		return s:ConnectParallel(print)
	end, "RBXScriptSignal:ConnectParallel does not exist in bloodmoon test")
	raises(function()
		for _ in s do
		end
	end, "attempt to iterate over a RBXScriptSignal value")
end

return tests
