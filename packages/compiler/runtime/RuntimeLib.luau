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

function TS.async(callback)
	return function(...)
		local n = select("#", ...)
		local args = { ... }
		return Promise.new(function(resolve, reject)
			local ok, result = pcall(callback, unpack(args, 1, n))
			if ok then
				resolve(result)
			else
				reject(result)
			end
		end)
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
		error(value, 2)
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
	local trySuccess, exitTypeOrTryError, returns = pcall(try)
	local exitType, tryError
	if trySuccess then
		exitType = exitTypeOrTryError
	else
		tryError = exitTypeOrTryError
	end

	local catchSuccess = true
	local catchError

	-- if try block failed, and catch block exists, execute catch
	if not trySuccess and catch then
		local newExitTypeOrCatchError, newReturns
		catchSuccess, newExitTypeOrCatchError, newReturns = pcall(catch, tryError)
		local newExitType
		if catchSuccess then
			newExitType = newExitTypeOrCatchError
		else
			catchError = newExitTypeOrCatchError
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
			error(catchError, 2)
		end

		-- if try block threw an error and there was no catch block, rethrow it
		if not trySuccess and not catch then
			error(tryError, 2)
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
					error(value, 2)
				end
				return {
					value = value,
					done = coroutine.status(co) == "dead",
				}
			end
		end,
	}
end

-- Where the index `index`, which counts from 0, stands in a list of `length` entries, or `default` without one: cut to a
-- whole number, counted from the end below 0, and never outside the list. `NaN` is 0.
local function place(index, length, default)
	if index == nil then
		return default
	elseif index ~= index then
		return 0
	end
	local whole = math.modf(index)
	if whole < 0 then
		return math.max(length + whole, 0)
	end
	return math.min(whole, length)
end

-- `list.at(index)` of an index that is not written out.
function TS.at(list, index)
	local whole = if index == index then math.modf(index) else 0
	if whole < 0 then
		whole += #list
	end
	return list[whole + 1]
end

-- `list.slice(start, finish)`, as JavaScript has it.
function TS.slice(list, start, finish)
	local length = #list
	local from = place(start, length, 0)
	local to = place(finish, length, length)
	return table.move(list, from + 1, to, 1, table.create(math.max(to - from, 0)))
end

-- `list.lastIndexOf(value, start)`, which counts from 0 and gives -1 when `value` is not there.
function TS.lastIndexOf(list, value, start)
	local last = #list
	if start ~= nil then
		local whole = if start == start then math.modf(start) else 0
		if whole < 0 then
			whole += last
		end
		last = math.min(whole + 1, last)
	end
	for i = last, 1, -1 do
		if list[i] == value then
			return i - 1
		end
	end
	return -1
end

-- The methods of texts that are not written in place. Places count bytes, from 0.

-- A place in a text as JavaScript reads one where it does not count from the end.
local function position(value, length, default)
	if value == nil then
		return default
	elseif value ~= value then
		return 0
	end
	return (math.modf(math.clamp(value, 0, length)))
end

-- `text.slice(start, finish)` of places that are not written out.
function TS.textSlice(text, start, finish)
	local length = #text
	-- What most calls give, for which `string.sub` is right by itself.
	if start and finish and start >= 0 and start <= length and finish >= 0 and finish <= length then
		return string.sub(text, start + 1, finish)
	end
	return string.sub(text, place(start, length, 0) + 1, place(finish, length, length))
end

-- `text.at(index)` of an index that is not written out.
function TS.textAt(text, index)
	local whole = if index == index then math.modf(index) else 0
	if whole < 0 then
		whole += #text
	end
	if whole >= 0 and whole < #text then
		return string.sub(text, whole + 1, whole + 1)
	end
	return nil
end

-- `text.charAt(index)` of an index that is not written out.
function TS.charAt(text, index)
	local whole = if index == index then math.modf(index) else 0
	if whole < 0 or whole >= #text then
		return ""
	end
	return string.sub(text, whole + 1, whole + 1)
end

function TS.startsWith(text, part, at)
	local from = position(at, #text, 0)
	return string.sub(text, from + 1, from + #part) == part
end

function TS.endsWith(text, part, finish)
	local last = position(finish, #text, #text)
	local from = last - #part
	return from >= 0 and string.sub(text, from + 1, last) == part
end

-- `text.lastIndexOf(part, from)`, which gives -1 when `part` is not there.
function TS.textLastIndexOf(text, part, from)
	local last = #text
	if from == from then
		last = position(from, last, last)
	end
	if part == "" then
		return last
	end
	-- Each find from the start is quick, and there is no one that looks backwards.
	local found = -1
	local at = string.find(text, part, 1, true)
	while at and at - 1 <= last do
		found = at - 1
		at = string.find(text, part, at + 1, true)
	end
	return found
end

-- `text.split(separator, most)` with `most`: without it `string.split` is JavaScript's.
function TS.split(text, separator, most)
	local parts = string.split(text, separator)
	if most ~= nil then
		-- JavaScript counts `most` in 32 bits, so that -1 is all of them.
		local count = if most - most == 0 then math.modf(most) % 4294967296 else 0
		for index = #parts, count + 1, -1 do
			parts[index] = nil
		end
	end
	return parts
end

-- What stands for the `part` found at `first`: `by`, in which `$` begins a sign, or what `by` gives.
local function replacement(text, part, first, by)
	if type(by) == "function" then
		-- In brackets: a function of Luau may hand on several values.
		return (by(part, first - 1, text))
	end
	return (string.gsub(by, "%$([$&`'])", function(sign)
		if sign == "$" then
			return "$"
		elseif sign == "&" then
			return part
		elseif sign == "`" then
			return string.sub(text, 1, first - 1)
		end
		return string.sub(text, first + #part)
	end))
end

function TS.replace(text, part, by)
	local first = string.find(text, part, 1, true)
	if not first then
		return text
	end
	return string.sub(text, 1, first - 1) .. replacement(text, part, first, by) .. string.sub(text, first + #part)
end

function TS.replaceAll(text, part, by)
	local result = {}
	local kept = 1
	-- An empty `part` stands before every byte, and at the end.
	local step = math.max(#part, 1)
	local first = string.find(text, part, 1, true)
	while first do
		table.insert(result, string.sub(text, kept, first - 1))
		table.insert(result, replacement(text, part, first, by))
		kept = first + #part
		first = string.find(text, part, first + step, true)
	end
	table.insert(result, string.sub(text, kept))
	return table.concat(result)
end

-- What `padStart` and `padEnd` add to `text`.
local function padding(text, length, fill)
	local missing = math.floor(length) - #text
	fill = fill or " "
	if not (missing > 0) or fill == "" then
		return ""
	end
	return string.sub(string.rep(fill, math.ceil(missing / #fill)), 1, missing)
end

function TS.padStart(text, length, fill)
	return padding(text, length, fill) .. text
end

function TS.padEnd(text, length, fill)
	return text .. padding(text, length, fill)
end

-- `Object.keys`, `values` and `entries` of a table that holds an object's fields, in no order.
function TS.objectKeys(object)
	local result = {}
	for key in pairs(object) do
		table.insert(result, key)
	end
	return result
end

function TS.objectValues(object)
	local result = {}
	for _, value in pairs(object) do
		table.insert(result, value)
	end
	return result
end

function TS.objectEntries(object)
	local result = {}
	for key, value in pairs(object) do
		table.insert(result, { key, value })
	end
	return result
end

-- `Object.fromEntries(entries)` of a list of pairs. The last pair with a key wins.
function TS.fromEntries(entries)
	local result = {}
	for _, entry in ipairs(entries) do
		result[entry[1]] = entry[2]
	end
	return result
end

-- `Object.assign(target, ...)`. A source that is not there is passed over.
function TS.assign(target, ...)
	for i = 1, select("#", ...) do
		local source = select(i, ...)
		if source then
			for key, value in pairs(source) do
				target[key] = value
			end
		end
	end
	return target
end

-- `value.toFixed(digits)`: a half goes away from zero, and JavaScript's words for what is no plain number.
function TS.toFixed(value, digits)
	if digits == nil then
		digits = 0
	elseif not (digits >= 0 and digits <= 99 and digits % 1 == 0) then
		error(`toFixed: the number of digits is a whole number from 0 to 99, not {digits}`, 2)
	end
	if value ~= value then
		return "NaN"
	elseif math.abs(value) >= 1e21 then
		if value == math.huge then
			return "Infinity"
		elseif value == -math.huge then
			return "-Infinity"
		end
		return tostring(value)
	elseif value == 0 then
		-- Without the minus of -0.
		value = 0
	end
	local text = string.format(string.format("%%.%df", digits), value)
	-- `%f` gives an exact half the even figure, where it does not round it up itself.
	if math.abs(value) * 2 ^ digits % 2 == 0.5 then
		local last = string.byte(text, -1)
		if last % 2 == 0 then
			text = string.sub(text, 1, -2) .. string.char(last + 1)
		end
	end
	return text
end

function TS.toReversed(list)
	local count = #list
	local result = table.create(count)
	for i = 1, count do
		result[i] = list[count - i + 1]
	end
	return result
end

function TS.reverse(list)
	local low, high = 1, #list
	while low < high do
		list[low], list[high] = list[high], list[low]
		low += 1
		high -= 1
	end
	return list
end

-- `list.with(index, value)`, which raises an error where the list has no such entry.
function TS.with(list, index, value)
	local count = #list
	local whole = if index == index then math.modf(index) else 0
	if whole < 0 then
		whole += count
	end
	if whole < 0 or whole >= count then
		error(`with: a list of {count} entries has none at {index}`, 2)
	end
	local result = table.clone(list)
	result[whole + 1] = value
	return result
end

function TS.fill(list, value, start, finish)
	local length = #list
	for i = place(start, length, 0) + 1, place(finish, length, length) do
		list[i] = value
	end
	return list
end

-- `list.splice(start)` takes all from `start` on, and `list.splice(start, count, ...)` puts the other arguments where it
-- takes `count`. Gives what it took.
function TS.splice(list, start, count, ...)
	local length = #list
	local from = place(start, length, 0)
	local gone = length - from
	if count ~= nil then
		gone = if count == count then math.clamp(math.modf(count), 0, gone) else 0
	end
	local taken = table.move(list, from + 1, from + gone, 1, table.create(gone))
	local added = select("#", ...)
	if added ~= gone then
		table.move(list, from + gone + 1, length, from + added + 1)
		for i = length, length - gone + added + 1, -1 do
			list[i] = nil
		end
	end
	if added > 0 then
		table.move({ ... }, 1, added, from + 1, list)
	end
	return taken
end

function TS.toSpliced(list, ...)
	local result = table.clone(list)
	TS.splice(result, ...)
	return result
end

-- What `compare` says of two entries, as `TS.sort` asks it: a number below 0 and `true` mean that the first comes before.
function TS.before(compare)
	if compare == nil then
		return nil
	end
	return function(a, b)
		local said = compare(a, b)
		if type(said) == "number" then
			return said < 0
		end
		return said
	end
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

function TS.union(set, other)
	local result = {}
	for value in set do
		result[value] = true
	end
	for value in other do
		result[value] = true
	end
	return result
end

function TS.intersection(set, other)
	local result = {}
	for value in set do
		if other[value] then
			result[value] = true
		end
	end
	return result
end

function TS.difference(set, other)
	local result = {}
	for value in set do
		if not other[value] then
			result[value] = true
		end
	end
	return result
end

function TS.symmetricDifference(set, other)
	local result = TS.difference(set, other)
	for value in other do
		if not set[value] then
			result[value] = true
		end
	end
	return result
end

function TS.isSubsetOf(set, other)
	for value in set do
		if not other[value] then
			return false
		end
	end
	return true
end

function TS.isSupersetOf(set, other)
	return TS.isSubsetOf(other, set)
end

function TS.isDisjointFrom(set, other)
	for value in set do
		if other[value] then
			return false
		end
	end
	return true
end

-- `Map.groupBy(list, keyOf)`: each entry of `list` under the key that `keyOf` gives for it, in the order of the list. As in
-- JavaScript, what is added to the list on the way is gone through too.
function TS.groupBy(list, keyOf)
	local groups = {}
	local index = 1
	local value = list[1]
	while value ~= nil do
		local key = keyOf(value, index - 1)
		local group = groups[key]
		if group then
			table.insert(group, value)
		else
			groups[key] = { value }
		end
		index += 1
		value = list[index]
	end
	return groups
end

return TS
