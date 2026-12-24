-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Uses of one alias of a function type fit when their arguments do.
local pass = function(info, process)
	return function(...)
		local params = { ... }
		print(info.id)
		process(params)
	end
end
local function pair(given)
	local Send = given.Send
	if Send == nil then
		Send = pass
	end
	return {
		Send = Send,
		Recv = pass,
	}
end
-- A list of what follows from each item of another list.
local function chain(systems)
	for _, system in systems do
		if type(system) == "function" then
			system(0)
		else
			local run = system[1]
			local config = system[2]
			if not config.runIf or config.runIf() then
				run(unpack((config.args or { 0 })))
			end
		end
	end
end
-- Mapped twice, it is a list all the same.
local function first(...)
	local given = { ... }
	local _result = given[1]
	if _result ~= nil then
		_result = _result.value
	end
	return _result
end
-- A signal that sends anything can stand for one that sends nothing.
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
		self.held = {}
	end
	function Signal:Connect(callback)
		table.insert(self.held, callback)
	end
	function Signal:Fire(...)
		local args = { ... }
		for _, callback in self.held do
			callback(unpack(args))
		end
	end
end
local function register(entries, signal)
	table.insert(entries, {
		signal = signal,
	})
	return #entries
end
local function aliases()
	local both = pair({})
	both.Send({
		id = "one",
	}, function(params)
		return print(params[1])
	end)(4)
	both.Recv({
		id = "two",
	}, function(params)
		return print(params[1])
	end)(5)
	chain({ function()
		return print("bare")
	end, { function(a)
		return print("given", a)
	end, {
		args = { 3 },
	} } })
	chain({ { function()
		return print("never")
	end, {
		runIf = function()
			return false
		end,
	} } })
	print((first({
		value = 1,
	}, {
		value = "b",
	})))
	local signal = Signal.new()
	signal:Connect(function(a, b)
		return print(a, b)
	end)
	print(register({}, signal))
	signal:Fire(1, "c")
end
return {
	aliases = aliases,
}
