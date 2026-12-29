-- The classes of @rbxts/lunit. Its decorators only write down on the class what each method is. That is read here, and becomes
-- tests of `core.luau`, so that a failure has its line and `-t`, time and everything else is as in other specs. lunit's own
-- code stays in the program: its decorators, and `Assert`.
-- Version 4 and version 3 write it down in two ways. Neither is documented.

type Method = {
	name: string,
	options: {
		displayName: string?,
		disabled: { value: boolean }?,
		order: number?,
		timeout: number?,
		only: boolean?,
		negated: boolean?,
		tags: { string }?,
		cases: { { any } }?,
		retries: number?,
		repeats: number?,
		-- Version 4: which hook it is.
		lifecycles: { string }?,
		isTest: boolean?,
		-- Version 3.
		isATest: boolean?,
	},
}

local HOOKS = { BeforeAll = "beforeAll", BeforeEach = "beforeEach", AfterEach = "afterEach", AfterAll = "afterAll" }
-- What a method without `@Order` has. Version 3 has 999.
local LAST = 9999
-- lunit has no limit. The time of a test is not real, so this only ends one that waits for ever.
local USUAL_MILLISECONDS = 300 * 1000

local lunit = {}

local function methods_of(class: any): { [string]: Method }?
	return class["lunit:method:test"] or class["lmunit:testList"]
end

function lunit.is_class(value: any): boolean
	return type(value) == "table" and type(value.new) == "function" and methods_of(value) ~= nil
end

local function line_of(work: any): number
	return debug.info(work, "l") or 0
end

-- `@Tag("Lune")` is for tests that run outside Roblox, as they do here. In Roblox lunit leaves them out.
local function is_left_out(options: any, in_roblox: boolean): boolean
	if options.disabled and options.disabled.value then
		return true
	end
	local tags = options.tags or {}
	return in_roblox
		and table.find(tags, "Lune") ~= nil
		and not (table.find(tags, "Roblox") or table.find(tags, "Studio"))
end

-- The hooks of a class, by the names that `core.luau` has for them, in the order they are written in.
local function hooks_of(class: any, methods: { [string]: Method }): { [string]: { any } }
	local hooks = {}
	for theirs, ours in HOOKS do
		local list = if class["lmunit:annotations"] then table.clone(class["lmunit:annotations"][theirs] or {}) else {}
		for name, method in methods do
			if table.find(method.options.lifecycles or {}, theirs) then
				table.insert(list, class[name])
			end
		end
		table.sort(list, function(a, b)
			return line_of(a) < line_of(b)
		end)
		hooks[ours] = list
	end
	return hooks
end

local function tests_of(class: any, methods: { [string]: Method }): { Method }
	local tests = {}
	for _, method in methods do
		if method.options.isTest or method.options.isATest then
			table.insert(tests, method)
		end
	end
	-- lunit leaves open which comes first of two with the same order.
	table.sort(tests, function(a, b)
		local first, second = a.options.order or LAST, b.options.order or LAST
		if first ~= second then
			return first < second
		end
		return line_of(class[a.name]) < line_of(class[b.name])
	end)
	return tests
end

-- Declares the tests of `class`. All of them share one instance, as in lunit.
function lunit.declare(class: any, core: any, in_roblox: boolean)
	local methods = methods_of(class) :: { [string]: Method }
	local about = class["lunit:class"] or class["lmunit:classMetadata"] or {}
	local object = class.new()

	-- Only a promise may come back from a test.
	local function call(work: any, args: { any }): any
		local answer = work(object, unpack(args))
		return if type(answer) == "table" and answer.andThen then answer else nil
	end

	local describe = if is_left_out(about, in_roblox) then core.jest.describe.skip else core.jest.describe
	describe(about.displayName or tostring(class), function()
		local tests = tests_of(class, methods)
		for kind, list in if #tests > 0 then hooks_of(class, methods) else {} do
			for _, work in list do
				core.jest[kind](function()
					return call(work, {})
				end, USUAL_MILLISECONDS)
			end
		end
		for _, method in tests do
			local options, work = method.options, class[method.name]
			if options.retries or options.repeats then
				error(`{method.name}: @Retry and @Repeat of @rbxts/lunit are not supported`, 0)
			end
			local how = {
				mode = if is_left_out(options, in_roblox) then "skip" elseif options.only then "only" else "run",
				is_failing = options.negated == true,
			}
			local name = options.displayName or method.name
			local source, line = debug.info(work, "sl")
			local function add(title: string, args: { any })
				core.add_test(how, title, function()
					return call(work, args)
				end, options.timeout or USUAL_MILLISECONDS, `{source}:{line}`)
			end
			local cases = options.cases
			if cases and #cases > 0 then
				for _, args in cases do
					local shown = {}
					for _, value in args do
						table.insert(shown, tostring(value))
					end
					add(`{name} ({table.concat(shown, ", ")})`, args)
				end
			else
				add(name, {})
			end
		end
	end)
end

return lunit
