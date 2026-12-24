-- `require` for a program under test: each module is loaded once, and one that failed fails again with what was
-- wrong the first time, with its trace, not with "Requested module experienced an error while loading".
--
-- `make(host)` needs of the host:
--   is_module(value): boolean      whether `require` can take it
--   replaced(module): any?         what stands in the place of the module, if something does
--   load(module): (module) -> ...  its code, ready to be called
--   failure_of(thrown): Failure    runs where it was thrown
--   task                           the world's
type Entry = { state: "loading" | "loaded" | "failed", value: any, by: thread, waiting: { thread } }

local function make(host: any)
	local entries: { [any]: Entry } = {}

	local function run(module: any): any
		local replaced = host.replaced(module)
		if replaced ~= nil then
			return replaced
		end
		local answers = table.pack(host.load(module)(module))
		if answers.n ~= 1 then
			error(`{module:GetFullName()}: Module code did not return exactly one value`, 0)
		end
		return answers[1]
	end

	local function require_module(module: any): any
		if not host.is_module(module) then
			error("Attempted to call require with invalid argument(s).", 2)
		end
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
				error(`Requested module was required recursively: {module:GetFullName()}`, 2)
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

	return { require = require_module }
end

return { make = make }
