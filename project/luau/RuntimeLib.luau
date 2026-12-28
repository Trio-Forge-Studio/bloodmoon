--!strict

-- The runtime library of roblox-ts, which is under the MIT license, Copyright (c) 2018-2026 roblox-ts, changed by Bloodmoon:
-- what is thrown is what is caught. Every name keeps its arguments, as packages that roblox-ts compiled call them.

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

-- What a `throw` gives has no place in it, and a thing thrown again would be shown where that was done. So the last thing
-- that this library threw again, or rejected a promise with, is kept with the traceback of where it was thrown first.
local HERE = debug.info(1, "s")
local lastProblem: any = nil
local lastTrace: string? = nil

-- For `xpcall`: keeps where `problem` was thrown.
local function keep(problem)
	-- 1 is this function, 2 is `error`, and 3 is who called that.
	if not (lastTrace and rawequal(problem, lastProblem) and debug.info(3, "s") == HERE) then
		lastProblem, lastTrace = problem, debug.traceback(nil, 2)
	end
	return problem
end

local function throwAgain(problem, trace)
	lastProblem, lastTrace = problem, trace
	error(problem, 0)
end

-- Where `problem` was thrown, as a traceback, if this library knows: it has just thrown it again, or `promise` was rejected with it.
function TS.thrownAt(problem, promise)
	return if promise ~= nil and promise._thrownAt
		then promise._thrownAt
		elseif rawequal(problem, lastProblem) then lastTrace
		else nil
end

function TS.async(callback)
	return function(...)
		local n = select("#", ...)
		local args = { ... }
		local promise: any, trace
		promise = Promise.new(function(resolve, reject)
			local ok, result = xpcall(callback, keep, unpack(args, 1, n))
			if ok then
				resolve(result)
			else
				trace = lastTrace
				if promise then
					promise._thrownAt = trace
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
		throwAgain(value, TS.thrownAt(value, promise) or debug.traceback(nil, 2))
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
		trySuccess, exitTypeOrTryError, returns = xpcall(try, keep)
	end
	local exitType, tryError, trace
	if trySuccess then
		exitType = exitTypeOrTryError
	else
		tryError = exitTypeOrTryError
		trace = lastTrace
	end

	local catchSuccess = true
	local catchError

	-- if try block failed, and catch block exists, execute catch
	if not trySuccess and catch then
		-- It is caught: nobody asks any more where it was thrown.
		lastProblem, lastTrace = nil, nil

		local newExitTypeOrCatchError, newReturns
		if finally then
			catchSuccess, newExitTypeOrCatchError, newReturns = xpcall(catch, keep, tryError)
		else
			-- What it throws goes on by itself.
			newExitTypeOrCatchError, newReturns = catch(tryError)
		end
		local newExitType
		if catchSuccess then
			newExitType = newExitTypeOrCatchError
		else
			catchError = newExitTypeOrCatchError
			trace = lastTrace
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
			throwAgain(catchError, trace)
		end

		-- if try block threw an error and there was no catch block, rethrow it
		if not trySuccess and not catch then
			throwAgain(tryError, trace)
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
					local isKnown = rawequal(value, lastProblem) and debug.info(co, 1, "s") == HERE
					throwAgain(value, if isKnown then lastTrace else debug.traceback(co))
				end
				return {
					value = value,
					done = coroutine.status(co) == "dead",
				}
			end
		end,
	}
end

return TS
