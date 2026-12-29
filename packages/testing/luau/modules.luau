-- `require` for a program under test, and `jest.mock` with its family, which change what it gives. Each module is
-- loaded once, and one that failed fails again with what was wrong the first time, with its trace, not with
-- "Requested module experienced an error while loading".
--
-- `make(host)` needs of the host:
--   is_module(value): boolean      whether `require` can take it
--   replaced(module): any?         what stands in the place of the module, if something does
--   load(module): (module, require) -> ...  its code, ready to be called; begins with what `opening` gives
--   failure_of(thrown): Failure    runs where it was thrown
--   spec                           the module of the spec, from where `jest.mock("./x")` looks
--   env.game, task                 the world's

-- What stands before the code of a module, on its first line. A path, as `./x`, begins at the module that requires it, so
-- one with a path in it has a `require` of its own. The others go without, as Luau allows 200 locals.
local function opening(text: string): string
	local has_path = string.find(text, "[\"'`]%.%.?/")
		or string.find(text, "[\"'`]%.%.[\"'`]")
		or string.find(text, "[\"'`]@self")
		or string.find(text, "[\"'`]@game")
	return if has_path then "local script, require = ...; " else "local script = ...; "
end

type Entry = { state: "loading" | "loaded" | "failed", value: any, by: thread, waiting: { thread } }

local function make(host: any)
	local entries: { [any]: Entry } = {}
	-- What `jest.mock` said of a module: its factory, `true` when it gave none, or `false` after `jest.unmock`.
	local factories: { [any]: any } = {}
	-- What the factories have given.
	local mocked: { [any]: { value: any } } = {}
	local is_isolated = false
	local require_from: (from: any) -> (any) -> any

	local function run(module: any): any
		local replaced = host.replaced(module)
		if replaced ~= nil then
			return replaced
		end
		local answers = table.pack(host.load(module)(module, require_from(module)))
		if answers.n ~= 1 then
			error(`{module:GetFullName()}: Module code did not return exactly one value`, 0)
		end
		return answers[1]
	end

	-- The module itself, mocked or not.
	local function actual(module: any): any
		local entry = entries[module]
		if not entry then
			entry = { state = "loading", value = nil, by = coroutine.running(), waiting = {} }
			entries[module] = entry
			local ok, value = xpcall(run, host.failure_of, module)
			entry.state, entry.value = if ok then "loaded" else "failed", value
			for _, thread in entry.waiting do
				host.task.spawn(thread)
			end
		elseif entry.state == "loading" then
			if entry.by == coroutine.running() then
				error(`Requested module was required recursively: {module:GetFullName()}`, 0)
			end
			-- Another thread is still in it, in a `task.wait` for example.
			table.insert(entry.waiting, coroutine.running())
			coroutine.yield()
		end
		if entry.state == "failed" then
			error(entry.value, 0)
		end
		return entry.value
	end

	local function mocked_or_actual(module: any): any
		local factory = factories[module]
		if not factory then
			return actual(module)
		end
		local known = mocked[module]
		if not known then
			if factory == true then
				error(
					`jest.mock of {module:GetFullName()} needs a function that gives the mock: Jest on Roblox does not make one itself`,
					0
				)
			end
			known = { value = factory() }
			mocked[module] = known
		end
		return known.value
	end

	-- What a path leads to, or nil with the part that is not there. `./x` is beside the module it starts from.
	local function follow(path: string, from: any): (any, string?)
		local at = from
		for i, part in string.split(path, "/") do
			if i == 1 and part == "@game" then
				at = host.env.game
			elseif i == 1 and part == "." then
				at = at.Parent
			elseif i == 1 and part == ".." then
				at = at.Parent and at.Parent.Parent
			elseif part == ".." then
				at = at.Parent
			elseif part ~= "" and part ~= "." and not (i == 1 and part == "@self") then
				at = at:FindFirstChild(part)
			end
			if not at then
				return nil, part
			end
		end
		return at
	end

	local function require_module(module: any): any
		if type(module) == "string" then
			error('a path only works in `require` when the file has one written out, as "./module"', 2)
		elseif not host.is_module(module) then
			error("Attempted to call require with invalid argument(s).", 2)
		end
		return mocked_or_actual(module)
	end

	-- The `require` of a module that has paths in it.
	function require_from(from: any): (any) -> any
		return function(module: any): any
			if type(module) == "string" then
				local first = string.split(module, "/")[1]
				if first ~= "." and first ~= ".." and first ~= "@self" and first ~= "@game" then
					error(`cannot require "{module}": a path begins with "./", "../", "@self/" or "@game/"`, 2)
				end
				local found, part = follow(module, from)
				if not found then
					error(`cannot require "{module}": there is no "{part}", seen from {from:GetFullName()}`, 2)
				elseif not host.is_module(found) then
					error(`cannot require "{module}": {found:GetFullName()} is not a ModuleScript`, 2)
				end
				module = found
			elseif not host.is_module(module) then
				error("Attempted to call require with invalid argument(s).", 2)
			end
			return mocked_or_actual(module)
		end
	end

	-- A path starts at the spec, as if `require` had it there.
	local function module_at(path: any, called: string): any
		if type(path) ~= "string" then
			if not host.is_module(path) then
				error(`jest.{called} needs a ModuleScript, or a path as "./module"`, 0)
			end
			return path
		end
		local at, part = follow(path, host.spec)
		if not at then
			error(`jest.{called}: there is no "{part}" of "{path}", seen from {host.spec:GetFullName()}`, 0)
		end
		return at
	end

	local jest: { [string]: any } = {}

	function jest.mock(path: any, factory: any, options: any)
		if type(options) == "table" and options.virtual then
			error("virtual mocks not supported", 0)
		end
		local module = module_at(path, "mock")
		if factory ~= nil then
			factories[module] = factory
		else
			factories[module] = factories[module] or true
		end
	end
	jest.doMock = jest.mock
	function jest.unmock(path: any)
		factories[module_at(path, "unmock")] = false
	end
	jest.dontMock = jest.unmock
	function jest.setMock(path: any, value: any)
		factories[module_at(path, "setMock")] = function()
			return value
		end
	end
	function jest.requireActual(path: any): any
		return actual(module_at(path, "requireActual"))
	end
	function jest.requireMock()
		error("jest.requireMock is declared, but Jest on Roblox does not have it", 0)
	end
	-- What was loaded stays with those who have it; the next `require` loads anew.
	function jest.resetModules()
		entries, mocked = {}, {}
	end
	function jest.isolateModules(work: () -> ())
		if is_isolated then
			error("isolateModules cannot be nested inside another isolateModules.", 0)
		end
		local outer_entries, outer_mocked = entries, mocked
		entries, mocked, is_isolated = {}, {}, true
		local ok, why = xpcall(work, host.failure_of)
		entries, mocked, is_isolated = outer_entries, outer_mocked, false
		if not ok then
			error(why, 0)
		end
	end

	return { require = require_module, jest = jest }
end

return { make = make, opening = opening }
