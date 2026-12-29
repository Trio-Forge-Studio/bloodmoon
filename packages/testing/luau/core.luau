--!strict
-- `describe`, `it` and the hooks, and running what they were given. Made anew for each spec file, so
-- that no file sees what another left. Jest on Roblox and TestEZ differ in which tests run, in the order of the
-- clean-up and in what a test is given: a file is of the one whose functions it calls first.
--
-- `make(host)` needs of the host, besides what README.md says:
--   now(): number                  seconds, to say how long a test took
--   seconds: number?               how long a test may take, when it does not say so itself
--   wait_for(done, seconds): "done" | "late" | "stuck"
--                                  lets the program's own threads run until `done()`; "stuck" when nothing
--                                  is left that could still happen
--   waiting(): { string }          what the program's threads wait for, to say why a test is stuck
--   expect: { begin: (name) -> (), finish: () -> { Failure } }   what `expect` keeps for one test
--   chain: { enter: () -> (), leave: () -> () }   what TestEZ's `expect` keeps for a block or a test
--   leave(test)?                   called after each test and its hooks, while it still counts as the one that runs
--   show(value): string            writes a value in the title of a test
--   env                            the globals of the program
local new_failure = require("./failure").new

export type Failure = { kind: "failure", message: string, expected: string?, received: string?, trace: string }
export type Result = {
	path: { string },
	status: "passed" | "failed" | "skipped" | "todo",
	seconds: number,
	failures: { Failure },
	-- Where it was declared, as a traceback.
	trace: string,
}

type Style = "jest" | "testez"
type Mode = "run" | "only" | "skip" | "todo"
type Hook = { run: any, seconds: number?, trace: string }
type Block = {
	is_block: true,
	name: string,
	mode: Mode,
	parent: Block?,
	children: { any },
	hooks: { [string]: { Hook } },
	-- What TestEZ's block threw. The tests it had declared until then still run.
	wrong: Failure?,
}
type Test = {
	is_block: false,
	name: string,
	mode: Mode,
	-- `it.failing`: passes when it fails.
	is_failing: boolean,
	parent: Block,
	run: any,
	args: any,
	seconds: number?,
	trace: string,
}
type How = { mode: Mode, is_failing: boolean }

-- Jest's own. TestEZ has no limit, but a test that listens to every frame would go on for ever here.
local USUAL_SECONDS: { [Style]: number } = { jest = 5, testez = 300 }

local function new_block(name: string, mode: Mode, parent: Block?): Block
	return {
		is_block = true,
		name = name,
		mode = mode,
		parent = parent,
		children = {},
		hooks = { beforeAll = {}, beforeEach = {}, afterEach = {}, afterAll = {} },
		wrong = nil,
	}
end

local function fail(message: string, trace: string): Failure
	return new_failure(message, nil, nil, trace) :: any
end

-- `await` of roblox-ts takes the same ones. A value may refuse to be asked for a field it does not have.
local function is_promise(v: any): boolean
	if type(v) ~= "table" then
		return false
	end
	local ok, method = pcall(function()
		return v.andThen
	end)
	return ok and type(method) == "function"
end

-- The entries that a hook adds to TestEZ's context: a name is given once, and counts for all that is inside.
local function new_context(outer: { [any]: any }): (any, { [any]: any })
	local values = table.clone(outer)
	local context = setmetatable({}, {
		__index = values,
		__newindex = function(_, key: any, value: any)
			if values[key] ~= nil then
				error(`Cannot reassign {tostring(key)} in context`, 2)
			end
			values[key] = value
		end,
	})
	return context, values
end

-- One row of `each` in its title: `%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%%` and `$name`.
local function titled(title: string, row: any, index: number, show: (any) -> string): string
	local at = 0
	local only = row[1]
	local by_name = row.n == 1 and type(only) == "table"
	local text = string.gsub(title, "%%([sdifjop#%%])", function(kind)
		if kind == "%" then
			return "%"
		elseif kind == "#" then
			-- From 1, as on Roblox.
			return tostring(index)
		elseif at >= row.n then
			return "%" .. kind
		end
		at += 1
		local v = row[at]
		if kind == "s" and type(v) == "string" then
			return v
		elseif (kind == "d" or kind == "i") and type(v) == "number" then
			return if kind == "i" then tostring(if v < 0 then math.ceil(v) else math.floor(v)) else tostring(v)
		end
		return show(v)
	end)
	if by_name then
		text = string.gsub(text, "%$([%a_][%w_.]*)", function(path)
			local v = only
			for name in string.gmatch(path, "[^.]+") do
				if type(v) ~= "table" then
					return "$" .. path
				end
				v = v[name]
			end
			if v == nil then
				return "$" .. path
			end
			return if type(v) == "string" then v else show(v)
		end)
	end
	return text
end

-- The rows of `each(table)` and of each`table`.
local function rows_of(...: any): { any }
	local first = ...
	local rows = {}
	if select("#", ...) > 1 or (type(first) == "table" and #first == 1 and type(first[1]) == "string" and string.find(first[1], "\n")) then
		local names = {}
		for name in string.gmatch(first[1], "[%a_][%w_]*") do
			table.insert(names, name)
		end
		assert(#names > 0, "each: the first line of the table has to name its columns")
		for i = 0, (select("#", ...) - 1) // #names - 1 do
			local row = {}
			for j, name in names do
				row[name] = (select(1 + i * #names + j, ...))
			end
			table.insert(rows, table.pack(row))
		end
		return rows
	end
	assert(type(first) == "table", "each: expected a list of cases")
	-- When every row is a list, each gives its values as arguments; anything else is the one argument.
	local is_table = true
	for _, row in ipairs(first) do
		is_table = is_table and type(row) == "table" and (#row > 0 or next(row) == nil) and getmetatable(row) == nil
	end
	for _, row in ipairs(first) do
		table.insert(rows, if is_table then table.pack(table.unpack(row)) else table.pack(row))
	end
	return rows
end

return function(host: any)
	local top = new_block("", "run", nil)
	local current: Block = top
	local style: Style? = nil
	local tests = 0
	local is_running = false
	-- The test that runs, and what threads that nobody waits for have thrown during it.
	local running: Test? = nil
	local stray: { Failure } = {}
	local root_failures: { Failure } = {}
	-- Set while a file around this one declares: only its hooks count here.
	local is_around = false
	-- Whether something went wrong while a file of Jest declared its tests: then Jest runs none of them.
	local is_broken = false

	-- What was thrown, as a failure. Runs where it was thrown, so that the traceback tells where.
	local function failure_of(thrown: any): Failure
		if type(thrown) == "table" and rawget(thrown, "kind") == "failure" and rawget(thrown, "message") then
			thrown.trace = thrown.trace or debug.traceback()
			return thrown
		end
		-- An error of Promise.luau writes itself out, and so does an object of a class. A plain table says nothing.
		local ok, text = pcall(tostring, thrown)
		if not ok or string.find(text, "^table: 0x") then
			local shown, line = pcall(host.show, thrown)
			text = `thrown: {if shown then line else "a value that cannot be written out"}`
		end
		return fail(text, debug.traceback())
	end

	local function path_of(node: any): { string }
		local out = {}
		local at = node
		while at and at.parent do
			table.insert(out, 1, at.name)
			at = at.parent
		end
		return out
	end

	-- An error of a thread that nobody waits for belongs to the test that runs, or to the file. When an earlier test has
	-- started that thread, the failure says so, as the code of the one that runs has nothing to do with it.
	local function thrown_aside(thrown: any, trace: string)
		local wrong = table.clone(failure_of(thrown))
		wrong.trace = trace
		local from = host.owner and host.owner()
		if from and from ~= running then
			wrong.message ..= `\n\nIt was thrown by code that an earlier test started: "{table.concat(path_of(from), " > ")}".`
		end
		table.insert(if running then stray else root_failures, wrong)
	end

	local function declare(of: Style, what: string, name: string?)
		style = style or of
		if not is_running then
			return
		elseif running then
			local inside = `it is nested within "{running.name}"`
			if what == "it" then
				error(`Tests cannot be nested. Test "{name}" cannot run because {inside}.`, 0)
			elseif what == "describe" then
				error(`Cannot nest a describe inside a test. Describe block "{name}" cannot run because {inside}.`, 0)
			end
			error(`{what} cannot be called inside a test: {inside}.`, 0)
		end
		error(`{what} cannot be called after tests have started running. Tests and hooks must be defined synchronously.`, 0)
	end

	-- What a `describe` of Jest gives its tests, once all of them are declared.
	local function close_block(block: Block)
		local has_only, has_tests = false, false
		local function look(at: Block)
			for _, child in at.children do
				if child.is_block then
					look(child)
				else
					has_tests = true
				end
			end
		end
		look(block)
		for _, child in block.children do
			has_only = has_only or (not child.is_block and child.mode == "only")
		end
		if not (block.mode == "only" and has_only) then
			for _, child in block.children do
				if not child.is_block and child.mode == "run" then
					child.mode = block.mode
				end
			end
		end
		if not has_tests then
			for kind, hooks in block.hooks do
				for _, h in hooks do
					is_broken = true
					table.insert(root_failures, fail(`Invalid: {kind}() may not be used in a describe block containing no tests.`, h.trace))
				end
			end
		end
	end

	local function add_block(of: Style, mode: Mode, title: any, body: any)
		local name = tostring(title)
		declare(of, "describe", name)
		if is_around then
			return
		end
		if type(body) ~= "function" then
			error("describe needs a function as its second argument", 0)
		end
		-- In Jest a block is as the one around it, unless it says otherwise itself.
		local block = new_block(name, if of == "jest" and mode == "run" then current.mode else mode, current)
		table.insert(current.children, block)
		local outer = current
		current = block
		local ok, answer = xpcall(body, failure_of)
		current = outer
		if of == "testez" then
			block.wrong = if ok then nil else answer
			return
		elseif ok and answer ~= nil then
			ok = false
			answer = fail(
				if is_promise(answer)
					then 'Returning a Promise from "describe" is not supported. Tests must be defined synchronously.'
					else 'A "describe" callback must not return a value.',
				debug.traceback()
			)
		end
		close_block(block)
		if not ok then
			is_broken = true
			table.insert(root_failures, answer)
		end
	end

	local function add_test(of: Style, how: How, title: any, body: any, args: any, milliseconds: number?, trace: string?)
		local name = tostring(title)
		declare(of, "it", name)
		if is_around then
			return
		end
		if how.mode ~= "todo" and type(body) ~= "function" then
			error("a test needs a function as its second argument; use it.todo for one still to write", 0)
		elseif of == "testez" then
			for _, child in current.children do
				if not child.is_block and child.name == name then
					error(`Duplicate it block found: {name}`, 0)
				end
			end
		end
		tests += 1
		table.insert(current.children, {
			is_block = false,
			name = name,
			mode = how.mode,
			is_failing = how.is_failing,
			parent = current,
			run = body,
			args = args,
			seconds = if milliseconds then milliseconds / 1000 else nil,
			trace = trace or debug.traceback(),
		} :: Test)
	end

	-- A function that can be called, and has `only`, `skip`, `each` and so on. roblox-ts passes the
	-- table itself to those which a declaration writes as methods.
	local function callable(how: How, add: (How, any, any, any, number?) -> (), more: { [string]: Mode }): any
		local self: any = {}
		local function without_self(...: any): ...any
			if rawequal((...), self) then
				return select(2, ...)
			end
			return ...
		end
		function self.each(...: any)
			local rows = rows_of(without_self(...))
			return function(title: any, body: any, milliseconds: number?)
				for i, row in rows do
					add(how, titled(tostring(title), row, i, host.show), body, row, milliseconds)
				end
			end
		end
		return setmetatable(self, {
			__call = function(_, name: any, body: any, milliseconds: number?)
				add(how, name, body, nil, milliseconds)
			end,
			__index = function(_, key: string)
				local other: How
				if key == "failing" and more.todo then
					other = { mode = how.mode, is_failing = true }
				elseif more[key] then
					other = { mode = more[key], is_failing = how.is_failing }
				else
					error(`there is no "{key}" here`, 2)
				end
				local made = callable(other, add, more)
				rawset(self, key, made)
				return made
			end,
		})
	end

	local function described(how: How, name: any, body: any, args: any)
		if args and type(body) == "function" then
			local run = body
			body = function()
				return run(table.unpack(args, 1, args.n))
			end
		end
		add_block("jest", how.mode, name, body)
	end
	local function tested(how: How, name: any, body: any, args: any, milliseconds: number?)
		add_test("jest", how, name, body, args, milliseconds)
	end

	local test_modes: { [string]: Mode } = { only = "only", skip = "skip", todo = "todo", concurrent = "run" }
	local block_modes: { [string]: Mode } = { only = "only", skip = "skip" }
	local function block_as(mode: Mode)
		return callable({ mode = mode, is_failing = false }, described, block_modes)
	end
	local function test_as(mode: Mode)
		return callable({ mode = mode, is_failing = false }, tested, test_modes)
	end

	local function hook(of: Style, kind: string)
		return function(body: any, milliseconds: number?)
			declare(of, kind)
			if type(body) ~= "function" then
				error(`{kind} needs a function`, 0)
			end
			table.insert(current.hooks[kind], {
				run = body,
				seconds = if milliseconds then milliseconds / 1000 else nil,
				trace = debug.traceback(),
			})
		end
	end

	-- What `@rbxts/jest-globals` exports, besides `expect` and `jest`.
	local jest: any = {
		describe = block_as("run"),
		fdescribe = block_as("only"),
		xdescribe = block_as("skip"),
		it = test_as("run"),
		fit = test_as("only"),
		xit = test_as("skip"),
		beforeAll = hook("jest", "beforeAll"),
		beforeEach = hook("jest", "beforeEach"),
		afterEach = hook("jest", "afterEach"),
		afterAll = hook("jest", "afterAll"),
	}
	jest.test, jest.xtest = jest.it, jest.xit

	-- The globals of TestEZ, besides `expect`.
	local function described_as(mode: Mode)
		return function(name: any, body: any)
			add_block("testez", mode, name, body)
		end
	end
	local function tested_as(mode: Mode)
		return function(name: any, body: any)
			add_test("testez", { mode = mode, is_failing = false }, name, body, nil)
		end
	end
	local function marked_as(what: string, mode: Mode)
		return function()
			declare("testez", what)
			current.mode = mode
		end
	end
	local soft: Failure? = nil -- of `fail()`, which does not end the test
	local testez = {
		describe = described_as("run"),
		describeFOCUS = described_as("only"),
		describeSKIP = described_as("skip"),
		it = tested_as("run"),
		itFOCUS = tested_as("only"),
		itSKIP = tested_as("skip"),
		itFIXME = function(name: any, body: any)
			tested_as("skip")(name, body)
			host.env.warn("FIXME: broken test", name)
		end,
		FOCUS = marked_as("FOCUS", "only"),
		SKIP = marked_as("SKIP", "skip"),
		FIXME = function(message: string?)
			marked_as("FIXME", "skip")()
			host.env.warn("FIXME: broken test", current.name, message or "")
		end,
		fail = function(message: any)
			soft = fail(if message == nil then "fail() was called." else tostring(message), debug.traceback())
		end,
		beforeAll = hook("testez", "beforeAll"),
		beforeEach = hook("testez", "beforeEach"),
		afterEach = hook("testez", "afterEach"),
		afterAll = hook("testez", "afterAll"),
	}
	local testez_env: any = testez
	testez_env.fdescribe, testez_env.xdescribe = testez.describeFOCUS, testez.describeSKIP
	testez_env.fit, testez_env.xit = testez.itFOCUS, testez.itSKIP

	-- Runs one function of the user to its end, promises included, and answers what went wrong.
	-- `what` names it in a message, `is_hook` is whether it may return a value.
	local function finish(
		run: any,
		args: any,
		context: any,
		seconds: number,
		trace: string,
		what: string,
		is_hook: boolean
	): Failure?
		local is_done = false
		local wrong: Failure? = nil
		local function settle(why: Failure?)
			wrong = wrong or why
			is_done = true
		end
		soft = nil

		-- Jest gives the context, then `done` to a function that takes it. To a test of `each` it gives the values,
		-- then the context if there is one more parameter, and never `done`.
		local given: any = args and table.clone(args) or { n = 1, context }
		local takes = debug.info(run, "a") :: number
		local has_done = style == "jest" and not args and takes > 1
		if args and takes > args.n then
			given.n = args.n + 1
			given[given.n] = context
		elseif has_done then
			local is_called = false
			given.n = 2
			given[2] = function(why: any)
				if is_called then
					local again = fail("Expected done to be called once, but it was called multiple times.", debug.traceback())
					settle(again)
					error(again, 0)
				end
				is_called = true
				if why == nil or why == false or why == "" or why == 0 then
					settle(nil)
				elseif type(why) == "table" then
					settle(failure_of(why))
				else
					settle(fail(`Failed: {host.show(why)}`, debug.traceback()))
				end
			end
		end

		host.task.spawn(function()
			local ok, answer = xpcall(run, failure_of, table.unpack(given, 1, given.n))
			if not ok then
				settle(answer)
			elseif has_done then
				if answer ~= nil then
					settle(fail(
						"Test functions cannot both take a 'done' callback and return something. "
							.. `Either use a 'done' callback, or return a promise.\nReturned value: {host.show(answer)}`,
						trace
					))
				end
			elseif is_promise(answer) then
				answer:andThen(function()
					settle(nil)
				end, function(why: any)
					settle(failure_of(why))
				end)
			elseif answer ~= nil and style == "jest" and not is_hook then
				settle(fail(`test functions can only return Promise or undefined.\nReturned value: {host.show(answer)}`, trace))
			else
				settle(nil)
			end
		end)
		local how = if is_done
			then "done"
			else host.wait_for(function()
				return is_done
			end, seconds)
		if how == "stuck" then
			local waits = host.waiting()
			local for_what = if #waits > 0 then `It waits for {table.concat(waits, ", ")}, and nothing` else "Nothing"
			return fail(`{what} never ends. {for_what} that is left can still go on.`, trace)
		elseif how == "late" then
			return fail(`Exceeded timeout of {seconds * 1000} ms for {what}`, trace)
		end
		return wrong or soft
	end

	local function run_hook(h: Hook, kind: string, context: any): Failure?
		return finish(h.run, nil, context, h.seconds or USUAL_SECONDS[style or "jest"], h.trace, `The {kind} hook`, true)
	end

	-- Which tests are not skipped, before any runs: one `only` anywhere in the file skips the others.
	local function choose(wanted: (({ string }) -> boolean)?): ({ [any]: boolean }, { [any]: boolean })
		local has_only = false
		local function look(block: Block)
			if style == "testez" and block.mode == "only" then
				has_only = true
			end
			for _, child in block.children do
				if child.is_block then
					look(child)
				elseif child.mode == "only" and (style == "testez" or block.mode ~= "skip") then
					has_only = true
				end
			end
		end
		look(top)

		local function is_chosen(test: Test): boolean
			if style == "testez" then
				-- The innermost FOCUS or SKIP counts when there is a FOCUS anywhere; else any SKIP does.
				local at: any = test
				while at do
					if at.mode == "skip" then
						return false
					elseif at.mode == "only" then
						return true
					end
					at = at.parent
				end
				return not has_only
			end
			return test.parent.mode ~= "skip" and test.mode ~= "skip" and (not has_only or test.mode == "only")
		end

		-- By test whether it was chosen, and by block whether anything in it runs: if not, its hooks do not either.
		local chosen: { [any]: boolean }, is_used: { [any]: boolean } = {}, {}
		local function mark(block: Block): boolean
			local any = false
			for _, child in block.children do
				if child.is_block then
					any = mark(child) or any
				else
					chosen[child] = is_chosen(child) and (wanted == nil or wanted(path_of(child)))
					any = any or (chosen[child] and child.mode ~= "todo")
				end
			end
			is_used[block] = any
			return any
		end
		mark(top)
		return chosen, is_used
	end

	-- What went wrong in one test, hooks included.
	local function run_test(test: Test, path: { string }, context: any): { Failure }
		local failures: { Failure } = {}
		local line: { Block } = {}
		local at: Block? = test.parent
		while at do
			table.insert(line, 1, at)
			at = at.parent
		end
		host.expect.begin(table.concat(path, " "))
		for _, block in line do
			for _, h in block.hooks.beforeEach do
				if #failures == 0 then
					table.insert(failures, run_hook(h, "beforeEach", context) :: any)
				end
			end
		end
		local is_ready = #failures == 0
		if is_ready then
			local seconds = test.seconds or host.seconds or USUAL_SECONDS[style or "jest"]
			local wrong = finish(test.run, test.args, context, seconds, test.trace, "the test", false)
			if wrong then
				table.insert(failures, wrong)
			else
				failures = host.expect.finish()
			end
			if test.is_failing then
				failures = if #failures > 0
					then {}
					else { fail("Failing test passed even though it was supposed to fail. Remove `.failing` to remove error.", test.trace) }
			end
		end
		-- These run even after a failure, to clean up. TestEZ goes from the last to the first and stops at one that
		-- fails, and does not clean up when a beforeEach failed.
		for i = #line, 1, -1 do
			local hooks = line[i].hooks.afterEach
			for j = 1, #hooks do
				if style == "jest" then
					table.insert(failures, run_hook(hooks[j], "afterEach", context) :: any)
				elseif is_ready then
					local wrong = run_hook(hooks[#hooks + 1 - j], "afterEach", context)
					if wrong then
						table.insert(failures, wrong)
						return failures
					end
				end
			end
		end
		return failures
	end

	-- `wanted(path)` says whether a test was asked for by name.
	local function run(report: (Result) -> (), wanted: (({ string }) -> boolean)?)
		is_running = true
		local chosen, is_used = choose(wanted)

		local function visit(test: Test, broken: { Failure }, outer: { [any]: any })
			local result: Result = { path = path_of(test), status = "skipped", seconds = 0, failures = {}, trace = test.trace }
			if chosen[test] and test.mode == "todo" then
				result.status = "todo"
			elseif chosen[test] then
				local began = host.now()
				if #broken > 0 then
					result.failures = table.clone(broken)
				else
					stray = {}
					running = test
					host.chain.enter()
					result.failures = run_test(test, result.path, if style == "testez" then new_context(outer) else {})
					if host.leave then
						host.leave(test)
					end
					host.chain.leave()
					running = nil
					for _, wrong in stray do
						table.insert(result.failures, wrong)
					end
				end
				result.status = if #result.failures > 0 then "failed" else "passed"
				result.seconds = host.now() - began
			end
			report(result)
		end

		local function run_block(block: Block, broken: { Failure }, outer: { [any]: any })
			local does_run = is_used[block] and #broken == 0
			local wrong = broken
			local context: any, values = nil, outer
			host.chain.enter()
			if style == "testez" then
				context, values = new_context(outer)
			end
			if does_run then
				wrong = {}
				for _, h in block.hooks.beforeAll do
					table.insert(wrong, run_hook(h, "beforeAll", context) :: any)
				end
			end
			for _, child in block.children do
				if child.is_block then
					run_block(child, wrong, values)
				else
					visit(child, wrong, values)
				end
			end
			if does_run then
				for _, h in block.hooks.afterAll do
					table.insert(root_failures, run_hook(h, "afterAll", context) :: any)
				end
			end
			host.chain.leave()
			if block.wrong then
				table.insert(root_failures, block.wrong)
			end
		end
		run_block(top, {}, {})
		is_running = false
	end

	return {
		jest = jest,
		testez = testez,
		run = run,
		failure_of = failure_of,
		thrown_aside = thrown_aside,
		-- A test of Jest's kind that some other library has declared, at the place `trace`.
		add_test = function(how: How, name: string, body: () -> any, milliseconds: number?, trace: string)
			add_test("jest", how, name, body, nil, milliseconds, trace)
		end,
		-- The test that runs, for the world to keep with each thread that it starts.
		running = function(): Test?
			return running
		end,
		-- Runs what an `init.spec` of TestEZ gives, whose hooks are for all specs in its folder. Its tests are its own.
		around = function(declares: () -> ())
			is_around = true
			declares()
			is_around = false
		end,
		-- How many tests there are, and whether they may run.
		count = function(): number
			return tests
		end,
		can_run = function(): boolean
			return not is_broken
		end,
		-- What went wrong outside any test. The file fails with them.
		failures = root_failures,
	}
end
