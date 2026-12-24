--!strict
-- `describe`, `it` and the hooks, and running what they were given. Made anew for each spec file, so
-- that no file sees what another left.
--
-- `make(host)` needs of the host, besides what README.md says:
--   now(): number                  seconds, to say how long a test took
--   wait_for(done, seconds): "done" | "late" | "stuck"
--                                  lets the program's own threads run until `done()`; "stuck" when nothing
--                                  is left that could still happen
--   waiting(): { string }          what the program's threads wait for, to say why a test is stuck
--   expect: { begin: (name) -> (), finish: () -> { Failure } }   what `expect` keeps for one test
--   show(value): string            writes a value in the title of a test

export type Failure = { kind: "failure", message: string, expected: string?, received: string?, trace: string }
export type Result = {
	path: { string },
	status: "passed" | "failed" | "skipped" | "todo",
	seconds: number,
	failures: { Failure },
	-- Where it was declared, as a traceback.
	trace: string,
}

type Mode = "run" | "only" | "skip" | "todo" | "failing"
type Hook = { run: any, seconds: number?, trace: string }
type Block = {
	is_block: true,
	name: string,
	mode: Mode,
	parent: Block?,
	children: { any },
	hooks: { [string]: { Hook } },
	trace: string,
}
type Test = { is_block: false, name: string, mode: Mode, parent: Block, run: any, args: any, seconds: number?, trace: string }

local USUAL_SECONDS = 5

local function new_block(name: string, mode: Mode, parent: Block?): Block
	return {
		is_block = true,
		name = name,
		mode = mode,
		parent = parent,
		children = {},
		hooks = { beforeAll = {}, beforeEach = {}, afterEach = {}, afterAll = {} },
		trace = debug.traceback(),
	}
end

-- What was thrown, as a failure. Runs where it was thrown, so that the traceback tells where.
local function failure_of(thrown: any): Failure
	if type(thrown) == "table" and rawget(thrown, "kind") == "failure" and rawget(thrown, "message") then
		thrown.trace = thrown.trace or debug.traceback()
		return thrown
	end
	-- roblox-ts throws tables too, and an error of Promise.luau has its own text.
	local ok, text = pcall(tostring, thrown)
	return { kind = "failure", message = if ok then text else "a value that cannot be written out", trace = debug.traceback() }
end

local function fail(message: string, trace: string): Failure
	return { kind = "failure", message = message, trace = trace }
end

local function is_promise(v: any): boolean
	return type(v) == "table" and type(v.andThen) == "function"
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
			return tostring(index - 1)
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
	for _, row in ipairs(first) do
		-- A row that is a list gives its values as arguments; anything else is the one argument.
		if type(row) == "table" and (#row > 0 or next(row) == nil) and getmetatable(row) == nil then
			table.insert(rows, table.pack(table.unpack(row)))
		else
			table.insert(rows, table.pack(row))
		end
	end
	return rows
end

return function(host: any)
	local top = new_block("", "run", nil)
	local current: Block = top
	-- Set while tests run: declaring anything then is a mistake.
	local is_running = false
	local root_failures: { Failure } = {}

	local function declare(what: string)
		if is_running then
			error(`{what} cannot be called inside a test or a hook`, 0)
		end
	end

	local function add_block(mode: Mode, name: any, body: any)
		declare("describe")
		assert(type(body) == "function", "describe needs a function as its second argument")
		local block = new_block(tostring(name), mode, current)
		table.insert(current.children, block)
		local outer = current
		current = block
		local ok, why = xpcall(body, failure_of)
		current = outer
		if not ok then
			table.insert(root_failures, why)
		end
	end

	local function add_test(mode: Mode, name: any, body: any, args: any, milliseconds: number?)
		declare("it")
		if mode ~= "todo" then
			assert(type(body) == "function", "a test needs a function as its second argument; use it.todo for one still to write")
		end
		table.insert(current.children, {
			is_block = false,
			name = tostring(name),
			mode = mode,
			parent = current,
			run = body,
			args = args,
			seconds = if milliseconds then milliseconds / 1000 else nil,
			trace = debug.traceback(),
		} :: Test)
	end

	-- A function that can be called, and has `only`, `skip`, `each` and so on. roblox-ts passes the
	-- table itself to those which a declaration writes as methods.
	local function callable(mode: Mode, add: (Mode, any, any, any, number?) -> (), more: { [string]: Mode }): any
		local self: any = {}
		local function without_self(...: any): ...any
			if rawequal((...), self) then
				return select(2, ...)
			end
			return ...
		end
		function self.each(...: any)
			local rows = rows_of(without_self(...))
			return function(title: string, body: any, milliseconds: number?)
				for i, row in rows do
					add(mode, titled(title, row, i, host.show), body, row, milliseconds)
				end
			end
		end
		return setmetatable(self, {
			__call = function(_, name: any, body: any, milliseconds: number?)
				add(mode, name, body, nil, milliseconds)
			end,
			__index = function(_, key: string)
				local other = more[key]
				if not other then
					error(`there is no "{key}" here`, 2)
				end
				local made = callable(other, add, more)
				rawset(self, key, made)
				return made
			end,
		})
	end

	local function described(mode: Mode, name: any, body: any, args: any)
		add_block(mode, name, if args then function() return body(table.unpack(args, 1, args.n)) end else body)
	end

	local test_modes: { [string]: Mode } = { only = "only", skip = "skip", todo = "todo", failing = "failing", concurrent = "run" }
	local block_modes: { [string]: Mode } = { only = "only", skip = "skip" }

	local function hook(kind: string)
		return function(body: any, milliseconds: number?)
			declare(kind)
			assert(type(body) == "function", `{kind} needs a function`)
			table.insert(current.hooks[kind], {
				run = body,
				seconds = if milliseconds then milliseconds / 1000 else nil,
				trace = debug.traceback(),
			})
		end
	end

	-- What `@rbxts/jest-globals` exports, besides `expect` and `jest`.
	local globals = {
		describe = callable("run", described, block_modes),
		fdescribe = callable("only", described, block_modes),
		xdescribe = callable("skip", described, block_modes),
		it = callable("run", add_test, test_modes),
		fit = callable("only", add_test, test_modes),
		xit = callable("skip", add_test, test_modes),
		beforeAll = hook("beforeAll"),
		beforeEach = hook("beforeEach"),
		afterEach = hook("afterEach"),
		afterAll = hook("afterAll"),
	}
	local jest: any = table.clone(globals)
	jest.test, jest.xtest = globals.it, globals.xit

	-- The globals of TestEZ, besides `expect`.
	local function described_as(mode: Mode)
		return function(name: any, body: any)
			add_block(mode, name, body)
		end
	end
	local function tested_as(mode: Mode)
		return function(name: any, body: any)
			add_test(mode, name, body, nil)
		end
	end
	local testez = {
		describe = described_as("run"),
		describeFOCUS = described_as("only"),
		describeSKIP = described_as("skip"),
		it = tested_as("run"),
		itFOCUS = tested_as("only"),
		itSKIP = tested_as("skip"),
		itFIXME = tested_as("skip"),
		FOCUS = function()
			declare("FOCUS")
			current.mode = "only"
		end,
		SKIP = function()
			declare("SKIP")
			current.mode = "skip"
		end,
		FIXME = function()
			declare("FIXME")
			current.mode = "skip"
		end,
		beforeAll = globals.beforeAll,
		beforeEach = globals.beforeEach,
		afterEach = globals.afterEach,
		afterAll = globals.afterAll,
	}

	-- Runs one function of the user to its end, promises included, and answers what went wrong.
	local function finish(run: any, args: any, seconds: number, trace: string, what: string): Failure?
		local is_done = false
		local wrong: Failure? = nil
		local function settle(why: Failure?)
			wrong = wrong or why
			is_done = true
		end
		-- Jest hands `done` to a function that takes one more parameter than it is given.
		local given = if args then args.n else 0
		local takes = debug.info(run, "a") :: number
		local done: any = nil
		if host.has_done and takes == given + 1 then
			done = function(why: any)
				settle(if why ~= nil then failure_of(why) else nil)
			end
		end
		host.task.spawn(function()
			local ok, answer = xpcall(function()
				if done then
					local passed = if args then table.clone(args) else { n = 0 }
					passed[given + 1] = done
					return run(table.unpack(passed, 1, given + 1))
				elseif args then
					return run(table.unpack(args, 1, args.n))
				end
				return run()
			end, failure_of)
			if not ok then
				settle(answer)
			elseif is_promise(answer) then
				answer:andThen(function()
					settle(nil)
				end, function(why: any)
					settle(failure_of(why))
				end)
			elseif not done then
				settle(nil)
			end
		end)
		if is_done then
			return wrong
		end
		local how = host.wait_for(function()
			return is_done
		end, seconds)
		if how == "done" then
			return wrong
		elseif how == "stuck" then
			local waits = host.waiting()
			local for_what = if #waits > 0 then `It waits for {table.concat(waits, ", ")}, and nothing` else "Nothing"
			return fail(`{what} never ends. {for_what} that is left can still go on.`, trace)
		end
		return fail(`Exceeded timeout of {seconds * 1000} ms for {what}`, trace)
	end

	local function run_hooks(list: { Hook }, kind: string, failures: { Failure })
		for _, h in list do
			local wrong = finish(h.run, nil, h.seconds or USUAL_SECONDS, h.trace, `The {kind} hook`)
			if wrong then
				table.insert(failures, wrong)
			end
		end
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

	-- `wanted(path)` says whether a test was asked for by name.
	local function run(report: (Result) -> (), wanted: (({ string }) -> boolean)?)
		is_running = true
		local has_only = false
		local function look(block: Block)
			has_only = has_only or block.mode == "only"
			for _, child in block.children do
				if child.is_block then
					look(child)
				else
					has_only = has_only or child.mode == "only"
				end
			end
		end
		look(top)

		-- `focused`: whether the block itself was chosen, which chooses all in it that has no `only`.
		local function has_only_inside(block: Block): boolean
			for _, child in block.children do
				if child.mode == "only" or (child.is_block and has_only_inside(child)) then
					return true
				end
			end
			return false
		end
		local function runs(test: Test, focused: boolean, skipped: boolean): boolean
			if skipped or test.mode == "skip" or test.mode == "todo" then
				return false
			elseif has_only and not (test.mode == "only" or focused) then
				return false
			end
			return wanted == nil or wanted(path_of(test))
		end
		-- Whether anything in a block runs: its hooks do not when nothing does.
		local function any_runs(block: Block, focused: boolean, skipped: boolean): boolean
			for _, child in block.children do
				if child.is_block then
					local inner = focused
					if child.mode == "only" then
						inner = not has_only_inside(child)
					end
					if any_runs(child, inner, skipped or child.mode == "skip") then
						return true
					end
				elseif runs(child, focused, skipped) then
					return true
				end
			end
			return false
		end

		local function run_test(test: Test, broken: { Failure }, does_run: boolean)
			local result: Result = { path = path_of(test), status = "skipped", seconds = 0, failures = {}, trace = test.trace }
			if test.mode == "todo" then
				result.status = "todo"
			elseif does_run then
				local began = host.now()
				if #broken > 0 then
					result.failures = table.clone(broken)
				else
					local line: { Block } = {}
					local at: Block? = test.parent
					while at do
						table.insert(line, 1, at)
						at = at.parent
					end
					host.expect.begin(table.concat(result.path, " "))
					for _, block in line do
						if #result.failures == 0 then
							run_hooks(block.hooks.beforeEach, "beforeEach", result.failures)
						end
					end
					if #result.failures == 0 then
						local wrong = finish(test.run, test.args, test.seconds or host.seconds or USUAL_SECONDS, test.trace, "The test")
						if not wrong then
							for _, late in host.expect.finish() do
								table.insert(result.failures, late)
							end
							wrong = table.remove(result.failures)
						end
						if test.mode == "failing" then
							wrong = if wrong then nil else fail("Failing test passed even though it was supposed to fail. Remove `.failing` to remove error.", test.trace)
						end
						if wrong then
							table.insert(result.failures, wrong)
						end
					end
					-- These run even after a failure, to clean up.
					for i = #line, 1, -1 do
						run_hooks(line[i].hooks.afterEach, "afterEach", result.failures)
					end
				end
				result.status = if #result.failures > 0 then "failed" else "passed"
				result.seconds = host.now() - began
			end
			report(result)
		end

		local function run_block(block: Block, broken: { Failure }, focused: boolean, skipped: boolean)
			local does_run = any_runs(block, focused, skipped)
			local wrong = broken
			if does_run and #broken == 0 then
				wrong = {}
				run_hooks(block.hooks.beforeAll, "beforeAll", wrong)
			end
			for _, child in block.children do
				if child.is_block then
					local inner = focused
					if child.mode == "only" then
						inner = not has_only_inside(child)
					end
					run_block(child, wrong, inner, skipped or child.mode == "skip")
				else
					run_test(child, wrong, runs(child, focused, skipped))
				end
			end
			if does_run and #broken == 0 then
				run_hooks(block.hooks.afterAll, "afterAll", root_failures)
			end
		end
		run_block(top, {}, top.mode == "only" and not has_only_inside(top), top.mode == "skip")
		is_running = false
	end

	return {
		jest = jest,
		testez = testez,
		run = run,
		failure_of = failure_of,
		-- What went wrong outside any test. The file fails with them.
		failures = root_failures,
	}
end
