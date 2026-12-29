--!strict

local Promise = require(script.Parent.Promise)

local RunService = game:GetService("RunService")

local OUTPUT_PREFIX = "roblox-ts: "
local NODE_MODULES = "node_modules"
local DEFAULT_SCOPE = "@rbxts"

local TS = {}

TS.Promise = Promise

-- re-execution creates a fresh TS table, but preserves the runtime's ModuleScript identity
TS.__runtimeScript = script

local function isPlugin(context)
	return RunService:IsStudio() and context:FindFirstAncestorWhichIsA("Plugin") ~= nil
end

function TS.getModule(context, scope, moduleName)
	-- legacy call signature
	if moduleName == nil then
		moduleName = scope
		scope = DEFAULT_SCOPE
	end

	-- ensure modules have fully replicated
	if RunService:IsRunning() and RunService:IsClient() and not isPlugin(context) and not game:IsLoaded() then
		game.Loaded:Wait()
	end

	local object = context
	repeat
		local nodeModulesFolder = object:FindFirstChild(NODE_MODULES)
		if nodeModulesFolder then
			local scopeFolder = nodeModulesFolder:FindFirstChild(scope)
			if scopeFolder then
				local module = scopeFolder:FindFirstChild(moduleName)
				if module then
					return module
				end
			end
		end
		object = object.Parent
	until object == nil

	error(OUTPUT_PREFIX .. "Could not find module: " .. moduleName, 2)
end

-- This is a hash which TS.import uses as a kind of linked-list-like history of [Script who Loaded] -> Library
local currentlyLoading = {}
local registeredLibraries = {}

function TS.import(context, module, ...)
	for i = 1, select("#", ...) do
		module = module:WaitForChild((select(i, ...)))
	end

	if module.ClassName ~= "ModuleScript" then
		error(OUTPUT_PREFIX .. "Failed to import! Expected ModuleScript, got " .. module.ClassName, 2)
	end

	currentlyLoading[context] = module

	-- Check to see if a case like this occurs:
	-- module -> Module1 -> Module2 -> module

	-- WHERE currentlyLoading[module] is Module1
	-- and currentlyLoading[Module1] is Module2
	-- and currentlyLoading[Module2] is module

	local currentModule = module
	local depth = 0

	while currentModule do
		depth = depth + 1
		currentModule = currentlyLoading[currentModule]

		if currentModule == module then
			local str = currentModule.Name -- Get the string traceback

			for _ = 1, depth do
				currentModule = currentlyLoading[currentModule]
				str = str .. "  ⇒ " .. currentModule.Name
			end

			error(OUTPUT_PREFIX .. "Failed to import! Detected a circular dependency chain: " .. str, 2)
		end
	end

	if not registeredLibraries[module] then
		local registeredBy = _G[module]
		if registeredBy ~= nil and (type(registeredBy) ~= "table" or registeredBy.__runtimeScript ~= script) then
			error(
				OUTPUT_PREFIX
				.. "Invalid module access! Do you have multiple TS runtimes trying to import this? "
				.. module:GetFullName(),
				2
			)
		end

		_G[module] = TS
		registeredLibraries[module] = true -- register as already loaded for subsequent calls
	end

	local data = require(module) :: any

	if currentlyLoading[context] == module then -- Thread-safe cleanup!
		currentlyLoading[context] = nil
	end

	return data
end

function TS.instanceof(obj, class)
	-- custom Class.instanceof() check
	if type(class) == "table" and type(class.instanceof) == "function" then
		return class.instanceof(obj)
	end

	-- metatable check
	if type(obj) == "table" then
		obj = getmetatable(obj)
		while obj ~= nil do
			if obj == class then
				return true
			end
			local mt = getmetatable(obj)
			if mt then
				obj = mt.__index
			else
				obj = nil
			end
		end
	end

	return false
end

-- A text or a number that is thrown has no place in it, so that a `catch` gets what was thrown. And a value that is
-- thrown on, behind a `finally` or an `await`, would be traced to where that was done. So the first place goes along:
-- `TS.keep` takes the traceback, `TS.kept` hands it to the code that made the call, and `TS.rethrown` leaves it for
-- whoever hears of the error next. A traceback is only given for the very error that it belongs to, or not at all.

-- What `TS.keep` has, until `TS.kept` takes it, which is the next thing that runs: 1 is the value alone, 2 is both.
local heldValue, heldTrace, held = nil, nil, 0

-- By thread: what is thrown on next, the line that does it, and the traceback of where it was thrown first.
local passing = setmetatable({}, { __mode = "k" })
-- By that line and the text, for whoever hears of an error only later. `false` where two tracebacks would fit.
local heard, count = {}, 0
-- With more than so many in one moment, none is told: a loop that throws and catches holds no more than this.
local MOST_HEARD = 100
-- When the two were last asked to be emptied, and have not been yet.
local sweeping = nil

local function sweep()
	table.clear(passing)
	heard, count = {}, 0
	sweeping = nil
end

-- The traceback that goes with `problem`, in a handler that has it now, when the line that threw it was one that
-- threw it on. `thread` is where it was thrown, when that is not this one.
local function passed(problem, thread)
	local record = passing[thread or coroutine.running()]
	if not record or not rawequal(record.problem, problem) then
		return nil
	end
	for level = if thread then 0 else 2, 8 do
		local called
		if thread then
			called = debug.info(thread, level, "f")
		else
			called = debug.info(level, "f")
		end
		if called == error then
			local source, line
			if thread then
				source, line = debug.info(thread, level + 1, "sl")
			else
				source, line = debug.info(level + 1, "sl")
			end
			return if source == record.source and line == record.line then record.trace else nil
		end
	end
	return nil
end

-- The handler of an `xpcall`: `success, problem = xpcall(f, TS.keep)`.
function TS.keep(problem)
	-- Nothing is called before the value is safe: a full stack has no room for it, and Luau would give another value.
	heldValue, heldTrace, held = problem, nil, 1
	heldTrace = passed(problem) or debug.traceback(nil, 2)
	held = 2
	return problem
end

-- Right after a call under `TS.keep` has failed: what to give `TS.rethrown` for that error.
function TS.kept(problem)
	local kept = if held == 2
		then { trace = heldTrace }
		elseif held == 1 then { isLost = true, value = heldValue }
		else {}
	heldValue, heldTrace, held = nil, nil, 0
	return kept
end

-- `error(TS.rethrown(problem, kept), 0)`: gives what to throw on. It has to stand in the line that throws.
function TS.rethrown(problem, kept)
	if kept.isLost then
		problem = kept.value
	end
	local trace = kept.trace
	local source, line = debug.info(2, "sl")
	passing[coroutine.running()] = if trace
		then { problem = problem, trace = trace, source = source, line = line }
		else nil
	-- Without `task`, nothing would empty it.
	if task and count <= MOST_HEARD and (type(problem) == "string" or type(problem) == "number") then
		local key = `{source}:{line}\0{problem}`
		local before = heard[key]
		heard[key] = if trace and (before == nil or before == trace) then trace else false
		if before == nil then
			count += 1
			if count > MOST_HEARD then
				heard = {}
			end
		end
	end
	if task and (not sweeping or os.clock() - sweeping > 1) then
		sweeping = os.clock()
		-- Behind the errors that are on their way to their listeners.
		task.defer(function()
			task.defer(sweep)
		end)
	end
	return problem
end

-- Where `problem` was thrown, as a traceback, if this library knows: for a handler that has it, or for what `promise`
-- was rejected with.
function TS.thrownAt(problem, promise)
	if promise then
		return promise._thrownAt
	end
	return passed(problem)
end

-- The same for whoever hears of an error later, as `ScriptContext.Error` does: `calls` is its traceback, whose first
-- line says what threw it.
function TS.thrownBefore(message, calls)
	local source, line = string.match(calls, "^%s*([^\n]-):(%d+)")
	if not source then
		source, line = string.match(calls, "^%s*([^\n]-), [Ll]ine (%d+)")
	end
	return source and count <= MOST_HEARD and heard[`{source}:{line}\0{message}`] or nil
end

function TS.async(callback)
	return function(...)
		local n = select("#", ...)
		local args = { ... }
		local promise, trace
		promise = Promise.new(function(resolve, reject)
			local ok, result = xpcall(callback, TS.keep, unpack(args, 1, n))
			if ok then
				resolve(result)
			else
				local kept = TS.kept(result)
				trace = kept.trace
				if promise then
					promise._thrownAt = trace
				end
				if kept.isLost then
					result = kept.value
				end
				reject(result)
			end
		end)
		-- It failed before there was a promise.
		promise._thrownAt = promise._thrownAt or trace
		return promise
	end
end

function TS.await(promise)
	if not Promise.is(promise) then
		return promise
	end

	local status, value = promise:awaitStatus()
	if status == Promise.Status.Resolved then
		return value
	elseif status == Promise.Status.Rejected then
		error(TS.rethrown(value, { trace = promise._thrownAt }), 0)
	else
		error("The awaited Promise was cancelled", 2)
	end
end

local SIGN = 2 ^ 31
local COMPLEMENT = 2 ^ 32
local function bit_sign(num)
	-- Restores the sign after an unsigned conversion according to 2s complement.
	if bit32.btest(num, SIGN) then
		return num - COMPLEMENT
	else
		return num
	end
end

function TS.bit_lrsh(a, b)
	return bit_sign(bit32.arshift(a, b))
end

TS.TRY_RETURN = 1
TS.TRY_BREAK = 2
TS.TRY_CONTINUE = 3

function TS.try(try, catch, finally)
	-- execute try
	local trySuccess, exitTypeOrTryError, returns
	if catch then
		trySuccess, exitTypeOrTryError, returns = pcall(try)
	else
		trySuccess, exitTypeOrTryError, returns = xpcall(try, TS.keep)
	end
	local exitType, tryError, kept
	if trySuccess then
		exitType = exitTypeOrTryError
	else
		tryError = exitTypeOrTryError
		if not catch then
			kept = TS.kept(tryError)
		end
	end

	local catchSuccess = true
	local catchError

	-- if try block failed, and catch block exists, execute catch
	if not trySuccess and catch then
		local newExitTypeOrCatchError, newReturns
		if finally then
			catchSuccess, newExitTypeOrCatchError, newReturns = xpcall(catch, TS.keep, tryError)
		else
			-- What it throws goes on by itself.
			newExitTypeOrCatchError, newReturns = catch(tryError)
		end
		local newExitType
		if catchSuccess then
			newExitType = newExitTypeOrCatchError
		else
			catchError = newExitTypeOrCatchError
			kept = TS.kept(catchError)
		end

		if newExitType then
			exitType, returns = newExitType, newReturns
		end
	end

	-- execute finally
	if finally then
		local newExitType, newReturns = finally()
		if newExitType then
			exitType, returns = newExitType, newReturns
		end
	end

	-- if exit type is a control flow, do not rethrow errors
	if exitType ~= TS.TRY_RETURN and exitType ~= TS.TRY_BREAK and exitType ~= TS.TRY_CONTINUE then
		-- if catch block threw an error, rethrow it
		if not catchSuccess then
			error(TS.rethrown(catchError, kept), 0)
		end

		-- if try block threw an error and there was no catch block, rethrow it
		if not trySuccess and not catch then
			error(TS.rethrown(tryError, kept), 0)
		end
	end

	return exitType, returns
end

function TS.generator(callback)
	local co = coroutine.create(callback)
	return {
		next = function(...)
			if coroutine.status(co) == "dead" then
				return { done = true }
			else
				local success, value = coroutine.resume(co, ...)
				if success == false then
					error(TS.rethrown(value, { trace = passed(value, co) or debug.traceback(co) }), 0)
				end
				return {
					value = value,
					done = coroutine.status(co) == "dead",
				}
			end
		end,
	}
end

-- How many entries are put in order one by one, before they are merged.
local SORT_RUN = 8

-- Sorts `list` by `less(a, b)`, which says whether `a` comes before `b`, and gives it back. Entries of which neither
-- comes before the other keep their order, as in JavaScript: it is only asked whether the right one comes before the
-- left one. The list is written at the end, so an error in `less` leaves it as it was.
function TS.sort(list, less)
	if less == nil then
		table.sort(list)
		return list
	end

	local count = #list
	if count < 2 then
		return list
	elseif count == 2 then
		local first, second = list[1], list[2]
		if less(second, first) then
			first, second = second, first
		end
		list[1], list[2] = first, second
		return list
	elseif count == 3 then
		local first, second, third = list[1], list[2], list[3]
		if less(second, first) then
			first, second = second, first
		end
		if less(third, second) then
			if less(third, first) then
				first, second, third = third, first, second
			else
				second, third = third, second
			end
		end
		list[1], list[2], list[3] = first, second, third
		return list
	end

	local from = table.move(list, 1, count, 1, table.create(count))
	for low = 1, count, SORT_RUN do
		for i = low + 1, math.min(low + SORT_RUN - 1, count) do
			local value = from[i]
			local at = i - 1
			while at >= low and less(value, from[at]) do
				from[at + 1] = from[at]
				at -= 1
			end
			from[at + 1] = value
		end
	end

	local to = if count > SORT_RUN then table.create(count) else from
	local width = SORT_RUN
	while width < count do
		for low = 1, count, width * 2 do
			local left = low
			local mid = low + width
			local right = mid
			local high = math.min(mid + width - 1, count)

			-- Nothing is on the right, or the halves are in order already.
			if mid > count or not less(from[mid], from[mid - 1]) then
				table.move(from, low, high, low, to)
				continue
			end

			local at = low
			local x, y = from[left], from[right]
			while true do
				if less(y, x) then
					to[at] = y
					at += 1
					right += 1
					if right > high then
						table.move(from, left, mid - 1, at, to)
						break
					end
					y = from[right]
				else
					to[at] = x
					at += 1
					left += 1
					if left >= mid then
						table.move(from, right, high, at, to)
						break
					end
					x = from[left]
				end
			end
		end
		from, to = to, from
		width *= 2
	end

	return table.move(from, 1, count, 1, list)
end

return TS
