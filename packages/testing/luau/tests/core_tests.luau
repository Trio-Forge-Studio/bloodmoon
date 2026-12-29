-- `describe`, `it` and the hooks, in a world of the stand-ins.
local help = require("./roblox_world")
local make_core = require("../core")
local make_expect = require("../expect").make
local make_chain = require("../chain").make
local make_coroutine = require("../coroutines")

-- What a spec file sees: `declare(jest, env, log)` is its body. Answers one line for each test, as
-- "a > b: passed", what `log` was given, the results themselves, and the core.
local function run(declare: (any, any, any) -> (), options: any): (string, string, any, any)
	local world = help.world()
	local env = world.env
	local host: any = {
		typeof = world.typeof,
		task = env.task,
		now = function()
			return 0
		end,
		wait_for = world.wait_for,
		waiting = world.waiting,
		show = function(value)
			return if type(value) == "string" then `"{value}"` elseif type(value) == "table" then "\{…}" else tostring(value)
		end,
		env = env,
	}
	host.expect = make_expect(host)
	host.chain = make_chain(host)
	local core = make_core(host)
	world.on_error, world.whose, host.owner = core.thrown_aside, core.running, world.owner
	env.coroutine = make_coroutine(core.thrown_aside)
	env.pcall, env.expect = pcall, host.chain.expect
	for name, value in core.testez do
		env[name] = value
	end
	local jest = table.clone(core.jest)
	jest.expect = host.expect.expect

	local logged, lines, results = {}, {}, {}
	local function log(text: any)
		table.insert(logged, tostring(text))
	end
	env.task.spawn(function()
		local ok, why = xpcall(declare, core.failure_of, jest, env, log)
		if not ok then
			table.insert(core.failures, why)
		end
	end)
	if core.can_run() then
		core.run(function(result)
			table.insert(results, result)
			table.insert(lines, `{table.concat(result.path, " > ")}: {result.status}`)
		end, options and options.wanted)
	end
	return table.concat(lines, "\n"), table.concat(logged, " "), results, core
end

local function same(got: string, wanted: { string } | string)
	help.same(got, if type(wanted) == "table" then table.concat(wanted, "\n") else wanted)
end

local function has(failures: any, at: number, text: string)
	local wrong = failures[at]
	if not wrong then
		error(`expected a failure with "{text}", got {#failures} failures`, 2)
	elseif not string.find(wrong.message, text, 1, true) then
		error(`expected a failure with "{text}", got "{wrong.message}"`, 2)
	end
end

local function nothing() end

local tests = {}

-- The order.

tests["Jest: hooks go around each test, from the outside in and back"] = function()
	local _, log = run(function(jest, _, log)
		local function hooks(name: string)
			for _, kind in { "beforeAll", "beforeEach", "afterEach", "afterAll" } do
				for i = 1, 2 do
					jest[kind](function()
						log(`{name}.{kind}{i}`)
					end)
				end
			end
		end
		hooks("top")
		jest.it("one", function() log("one") end)
		jest.describe("in", function()
			hooks("in")
			jest.it("two", function() log("two") end)
		end)
	end)
	same(log, "top.beforeAll1 top.beforeAll2 "
		.. "top.beforeEach1 top.beforeEach2 one top.afterEach1 top.afterEach2 "
		.. "in.beforeAll1 in.beforeAll2 "
		.. "top.beforeEach1 top.beforeEach2 in.beforeEach1 in.beforeEach2 two "
		.. "in.afterEach1 in.afterEach2 top.afterEach1 top.afterEach2 "
		.. "in.afterAll1 in.afterAll2 top.afterAll1 top.afterAll2")
end

tests["TestEZ: afterEach goes from the last to the first"] = function()
	local _, log = run(function(_, env, log)
		for i = 1, 2 do
			env.beforeEach(function() log(`before{i}`) end)
			env.afterEach(function() log(`after{i}`) end)
		end
		env.it("one", function() log("one") end)
	end)
	same(log, "before1 before2 one after2 after1")
end

tests["blocks and tests run in the order they are written"] = function()
	local lines = run(function(jest)
		jest.it("a", nothing)
		jest.describe("b", function()
			jest.test("c", nothing)
		end)
		jest.it("d", nothing)
	end)
	same(lines, { "a: passed", "b > c: passed", "d: passed" })
end

-- Which tests run.

tests["Jest: only, skip and todo"] = function()
	same((run(function(jest)
		jest.it("a", nothing)
		jest.it.skip("b", nothing)
		jest.xit("c", nothing)
		jest.it.todo("d")
	end)), { "a: passed", "b: skipped", "c: skipped", "d: todo" })
	same((run(function(jest)
		jest.it("a", nothing)
		jest.it.only("b", nothing)
		jest.fit("c", nothing)
		jest.it.todo("d")
	end)), { "a: skipped", "b: passed", "c: passed", "d: skipped" })
end

tests["Jest: only and skip of a block"] = function()
	same((run(function(jest)
		jest.describe.only("a", function()
			jest.it("b", nothing)
			jest.it.skip("c", nothing)
			jest.describe("d", function()
				jest.it("e", nothing)
			end)
		end)
		jest.it("f", nothing)
	end)), { "a > b: passed", "a > c: skipped", "a > d > e: passed", "f: skipped" })
	same((run(function(jest)
		jest.describe.skip("a", function()
			jest.it.only("b", nothing)
			jest.describe("c", function()
				jest.it("d", nothing)
			end)
		end)
		jest.it("e", nothing)
	end)), { "a > b: skipped", "a > c > d: skipped", "e: passed" })
end

tests["Jest: an only inside a block with only counts for the tests beside it"] = function()
	same((run(function(jest)
		jest.describe.only("a", function()
			jest.it("b", nothing)
			jest.it.only("c", nothing)
		end)
	end)), { "a > b: skipped", "a > c: passed" })
	-- Only for those: a block further in changes nothing around it.
	same((run(function(jest)
		jest.describe.only("a", function()
			jest.it("b", nothing)
			jest.describe("c", function()
				jest.it.only("d", nothing)
				jest.it("e", nothing)
			end)
		end)
	end)), { "a > b: passed", "a > c > d: passed", "a > c > e: skipped" })
end

tests["TestEZ: FOCUS, SKIP and FIXME, as functions and in names"] = function()
	same((run(function(_, env)
		env.describe("a", function()
			env.FOCUS()
			env.it("b", nothing)
			env.itSKIP("c", nothing)
			env.describe("d", function()
				env.SKIP()
				env.it("e", nothing)
				env.itFOCUS("f", nothing)
			end)
		end)
		env.it("g", nothing)
	end)), { "a > b: passed", "a > c: skipped", "a > d > e: skipped", "a > d > f: passed", "g: skipped" })
	same((run(function(_, env)
		env.describeSKIP("a", function()
			env.it("b", nothing)
		end)
		env.describe("c", function()
			env.FIXME("later")
			env.it("d", nothing)
		end)
		env.itFIXME("e", nothing)
		env.it("f", nothing)
	end)), { "a > b: skipped", "c > d: skipped", "e: skipped", "f: passed" })
	same((run(function(_, env)
		env.describeFOCUS("a", function()
			env.it("b", nothing)
		end)
		env.describe("c", function()
			env.it("d", nothing)
		end)
	end)), { "a > b: passed", "c > d: skipped" })
end

tests["the hooks of a block where nothing runs do not run"] = function()
	local _, log = run(function(jest, _, log)
		jest.describe.skip("a", function()
			jest.beforeAll(function() log("no") end)
			jest.afterAll(function() log("no") end)
			jest.it("b", nothing)
		end)
		jest.describe("c", function()
			jest.beforeAll(function() log("yes") end)
			jest.it("d", nothing)
		end)
	end)
	same(log, "yes")
end

tests["only the tests with the name that was asked for run"] = function()
	local lines, log = run(function(jest, _, log)
		jest.describe("a", function()
			jest.beforeAll(function() log("a") end)
			jest.it("one", nothing)
		end)
		jest.describe("b", function()
			jest.it("two", nothing)
		end)
	end, {
		wanted = function(path)
			return table.concat(path, " ") == "b two"
		end,
	})
	same(lines, { "a > one: skipped", "b > two: passed" })
	same(log, "")
end

-- each

tests["each gives a row as arguments, or one value"] = function()
	local lines, log = run(function(jest, _, log)
		jest.it.each({ { 1, 2, 3 }, { 2, 2, 4 } })("%d + %d = %d, the %#", function(a, b, sum)
			log(a + b == sum)
		end)
		jest.it.each({ "x", "y" })("of %s and %p", function(text) log(text) end)
		jest.it.each({ { name = "n", at = { 5 }, deep = { er = 6 } } })("$name $deep.er $what 100%%", function(row) log(row.name) end)
		-- Not every row is a list, so each is one value.
		jest.it.each({ { 1 }, 2 } :: any)("mixed", function(value) log(type(value)) end)
		jest.describe.each({ { "in" } })("block %s", function(text)
			jest.it("a", function() log(text) end)
		end)
	end)
	same(lines, {
		"1 + 2 = 3, the 1: passed", "2 + 2 = 4, the 2: passed", "of x and %p: passed", "of y and %p: passed",
		"n 6 $what 100%: passed", "mixed: passed", "mixed: passed", "block in > a: passed",
	})
	same(log, "true true x y n table number in")
end

tests["each takes a table that is written out"] = function()
	local lines, log = run(function(jest, _, log)
		jest.test.each({ "\n a | sum\n", " | ", "\n", " | ", "\n" }, 1, 2, 3, nil)("$a gives $sum", function(row)
			log(row.sum)
		end)
	end)
	same(lines, { "1 gives 2: passed", "3 gives $sum: passed" })
	same(log, "2 nil")
end

tests["failing passes when the test fails, also with only"] = function()
	local lines, _, results = run(function(jest)
		jest.it.failing("a", function() error("x") end)
		jest.it.failing("b", nothing)
		jest.it.failing("c", function() jest.expect.assertions(1) end)
	end)
	same(lines, { "a: passed", "b: failed", "c: passed" })
	has(results[2].failures, 1, "supposed to fail")
	same((run(function(jest)
		jest.it.only.failing("a", function() error("x") end)
		jest.it("b", nothing)
	end)), { "a: passed", "b: skipped" })
end

-- Tests that take time.

local function promise(env: any, seconds: number, method: string, value: any): any
	return {
		andThen = function(_, done, failed)
			env.task.delay(seconds, function()
				(if method == "resolve" then done else failed)(value)
			end)
		end,
	}
end

tests["a test may wait, and give a promise"] = function()
	local lines, _, results = run(function(jest, env)
		jest.it("waits", function() env.task.wait(4) end)
		jest.it("resolves", function() return promise(env, 1, "resolve", nil) end)
		jest.it("rejects", function() return promise(env, 1, "reject", "bad luck") end)
		jest.it("fails after it waited", function()
			env.task.wait(1)
			error("late", 0)
		end)
	end)
	same(lines, { "waits: passed", "resolves: passed", "rejects: failed", "fails after it waited: failed" })
	has(results[3].failures, 1, "bad luck")
	has(results[4].failures, 1, "late")
end

tests["Jest: the context, and done"] = function()
	local lines, log, results = run(function(jest, env, log)
		jest.beforeEach(function(context) context.a = 1 end)
		jest.it("context", function(context)
			log(context.a)
			context.a = 2
		end)
		jest.it("a new one", function(context) log(context.a) end)
		jest.it("done", function(_, done) env.task.delay(1, done) end)
		jest.it("done with a reason", function(_, done) done("why") end)
		jest.it("done and an answer", function(_, done)
			done()
			return 5
		end)
		jest.it("done twice", function(_, done)
			done()
			done()
		end)
		jest.it("never done", function(_, _done) end)
	end)
	same(log, "1 1")
	same(lines, {
		"context: passed", "a new one: passed", "done: passed", "done with a reason: failed", "done and an answer: failed",
		"done twice: failed", "never done: failed",
	})
	has(results[4].failures, 1, 'Failed: "why"')
	has(results[5].failures, 1, "cannot both take a 'done' callback and return something")
	has(results[6].failures, 1, "called multiple times")
	has(results[7].failures, 1, "never ends")
end

tests["Jest: a test must not give a value, a hook may"] = function()
	local lines, _, results = run(function(jest)
		jest.beforeEach(function() return 1 end)
		jest.it("a", function() return 5 end)
		jest.it("b", nothing)
	end)
	same(lines, { "a: failed", "b: passed" })
	has(results[1].failures, 1, "can only return Promise or undefined.\nReturned value: 5")
end

tests["TestEZ: what a test gives does not count, unless it is a promise"] = function()
	local lines = run(function(_, env)
		env.it("a", function() return env.expect(1) end)
		env.it("b", function() return promise(env, 1, "reject", "no") end)
	end)
	same(lines, { "a: passed", "b: failed" })
end

tests["a test that takes too long fails, and the next one runs"] = function()
	local lines, _, results = run(function(jest, env)
		jest.it("a", function() env.task.wait(6) end)
		jest.it("b", function() env.task.wait(6) end, 7000)
		jest.it("c", function() env.task.wait(0.2) end, 100)
		jest.beforeAll(nothing, 100)
	end)
	same(lines, { "a: failed", "b: passed", "c: failed" })
	has(results[1].failures, 1, "Exceeded timeout of 5000 ms for the test")
	has(results[3].failures, 1, "Exceeded timeout of 100 ms for the test")
end

tests["TestEZ: a test may take minutes"] = function()
	same((run(function(_, env)
		env.it("a", function() env.task.wait(120) end)
	end)), "a: passed")
end

tests["a test that nothing can wake is stuck, and says for what it waits"] = function()
	local lines, _, results = run(function(jest, env)
		jest.it("a", function() env.Instance.new("Folder").Changed:Wait() end)
		jest.it("b", function() env.coroutine.yield() end)
		jest.it("c", nothing)
	end)
	same(lines, { "a: failed", "b: failed", "c: passed" })
	has(results[1].failures, 1, "Changed:Wait()")
	has(results[2].failures, 1, "the test never ends")
end

-- What goes wrong.

tests["an error keeps its text, its fields and where it was"] = function()
	local _, _, results = run(function(jest, env)
		jest.it("text", function() error("some text") end)
		jest.it("object", function()
			error(setmetatable({}, { __tostring = function() return "an object" end }))
		end)
		jest.it("table", function() error({ a = 1 }) end)
		jest.it("matcher", function() jest.expect(1).toBe(2) end)
		jest.it("in a coroutine", function()
			env.coroutine.wrap(function() jest.expect(1).toBe(2) end)()
		end)
	end)
	has(results[1].failures, 1, "some text")
	has(results[2].failures, 1, "an object")
	has(results[3].failures, 1, "thrown: \{…}")
	for _, at in { 4, 5 } do
		help.same(results[at].failures[1].expected, "2")
		help.same(results[at].failures[1].received, "1")
	end
	assert(string.find(results[1].failures[1].trace, "core_tests", 1, true), "the trace has no place in the test")
end

tests["Jest: an error in a describe leaves no test to run"] = function()
	local lines, _, _, core = run(function(jest)
		jest.it("a", nothing)
		jest.describe("b", function() error("in b") end)
	end)
	same(lines, "")
	help.same(core.can_run(), false)
	has(core.failures, 1, "in b")
end

tests["TestEZ: an error in a describe leaves the tests before it"] = function()
	local lines, _, _, core = run(function(_, env)
		env.describe("b", function()
			env.it("a", nothing)
			error("in b")
		end)
		env.it("c", nothing)
	end)
	same(lines, { "b > a: passed", "c: passed" })
	has(core.failures, 1, "in b")
end

tests["mistakes in a describe"] = function()
	for text, declare in
		{
			["must not return a value"] = function(jest) jest.describe("a", function() return 1 end) end,
			["Tests must be defined synchronously"] = function(jest, env)
				jest.describe("a", function() return promise(env, 1, "resolve") end)
			end,
			["beforeAll() may not be used in a describe block containing no tests"] = function(jest)
				jest.describe("a", function() jest.beforeAll(nothing) end)
			end,
			["Duplicate it block found: a"] = function(_, env)
				env.it("a", nothing)
				env.it("a", nothing)
			end,
			['Cannot call "expect.extend" from within a "describe" node'] = function(_, env)
				env.describe("a", function() env.expect.extend({ b = nothing }) end)
				env.it("c", nothing)
			end,
			["a test needs a function"] = function(jest) jest.it("a") end,
			['there is no "sometimes" here'] = function(jest) jest.it.sometimes("a", nothing) end,
		} :: { [string]: any }
	do
		local _, _, _, core = run(declare)
		has(core.failures, 1, text)
	end
end

tests["an error in a hook fails the tests it is for"] = function()
	local lines, log, results, core = run(function(jest, _, log)
		jest.describe("all", function()
			jest.beforeAll(function() error("no all") end)
			jest.it("a", function() log("a") end)
			jest.it("b", function() log("b") end)
		end)
		jest.describe("each", function()
			jest.beforeEach(function() error("no each") end)
			jest.beforeEach(function() log("second") end)
			jest.afterEach(function() log("clean") end)
			jest.it("c", function() log("c") end)
		end)
		jest.describe("after", function()
			jest.afterEach(function() error("no after") end)
			jest.it("d", function() error("d itself") end)
		end)
		jest.describe("last", function()
			jest.afterAll(function() error("no last") end)
			jest.it("e", nothing)
		end)
	end)
	same(lines, { "all > a: failed", "all > b: failed", "each > c: failed", "after > d: failed", "last > e: passed" })
	same(log, "clean")
	has(results[1].failures, 1, "no all")
	has(results[3].failures, 1, "no each")
	has(results[4].failures, 1, "d itself")
	has(results[4].failures, 2, "no after")
	has(core.failures, 1, "no last")
end

tests["an error in a thread that nobody waits for is of the test that runs"] = function()
	local lines, _, results, core = run(function(jest, env)
		jest.it("a", function()
			env.task.spawn(function() error("spawned") end)
		end)
		jest.it("b", function()
			env.task.spawn(function() jest.expect(1).toBe(2) end)
		end)
		jest.it("c", function()
			env.task.spawn(env.coroutine.create(function() error({ a = 1 }) end))
		end)
		jest.it("d", nothing)
		jest.afterAll(function()
			env.task.spawn(function() error("outside") end)
		end)
	end)
	same(lines, { "a: failed", "b: failed", "c: failed", "d: passed" })
	has(results[1].failures, 1, "spawned")
	help.same(results[2].failures[1].expected, "2")
	has(results[3].failures, 1, "thrown: \{…}")
	has(core.failures, 1, "outside")
end

tests["what an earlier test has started says so when it throws"] = function()
	local FROM = 'It was thrown by code that an earlier test started: "all > a".'
	local lines, _, results = run(function(jest, env)
		local bus = env.Instance.new("BindableEvent")
		local task = env.task
		-- Of the file, which no test has started.
		task.spawn(function()
			task.wait(1)
			task.wait(4.5)
			error("of the file")
		end)
		jest.describe("all", function()
			jest.it("a", function()
				bus.Event:Connect(function(what) error(what) end)
				task.delay(1, error, "delayed")
				task.spawn(env.coroutine.wrap(function()
					task.wait(3)
					task.spawn(function()
						task.defer(error, "deep")
					end)
				end))
			end)
			jest.it("b", function() task.wait(2) end)
			jest.it("c", function() task.wait(2) end)
			jest.it("d", function() bus:Fire("fired") end)
			jest.it("e", function() task.wait(3) end)
			jest.it("f", function()
				task.delay(1, error, "its own")
				task.wait(2)
			end)
		end)
	end)
	same(lines, {
		"all > a: passed",
		"all > b: failed",
		"all > c: failed",
		"all > d: failed",
		"all > e: failed",
		"all > f: failed",
	})
	for at, what in { [2] = "delayed", [3] = "deep", [4] = "fired" } do
		help.same(#results[at].failures, 1)
		has(results[at].failures, 1, what)
		has(results[at].failures, 1, FROM)
	end
	for at, what in { [5] = "of the file", [6] = "its own" } do
		has(results[at].failures, 1, what)
		help.same(string.find(results[at].failures[1].message, "earlier test"), nil)
	end
end

tests["a test cannot declare another"] = function()
	local lines, _, results = run(function(jest)
		jest.it("a", function() jest.it("b", nothing) end)
		jest.it("c", function() jest.describe("d", nothing) end)
	end)
	same(lines, { "a: failed", "c: failed" })
	has(results[1].failures, 1, 'Tests cannot be nested. Test "b" cannot run because it is nested within "a"')
	has(results[2].failures, 1, "Cannot nest a describe inside a test")
end

tests["a promised count of assertions is asked for at the end"] = function()
	local lines = run(function(jest)
		jest.it("a", function() jest.expect.assertions(1) end)
		jest.it("b", nothing)
	end)
	same(lines, { "a: failed", "b: passed" })
end

-- TestEZ's own.

tests["TestEZ: the context goes inwards, and a name is given once"] = function()
	local lines, log, results = run(function(_, env, log)
		env.beforeAll(function(context) context.a = 1 end)
		env.describe("in", function()
			env.beforeAll(function(context) context.b = context.a + 1 end)
			env.beforeEach(function(context) context.c = 3 end)
			env.it("x", function(context) log(context.a + context.b + context.c) end)
			env.it("y", function(context) context.a = 2 end)
		end)
		env.it("z", function(context) log(context.b) end)
	end)
	same(lines, { "in > x: passed", "in > y: failed", "z: passed" })
	same(log, "6 nil")
	has(results[2].failures, 1, "Cannot reassign a in context")
end

tests["TestEZ: expect.extend counts for its block"] = function()
	local lines = run(function(_, env)
		env.describe("a", function()
			env.beforeAll(function()
				env.expect.extend({
					even = function(value)
						return { pass = value % 2 == 0, message = "not even" }
					end,
				})
			end)
			env.it("b", function() env.expect(2).to.be.even() end)
			env.it("c", function() env.expect(3).to.be.even() end)
		end)
		env.it("d", function() env.expect(2).to.be.even() end)
	end)
	same(lines, { "a > b: passed", "a > c: failed", "d: failed" })
end

tests["TestEZ: fail() does not end the test"] = function()
	local lines, log, results = run(function(_, env, log)
		env.it("a", function()
			env.fail("soft")
			log("still here")
		end)
		env.it("b", nothing)
	end)
	same(lines, { "a: failed", "b: passed" })
	same(log, "still here")
	has(results[1].failures, 1, "soft")
end

return tests
