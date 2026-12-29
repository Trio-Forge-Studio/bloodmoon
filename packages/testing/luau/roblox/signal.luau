-- RBXScriptSignal and RBXScriptConnection.

local kind = require("./kind")
local missing = require("./missing")

local STATE = {}

local signal_meta: any = kind.define("RBXScriptSignal", {})
local connection_meta: any = kind.define("RBXScriptConnection", {})

local function of(value: any, name: string, method: string): any
	if kind.typeof(value) ~= name then
		error(`Expected ':' not '.' calling member function {method}`, 0)
	end
	return rawget(value, STATE)
end

local function disconnect(link: any)
	if link.connected then
		link.connected = false
		local list = link.signal.links
		local at = table.find(list, link)
		if at then
			table.remove(list, at)
		end
	end
end

local connection_methods = {}

function connection_methods.Disconnect(self: any)
	local link = of(self, "RBXScriptConnection", "Disconnect")
	-- Unlike after `Destroy`, what is still deferred does not run.
	link.dropped = true
	disconnect(link)
end

connection_meta.__index = function(self: any, key: any)
	if key == "Connected" then
		return rawget(self, STATE).connected
	elseif connection_methods[key] then
		return connection_methods[key]
	elseif key == "disconnect" then
		return connection_methods.Disconnect
	end
	error(`{tostring(key)} is not a valid member of RBXScriptConnection`, 0)
end
connection_meta.__newindex = function(_, key: any)
	error(`{tostring(key)} cannot be assigned to`, 0)
end
connection_meta.__tostring = function()
	return "Connection"
end

local methods = {}

local function connect(self: any, method: string, work: any, once: boolean): any
	local state = of(self, "RBXScriptSignal", method)
	if type(work) ~= "function" then
		-- Roblox only prints this, and gives a connection.
		state.clock.say("Attempt to connect failed: Passed value is not a function")
		return setmetatable({ [STATE] = { signal = state, connected = false } }, connection_meta)
	end
	if state.guard then
		state.guard()
	end
	local link = {
		signal = state,
		connected = true,
		dropped = false,
		ran = false,
		once = once,
		work = work,
		owner = state.clock.owner(),
	}
	table.insert(state.links, link)
	if state.opened then
		state.opened()
	end
	return setmetatable({ [STATE] = link }, connection_meta)
end

function methods.Connect(self: any, work: any): any
	return connect(self, "Connect", work, false)
end

function methods.Once(self: any, work: any): any
	return connect(self, "Once", work, true)
end

function methods.Wait(self: any): ...any
	local state = of(self, "RBXScriptSignal", "Wait")
	if state.guard then
		state.guard()
	end
	local thread = coroutine.running()
	local link = {
		signal = state,
		connected = true,
		dropped = false,
		ran = false,
		once = true,
		thread = thread,
		owner = state.clock.owner(),
	}
	table.insert(state.links, link)
	state.clock.sleeps(`{state.label}:Wait()`)
	if state.opened then
		-- Not before this thread sleeps: what is waiting for a listener would wake it too early.
		state.clock.defer(state.opened)
	end
	return coroutine.yield()
end

signal_meta.__index = function(_: any, key: any)
	if methods[key] then
		return methods[key]
	elseif key == "connect" then
		return methods.Connect
	elseif key == "wait" then
		return methods.Wait
	elseif key == "ConnectParallel" then
		missing.raise("RBXScriptSignal:ConnectParallel", "there are no Actors", 2)
	end
	error(`{tostring(key)} is not a valid member of RBXScriptSignal`, 0)
end
signal_meta.__newindex = function(_, key: any)
	error(`{tostring(key)} cannot be assigned to`, 0)
end
signal_meta.__tostring = function(self: any)
	return `Signal {rawget(self, STATE).name}`
end

local signal = {}

local function call(state: any, link: any, args: any)
	-- Disconnected before it is called: a handler that fires the signal again must not come back here.
	if link.once then
		disconnect(link)
		link.ran = true
	end
	if link.thread then
		if coroutine.status(link.thread) == "suspended" then
			state.clock.resume(link.thread, table.unpack(args, 1, args.n))
		end
	else
		-- An error in a handler is of the one who connected it, whoever fires.
		local clock = state.clock
		clock.run_for(link.owner, function()
			clock.resume(clock.create(link.work), table.unpack(args, 1, args.n))
		end)
	end
end

-- `is_deferred` is asked at each firing, as `Workspace.SignalBehavior` can change. `guard` may refuse a connection.
-- `label` names the signal in messages.
function signal.new(
	name: string,
	clock: any,
	is_deferred: () -> boolean,
	guard: (() -> ())?,
	label: string?,
	opened: (() -> ())?
): any
	return setmetatable({
		[STATE] = {
			name = name,
			label = label or name,
			links = {},
			clock = clock,
			is_deferred = is_deferred,
			guard = guard,
			-- Called after a connection was made.
			opened = opened,
		},
	}, signal_meta)
end

-- `hears`, when it is there, says of an owner whether what is theirs gets it.
function signal.fire_for(self: any, hears: ((any) -> boolean)?, ...: any)
	local state = rawget(self, STATE)
	if #state.links == 0 then
		return
	end
	local args = table.pack(...)
	-- A copy: one that is connected while the signal fires is not called. The last connected is called first,
	-- as in Roblox, which does not promise it.
	local links = table.clone(state.links)
	local deferred = state.is_deferred()
	for at = #links, 1, -1 do
		local link = links[at]
		if state.clock.is_over(link.owner) or (hears and not hears(link.owner)) then
			continue
		elseif not deferred then
			if link.connected then
				call(state, link, args)
			end
		else
			state.clock.defer(function()
				-- After `Destroy` what was fired before still arrives; one that ran once does not run again.
				if not link.dropped and not link.ran then
					call(state, link, args)
				end
			end, nil, state.label)
		end
	end
end

function signal.fire(self: any, ...: any)
	signal.fire_for(self, nil, ...)
end

function signal.disconnect_all(self: any)
	local state = rawget(self, STATE)
	for _, link in table.clone(state.links) do
		disconnect(link)
	end
end

-- How many functions are connected, and how many threads wait. With `hears` only those of the owners it takes.
function signal.count(self: any, hears: ((any) -> boolean)?): (number, number)
	local functions, threads = 0, 0
	local state = rawget(self, STATE)
	for _, link in state.links do
		if state.clock.is_over(link.owner) or (hears and not hears(link.owner)) then
			continue
		elseif link.work then
			functions += 1
		elseif coroutine.status(link.thread) == "suspended" then
			threads += 1
		end
	end
	return functions, threads
end

return signal
