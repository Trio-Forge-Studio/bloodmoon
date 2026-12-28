-- lune run project/luau/try.luau
--
-- What our runtime library still knows of a thrown text, which has no place in it: where it was thrown first.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local task = require("@lune/task")

local PROMISE = "project/luau/Promise.luau"

local failed = 0
local function check(what: string, is_right: any, got: any)
	if not is_right then
		failed += 1
		print(`{what}:\n  got {got}`)
	end
end

local instance: any = setmetatable({}, {
	__index = function(self, key)
		return if key == "Parent" then self else nil
	end,
})
instance.Promise = "Promise"
local warned: { string } = {}
-- Lune puts its own words around a text that a coroutine failed with. Roblox gives the text.
local coroutines = table.clone(coroutine) :: any
function coroutines.resume(co, ...)
	local ok, answer = coroutine.resume(co, ...)
	if not ok and type(answer) == "string" then
		answer = string.match(answer, "^runtime error: (.*)\nstack traceback:\n") or answer
	end
	return ok, answer
end
local env: any = setmetatable({
	coroutine = coroutines,
	script = instance,
	task = task,
	warn = function(text)
		table.insert(warned, text)
	end,
	game = {
		GetService = function()
			return {
				Heartbeat = {
					Wait = function()
						task.wait()
					end,
				},
			}
		end,
	},
}, { __index = getfenv() })
local promise: any = nil
function env.require()
	promise = promise or luau.load(fs.readFile(PROMISE), { debugName = "Promise", environment = env })()
	return promise
end
local TS: any = luau.load(fs.readFile("project/luau/RuntimeLib.luau"), { debugName = "RuntimeLib", environment = env })()

-- As the compiler writes them. The line of the `throw` is 2, that of the first `try` 6.
local source = [[
local function find(id: string)
	error("not found", 0)
end
local cases = {}
function cases.finally()
	TS.try(function()
		find("a")
	end, nil, function() end)
end
function cases.again()
	TS.try(function()
		find("a")
	end, function(err)
		error(err, 0)
	end)
end
function cases.againFinally()
	TS.try(function()
		find("a")
	end, function(err)
		error(err, 0)
	end, function() end)
end
cases.load = TS.async(function()
	find("a")
end)
cases.later = TS.async(function()
	task.wait()
	find("a")
end)
cases.awaited = TS.async(function()
	TS.await(cases.later())
end)
cases.cleaned = TS.async(function()
	TS.try(function()
		TS.await(cases.later())
	end, nil, function() end)
end)
cases.chained = function()
	return cases.load():andThen(print)
end
cases.chainedLater = function()
	return cases.later():andThen(print):finally(function() end)
end
cases.all = function()
	return TS.Promise.all({ cases.load() })
end
cases.allLater = function()
	return TS.Promise.all({ cases.later(), TS.Promise.resolve(1) })
end
cases.any = function()
	return TS.Promise.any({ cases.load(), cases.load() })
end
cases.someLater = function()
	return TS.Promise.some({ cases.later(), TS.Promise.resolve(1) }, 2)
end
cases.race = function()
	return TS.Promise.race({ cases.load(), cases.later() })
end
cases.raceLater = function()
	return TS.Promise.race({ cases.later(), TS.Promise.new(function() end) })
end
cases.returned = TS.async(function()
	return cases.load()
end)
cases.steps = function()
	for _ in TS.generator(function()
		find("a")
	end).next do end
end
return cases
]]
env.TS = TS
local cases: any = luau.load(source, { debugName = "game", environment = env })()

-- What an outer handler, such as that of `bloodmoon test`, sees of an error that nobody catches.
local function outside(run: () -> ()): (any, string?, string)
	local known, own
	local _, problem = xpcall(run, function(problem)
		known, own = TS.thrownAt(problem), debug.traceback(nil, 2)
		return problem
	end)
	return problem, known, own
end
local function names(trace: string?, line: number): boolean
	return trace ~= nil and string.find(trace, `"game"]:{line}%f[%D]`) ~= nil
end

for name, line in { finally = 2, againFinally = 21, steps = 2 } do
	local problem, known = outside(cases[name])
	check(`{name}: the value`, problem == "not found", problem)
	check(`{name}: the place`, names(known, line), known)
end
do
	local problem, _, own = outside(cases.again)
	check("again: the value", problem == "not found", problem)
	check("again: the place is in the trace itself", names(own, 14), own)
end
for _, name in { "load", "later", "awaited", "cleaned", "chained", "chainedLater", "all", "allLater", "any", "someLater", "race", "raceLater", "returned" } do
	table.clear(warned)
	local made = cases[name]()
	local held
	task.wait(0.1)
	check(`{name}: one warning`, #warned > 0, #warned)
	check(`{name}: the warning names the throw`, names(warned[#warned], 2), warned[#warned])
	made:catch(function(problem)
		held = problem
	end)
	check(`{name}: the value`, held == "not found", held)
	check(`{name}: the place`, names(TS.thrownAt("not found", made), 2), TS.thrownAt("not found", made))
	if process.args[1] == "--show" then
		print(`---- {name}\n{warned[#warned]}`)
	end
end

do
	-- Another error than that of the promise before it has another place.
	table.clear(warned)
	cases.load():catch(function()
		return promise.reject("another")
	end)
	task.wait(0.1)
	check("another error: the warning", #warned == 1 and not names(warned[1], 2), warned[1])
end

if failed > 0 then
	print(`{failed} wrong`)
	process.exit(1)
end
print("The runtime library does what it should.")
