-- lune run tests/scripts/thrown.luau
--
-- What `throw`, `finally` and `await` ask of the runtime library: a value arrives as it was thrown, and where it was thrown first is
-- known for that very error or not at all. The Luau below is written as the compiler writes it (`lower/try.blood`, and the unit tests
-- of `apps/bloodmoon/tests/luau/thrown_tests.blood` hold it to that).
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local task = require("@lune/task")

local OURS = "packages/compiler/runtime"
-- As `tests/reference/roblox-ts/setup.mjs` installs it.
local STOCK = "tests/reference/roblox-ts/node_modules/roblox-ts/include"

local failed = 0
local function check(what: string, is_right: any, got: any)
	if not is_right then
		failed += 1
		print(`{what}:\n  got {got}`)
	end
end

local warned: { string } = {}

-- A runtime library, with stand-ins for what it asks of Roblox.
local function library(dir: string): any
	local instance: any = setmetatable({}, {
		__index = function(self, key)
			return if key == "Parent" then self else nil
		end,
	})
	instance.Promise = "Promise"
	-- Lune puts its own words around a text that a coroutine failed with. Roblox gives the text.
	local coroutines = table.clone(coroutine) :: any
	function coroutines.resume(co, ...)
		local answer = table.pack(coroutine.resume(co, ...))
		if not answer[1] and type(answer[2]) == "string" then
			answer[2] = string.match(answer[2], "^runtime error: (.*)\nstack traceback:\n") or answer[2]
		end
		return table.unpack(answer, 1, answer.n)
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
		promise = promise or luau.load(fs.readFile(`{dir}/Promise.luau`), { debugName = "Promise", environment = env })()
		return promise
	end
	return luau.load(fs.readFile(`{dir}/RuntimeLib.luau`), { debugName = "RuntimeLib", environment = env })()
end

local TS = library(OURS)

-- Runs `source` as a script of the game with `runtime` as its `TS`. Gives what it returns, and the number of the line
-- that ends in `-- NAME`.
local function game(source: string, runtime: any): (any, (string) -> number)
	local env: any = setmetatable({ TS = runtime, task = task }, { __index = getfenv() })
	local lines = string.split(source, "\n")
	local function at(name: string): number
		for number, line in lines do
			if string.sub(line, -(#name + 3)) == `-- {name}` then
				return number
			end
		end
		error(`no line is called {name}`)
	end
	return luau.load(source, { debugName = "game", environment = env })(), at
end

local function names(trace: string?, line: number): boolean
	return trace ~= nil and string.find(trace, `"game"]:{line}%f[%D]`) ~= nil
end

-- What a handler around it all sees, as that of `bloodmoon test` does: the value, where the library says it was thrown, and
-- the traceback of the handler itself.
local function outside(run: () -> ()): (any, string?, string)
	local known, own = nil, ""
	local _, problem = xpcall(run, function(problem)
		known, own = TS.thrownAt(problem), debug.traceback(nil, 2)
		return problem
	end)
	return problem, known, own
end

-- What the listener of `--traces` hears of it: the library is only asked after the error is over.
local function heard(run: () -> ()): (any, string?)
	local calls = ""
	local _, problem = xpcall(run, function(problem)
		calls = debug.traceback(nil, 2)
		return problem
	end)
	return problem, TS.thrownBefore(tostring(problem), calls)
end

local cases, at = game([[
local function find(what)
	error(what, 0) -- find
end
local cases = {}
function cases.first(what)
	local _success, _error = xpcall(function()
		error(what, 0) -- first
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	if not _success then
		error(TS.rethrown(_error, _thrown), 0) -- firstOn
	end
end
function cases.second(what)
	local _success, _error = xpcall(function()
		error(what, 0) -- second
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end
function cases.cleaned(what, clean)
	local _success, _error = xpcall(function()
		task.wait()
		find(what)
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	clean()
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end
function cases.shared(body)
	local _success, _error = xpcall(body, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	task.wait()
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end
function cases.one()
	find("same") -- one
end
function cases.other()
	find("same") -- other
end
function cases.caughtAndThrown(what, again)
	local _success, _error = pcall(function()
		find(what)
	end)
	local _thrown
	if not _success then
		_success, _error = xpcall(function(e)
			error(e, 0) -- again
		end, TS.keep, _error)
		_thrown = not _success and TS.kept(_error)
	end
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end
function cases.later(value)
	error(value, 0) -- later
end
function cases.luauError(what)
	pcall(cases.first, what)
	local nothing = nil
	return nothing.field -- luauError
end
return cases
]], TS)

-- ---- A traceback is that of this very error ----

for _, case in { "first", "second" } do
	local problem, known = outside(function()
		cases[case]("same")
	end)
	check(`{case}: the value`, problem == "same", problem)
	check(`{case}: its own line`, names(known, at(case)), known)
end

do
	-- Two threads at once, and what each cleans up throws and catches too.
	local found = {}
	for _, case in { "one", "other" } do
		task.spawn(function()
			xpcall(function()
				cases.cleaned("same", function()
					task.wait()
					pcall(cases.first, "same")
					task.wait()
				end)
			end, function(problem)
				found[case] = TS.thrownAt(problem)
				return problem
			end)
		end)
	end
	task.wait(0.2)
	for case, known in found do
		check(`two threads, {case}: the line`, names(known, at("find")) and not names(known, at("first")), known)
	end
	check("two threads: both", found.one ~= nil and found.other ~= nil, "one is missing")
end

do
	-- The same text from two places, thrown on by one line before anyone asks.
	local calls, message = {}, "same"
	for i, body in { cases.one, cases.other } do
		task.spawn(function()
			xpcall(function()
				cases.shared(body)
			end, function(problem)
				calls[i] = debug.traceback(nil, 2)
				return problem
			end)
		end)
	end
	task.wait(0.05)
	for i = 1, 2 do
		local known = TS.thrownBefore(message, calls[i])
		check(`two tracebacks would fit, {i}: none is given`, known == nil, known)
	end
	task.wait(0.05)
	local _, known = heard(function()
		cases.shared(cases.one)
	end)
	check("afterwards one fits again", names(known, at("one")), known)
end

do
	local problem, known, own = outside(function()
		cases.caughtAndThrown("x", true)
	end)
	check("a second throw: the value", problem == "x", problem)
	check("a second throw: its line", names(known, at("again")), known or own)
end

do
	local value = {}
	outside(function()
		cases.first(value)
	end)
	local problem, known, own = outside(function()
		cases.later(value)
	end)
	check("thrown again much later: the value", problem == value, problem)
	check("thrown again much later: no old traceback", known == nil and names(own, at("later")), known or own)
	local _, before = heard(function()
		cases.later("same")
	end)
	check("thrown again much later: nor for a listener", before == nil, before)
end

do
	local problem, known = outside(function()
		cases.luauError("x")
	end)
	check("an error of Luau after a caught throw", known == nil and string.find(problem, `:{at("luauError")}:`), known or problem)
	local _, before = heard(function()
		cases.luauError("x")
	end)
	check("an error of Luau after a caught throw, for a listener", before == nil, before)
end

-- ---- What is kept goes away ----

do
	local function churn()
		for _ = 1, 400 do
			table.create(20000, 0)
		end
	end
	local held = setmetatable({}, { __mode = "k" })
	churn()
	local before = gcinfo()
	for i = 1, 100000 do
		local value = { i }
		held[value] = true
		pcall(cases.first, value)
		pcall(cases.first, string.rep("long ", 200) .. i)
	end
	task.wait(0.05)
	local tries = 0
	while next(held) and tries < 50 do
		churn()
		tries += 1
	end
	check("100,000 throws and catches: no value is held", next(held) == nil, "some are")
	check("100,000 throws and catches: no text is held", gcinfo() - before < 30000, `{gcinfo() - before} KB more`)

	local value = {}
	held[value] = true
	local failing = TS.async(function()
		cases.first(value)
	end)
	failing():catch(function() end)
	value = nil :: any
	failing = nil :: any
	task.wait(0.1)
	tries = 0
	while next(held) and tries < 50 do
		churn()
		tries += 1
	end
	check("a promise that is dropped holds nothing", next(held) == nil, "it does")
end

-- ---- The handler ----

for _, value in { {}, newproxy(true), 12, true, "text" } do
	local problem = outside(function()
		cases.first(value)
	end)
	check(`{type(value)} comes as it was`, rawequal(problem, value), problem)
end
do
	local problem = outside(function()
		cases.first(nil)
	end)
	check("nil comes as it was", problem == nil, problem)
end

do
	-- A full stack: the value is what an `xpcall` whose handler does nothing would give. One frame below the last, Luau can
	-- call no handler at all, and `pcall` is the only one to keep the value.
	local value = {}
	local depth = 0
	local function probe(n)
		depth = n
		pcall(probe, n + 1)
	end
	coroutine.wrap(probe)(1)
	local function at_depth(n, limit, run)
		if n < limit then
			local answer = table.pack(pcall(at_depth, n + 1, limit, run))
			if not answer[1] then
				error(answer[2], 0)
			end
			return table.unpack(answer, 2, answer.n)
		end
		return run()
	end
	local function thrown()
		error(value, 0)
	end
	local function below(back, run)
		local ok, problem
		coroutine.wrap(function()
			ok, problem = pcall(at_depth, 1, depth - back, run)
		end)()
		return ok and rawequal(problem, value), problem
	end
	local tried = 0
	for back = 0, 12 do
		local is_kept = below(back, function()
			local _, problem = xpcall(thrown, function(problem)
				return problem
			end)
			return problem
		end)
		if is_kept then
			tried += 1
			local is_right, got = below(back, function()
				local _success, _error = xpcall(thrown, TS.keep)
				local _thrown = not _success and TS.kept(_error)
				return if _thrown and _thrown.isLost then _thrown.value else _error
			end)
			check(`a full stack, {back} below: the value`, is_right, got)
		end
	end
	check("a full stack: it was reached", tried > 3 and tried < 13, tried)
end

-- ---- `finally` that waits, and `await` ----

local waits, waits_at = game([[
local function find(what)
	task.wait()
	error(what, 0) -- find
end
local cases = {}
cases.load = TS.async(function()
	find("not found")
end)
cases.soon = TS.async(function()
	error("at once", 0) -- soon
end)
cases.cleaned = TS.async(function(done)
	local _success, _error = xpcall(function()
		TS.await(cases.load())
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	task.wait()
	TS.await(TS.Promise.new(function(resolve)
		task.delay(0.01, resolve)
	end))
	done()
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end)
return cases
]], TS)

do
	table.clear(warned)
	local is_done = false
	local made = waits.cleaned(function()
		is_done = true
	end)
	task.wait(0.3)
	local problem
	made:catch(function(thrown)
		problem = thrown
	end)
	check("a finally that waits runs to its end", is_done, is_done)
	check("through await and a finally: the value", problem == "not found", problem)
	check("through await and a finally: the line", names(TS.thrownAt(problem, made), waits_at("find")), TS.thrownAt(problem, made))
	check("through await and a finally: the warning", names(warned[#warned], waits_at("find")), warned[#warned])
end

local line = waits_at("find")
for name, make in {
	load = function()
		return waits.load()
	end,
	passedOn = function()
		return waits.load():andThen(print):finally(function() end)
	end,
	all = function()
		return TS.Promise.all({ waits.load(), TS.Promise.resolve(1) })
	end,
	race = function()
		return TS.Promise.race({ waits.load(), TS.Promise.new(function() end) })
	end,
	any = function()
		return TS.Promise.any({ waits.load(), waits.load() })
	end,
	returned = TS.async(function()
		return waits.load()
	end),
} do
	table.clear(warned)
	local made = make()
	task.wait(0.15)
	check(`{name}: the warning names the throw`, names(warned[#warned], line), warned[#warned])
	local problem
	made:catch(function(thrown)
		problem = thrown
	end)
	check(`{name}: the value`, problem == "not found", problem)
	check(`{name}: the line`, names(TS.thrownAt(problem, made), line), TS.thrownAt(problem, made))
end

do
	-- Another throw of the same text is another one.
	local made = waits.load():catch(function()
		return TS.Promise.reject("not found")
	end)
	task.wait(0.1)
	check("the same text rejected anew has no old line", TS.thrownAt("not found", made) == nil, TS.thrownAt("not found", made))
	local all = TS.Promise.all({ waits.soon(), waits.load() })
	all:catch(function() end)
	task.wait(0.1)
	check("all: the first failure counts", names(TS.thrownAt("at once", all), waits_at("soon")), TS.thrownAt("at once", all))
end

-- ---- A package of roblox-ts on our runtime, and one of ours on theirs ----

do
	-- As roblox-ts writes it: its own `throw` has a place in its text, and its `try` is `TS.try`.
	local theirs = game([[
local cases = {}
function cases.thrown()
	error("theirs")
end
function cases.through(run)
	TS.try(run, nil, function() end)
end
function cases.caught(run)
	local caught
	TS.try(function()
		TS.try(run, function(e)
			error(e, 0)
		end, function() end)
	end, function(e)
		caught = e
	end)
	return caught
end
cases.awaited = TS.async(function(promise)
	TS.await(promise)
end)
return cases
]], TS)
	local problem = outside(theirs.thrown)
	check("their throw keeps its place", string.match(problem, ":%d+: theirs$"), problem)
	local ours = function()
		cases.first("ours")
	end
	local passed, known = outside(function()
		theirs.through(ours)
	end)
	check("our text passes their finally as it is", passed == "ours", passed)
	check("our text passes their finally with its line", names(known, at("first")), known)
	check("their catch has our text", theirs.caught(ours) == "ours", theirs.caught(ours))
	local rejected = theirs.awaited(TS.async(ours)())
	local got
	rejected:catch(function(thrown)
		got = thrown
	end)
	check("our text passes their await as it is", got == "ours", got)
end

-- As `lower/try.blood` writes the `finally` and the `catch` of a package.
local PACKAGE = [[
local cases = {}
function cases.cleaned(run, clean)
	local _success, _error = xpcall(run, TS and TS.keep or function(_problem)
		return _problem
	end)
	local _thrown = not _success and (TS and TS.kept and TS.kept(_error))
	clean()
	if not _success then
		error(TS and TS.rethrown and TS.rethrown(_error, _thrown) or _error, 0)
	end
end
function cases.thrown()
	error("ours", 0) -- thrown
end
return cases
]]

do
	local stock = library(STOCK)
	local ours, ours_at = game(PACKAGE, stock)
	local is_clean = false
	local ok, problem = pcall(ours.cleaned, ours.thrown, function()
		is_clean = true
	end)
	check("on their runtime: the finally runs", is_clean, is_clean)
	check("on their runtime: the value", not ok and problem == "ours", problem)
	local got
	stock.try(ours.thrown, function(thrown)
		got = thrown
	end)
	check("on their runtime: their catch has our text", got == "ours", got)
	ok, problem = pcall(function()
		stock.try(ours.thrown, nil, function() end)
	end)
	check("on their runtime: passed on by their try, it gets a place", not ok and string.match(problem, ": ours$"), problem)

	-- The same Luau on ours.
	local here = game(PACKAGE, TS)
	local passed, known = outside(function()
		here.cleaned(here.thrown, function() end)
	end)
	check("on our runtime: the value", passed == "ours", passed)
	check("on our runtime: the line", names(known, ours_at("thrown")), known)
end

if failed > 0 then
	print(`{failed} wrong`)
	process.exit(1)
end
print("The runtime library does what it should.")
