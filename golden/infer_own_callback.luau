-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Variables that the callback of their own call uses. What a callback returns is only asked where
-- it tells something.
local Signal
do
	Signal = setmetatable({}, {
		__tostring = function()
			return "Signal"
		end,
	})
	Signal.__index = Signal
	function Signal.new(...)
		local self = setmetatable({}, Signal)
		return self:constructor(...) or self
	end
	function Signal:constructor()
		self.callbacks = {}
	end
	function Signal:Connect(callback)
		self.callbacks[callback] = true
		return {
			Disconnect = function()
				local _exp = self.callbacks
				-- ▼ Set.delete ▼
				local _valueExisted = _exp[callback] ~= nil
				_exp[callback] = nil
				-- ▲ Set.delete ▲
				return nil
			end,
		}
	end
	function Signal:Fire(value)
		local _array = {}
		local _length = #_array
		for _v in self.callbacks do
			_length += 1
			_array[_length] = _v
		end
		for _, callback in _array do
			callback(value)
		end
	end
	function Signal:count()
		-- ▼ ReadonlySet.size ▼
		local _size = 0
		for _ in self.callbacks do
			_size += 1
		end
		-- ▲ ReadonlySet.size ▲
		return _size
	end
end
local function on(signal, callback)
	local connection = signal:Connect(callback)
	return function()
		return connection.Disconnect()
	end
end
local function start(callback, ...)
	local args = { ... }
	return {
		stop = function()
			return print("stopped", unpack(args))
		end,
	}
end
local numbers = Signal.new()
local off
off = on(numbers, function(value)
	return off()
end)
local offAgain
offAgain = on(numbers, function(value)
	return offAgain()
end)
local started
started = start(function(value)
	return started.stop()
end, 5)
local function timers()
	local later
	later = task.delay(1, function()
		return task.cancel(later)
	end)
	local soon
	soon = task.spawn(function(value)
		return print(soon, value)
	end, 5)
	local routine
	routine = coroutine.create(function()
		return coroutine.status(routine)
	end)
	local never
	never = listen(numbers, function(value)
		return never()
	end)
	return { later, soon, routine }
end
local Clock
do
	Clock = setmetatable({}, {
		__tostring = function()
			return "Clock"
		end,
	})
	Clock.__index = Clock
	function Clock.new(...)
		local self = setmetatable({}, Clock)
		return self:constructor(...) or self
	end
	function Clock:constructor()
		self.off = on(numbers, function()
			return self.off()
		end)
		self.tick = task.delay(1, function()
			return task.cancel(self.tick)
		end)
	end
end
local again
again = function()
	return task.delay(1, function()
		return again()
	end)
end
local function repeats()
	return task.delay(1, function()
		return repeats()
	end)
end
-- `Function` beside another function is called as that one, and gives `any`.
local function call(run)
	return run(1)
end
local tagged = function(value)
	return value
end
local function run()
	print(numbers:count())
	numbers:Fire(1)
	print(numbers:count())
	started.stop()
	print(call(function(value)
		return value + 1
	end), tagged({
		field = "a1",
	}).field)
end
return {
	timers = timers,
	repeats = repeats,
	call = call,
	run = run,
	Clock = Clock,
	again = again,
}
