-- Run by `../run.mjs`: runs each job's Luau with our RuntimeLib and writes what it printed.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")
local stdio = require("@lune/stdio")
local task = require("@lune/task")

local jobsPath, linesPath, library = process.args[1], process.args[2], process.args[3]
local runtimeSource = fs.readFile(library .. "/RuntimeLib.luau")
local promiseSource = fs.readFile(library .. "/Promise.luau")

local ESCAPES = { ["\n"] = "\\n", ["\r"] = "\\r", ["\t"] = "\\t", ["\b"] = "\\b", ["\f"] = "\\f", ['"'] = '\\"', ["\\"] = "\\\\" }
for code = 0, 31 do
	local char = string.char(code)
	ESCAPES[char] = ESCAPES[char] or string.format("\\u%04x", code)
end

-- A value as `prelude.js` writes it.
local function show(v: any, open: { any }?): string
	if type(v) == "number" then
		if v ~= v then
			return "nan"
		elseif v == math.huge or v == -math.huge then
			return if v > 0 then "inf" else "-inf"
		elseif v % 1 == 0 and math.abs(v) < 2 ^ 53 then
			return string.format("%d", v)
		end
		return string.format("%.10e", v)
	elseif type(v) == "string" then
		return '"' .. string.gsub(v, '[%z\1-\31"\\]', ESCAPES) .. '"'
	elseif type(v) ~= "table" then
		return if type(v) == "function" then "function" else tostring(v)
	elseif getmetatable(v) and rawget(getmetatable(v), "__call") then
		return "function"
	elseif rawget(v, "_status") and rawget(v, "_values") then
		return "promise"
	elseif rawget(v, "__index") == v or rawget(v, "constructor") then
		return "class"
	end
	local inside = if open then table.clone(open) else {}
	if table.find(inside, v) then
		return "(again)"
	end
	table.insert(inside, v)
	local fields = {}
	for k, x in next, v do
		table.insert(fields, show(k, inside) .. ": " .. show(x, inside))
	end
	table.sort(fields)
	return "{" .. table.concat(fields, ", ") .. "}"
end

local function run(job: any): { string }
	local lines = {}
	local function say(line: string)
		table.insert(lines, line)
	end
	local function print(...: any)
		local parts = {}
		for i = 1, select("#", ...) do
			local v = (select(i, ...))
			parts[i] = if type(v) == "string" then v else show(v)
		end
		say(table.concat(parts, " "))
	end

	local modules, later = {}, {}
	local make: (v: any, name: string) -> any

	-- The values of a `LuaTuple`, or the one value `v` is.
	local function answer(v: any, name: string): ...any
		if type(v) ~= "table" or not v["$several"] then
			return make(v, name)
		end
		local values = {}
		for i, x in v["$several"] do
			values[i] = make(x, name)
		end
		return table.unpack(values, 1, #v["$several"])
	end

	function make(v: any, name: string): any
		if type(v) ~= "table" then
			return v
		elseif v["$promise"] ~= nil then
			return modules.Promise().resolve(make(v["$promise"], name))
		elseif v["$nil"] then
			return nil
		elseif v["$this"] ~= nil then
			return make(v["$this"], name)
		elseif v["$later"] then
			return function(f)
				table.insert(later, f)
			end
		elseif v["$throws"] then
			return function()
				error(v["$throws"], 0)
			end
		elseif v["$method"] then
			local called = make({ ["$fn"] = v["$method"] }, name)
			return function(_, ...)
				return called(...)
			end
		elseif v["$iter"] or v["$gen"] then
			-- Starts over once it has ended, as a new loop over it would in JavaScript.
			local values, at = v["$iter"] or v["$gen"], 0
			local function next(): ...any
				at = if at == #values then 0 else at + 1
				if at == 0 then
					return nil
				end
				return answer(values[at], name)
			end
			if v["$iter"] then
				return next
			end
			return {
				next = function()
					local value = next()
					return { value = value, done = value == nil }
				end,
			}
		elseif v["$class"] then
			-- As roblox-ts writes a class, so that one can extend it.
			local answers, made, class = v["$class"], 0, if v.with then make(v.with, name) else {}
			class.__index = class
			function class.constructor(self: any, ...: any): ...any
				local args = table.pack(...)
				for i = 1, args.n do
					args[i] = show(args[i])
				end
				say(`new {name}({table.concat(args, ", ")})`)
				made += 1
				local given = answers[(made - 1) % math.max(#answers, 1) + 1] or {}
				if given["$several"] then
					return answer(given, name)
				end
				for k, x in make(given, name) do
					self[k] = x
				end
				return
			end
			function class.new(...: any): ...any
				local self = setmetatable({}, class)
				local values = table.pack(self:constructor(...))
				if values.n > 0 then
					return table.unpack(values, 1, values.n)
				end
				return self
			end
			local called = v["$fn"] and make({ ["$fn"] = v["$fn"] }, name)
			return if called
				then setmetatable(class, {
					__call = function(_, ...)
						return called(...)
					end,
				})
				else class
		elseif v["$fn"] then
			local answers, calls = v["$fn"], 0
			local function called(...: any): ...any
				-- Absent arguments at the end say nothing: JavaScript writes some that Luau leaves out.
				local args, n = {}, select("#", ...)
				while n > 0 and (select(n, ...)) == nil do
					n -= 1
				end
				for i = 1, n do
					args[i] = show((select(i, ...)))
				end
				say(`{name}({table.concat(args, ", ")})`)
				calls += 1
				if #answers == 0 then
					return
				end
				return answer(answers[(calls - 1) % #answers + 1], name)
			end
			if v.with then
				return setmetatable(make(v.with, name), {
					__call = function(_, ...)
						return called(...)
					end,
				})
			end
			return called
		end
		local out = {}
		if v["$keys"] then
			for _, pair in v["$keys"] do
				out[pair[1]] = make(pair[2], `{name}.{pair[1]}`)
			end
		elseif v["$map"] then
			for _, pair in v["$map"] do
				out[make(pair[1], name)] = make(pair[2], name)
			end
		elseif v["$set"] then
			for _, x in v["$set"] do
				out[make(x, name)] = true
			end
		else
			for k, x in v do
				out[k] = make(x, if type(k) == "string" then `{name}.{k}` else name)
			end
		end
		return out
	end

	-- Every instance is the same one: whatever a path leads to, `require` tells by name.
	local function instance(name: string): any
		return setmetatable({
			Name = name,
			GetService = function(_, service)
				return instance(service)
			end,
			WaitForChild = function(_, child)
				return instance(child)
			end,
			IsStudio = function()
				return true
			end,
			IsRunning = function()
				return false
			end,
		}, {
			__index = function(_, child)
				return instance(child)
			end,
		})
	end
	-- Lune puts its own words around a text that a coroutine failed with. Roblox gives the text.
	local coroutines = table.clone(coroutine) :: any
	function coroutines.resume(co, ...)
		local answers = table.pack(coroutine.resume(co, ...))
		if not answers[1] and type(answers[2]) == "string" then
			answers[2] = string.match(answers[2], "^runtime error: (.*)\nstack traceback:\n") or answers[2]
		end
		return table.unpack(answers, 1, answers.n)
	end
	local env = setmetatable({
		print = print,
		warn = print,
		coroutine = coroutines,
		game = instance("game"),
		script = instance("script"),
		task = task,
		tick = os.clock,
	}, { __index = getfenv() })
	env._G = {}
	env.require = function(module: any)
		return modules[module.Name]()
	end
	local function load(source: string, name: string): () -> any
		return luau.load(source, { debugName = name, environment = env, injectGlobals = false }) :: any
	end
	for name, source in { RuntimeLib = runtimeSource, Promise = promiseSource } do
		local loaded
		modules[name] = function()
			loaded = loaded or load(source, name)()
			return loaded
		end
	end
	for name, v in job.run.given or {} do
		env[name] = make(v, name)
	end

	local ok, why = pcall(function()
		local exports = load(job.luau, job.name)() or {}
		for _, f in later do
			f()
		end
		for _, call in job.run.calls or {} do
			local args, n = {}, 0
			for i = 2, #call do
				n += 1
				args[n] = make(call[i], "given")
			end
			local answers = table.pack(pcall(exports[call[1]], table.unpack(args, 1, n)))
			if answers[1] and show(answers[2]) == "promise" then
				answers = table.pack(answers[2]:await())
			end
			if not answers[1] then
				say(`{call[1]} threw {show(answers[2])}`)
			elseif answers.n > 2 then
				say(`{call[1]}: {show(table.move(answers, 2, answers.n, 1, {}))}`)
			else
				say(`{call[1]}: {show(answers[2])}`)
			end
		end
		if job.run.exports == false then
			return
		end
		if job.run.whole then
			say(`export =: {show(exports)}`)
			return
		end
		local names = {}
		for name in exports do
			if not (job.run.differs and job.run.differs[name]) then
				table.insert(names, name)
			end
		end
		table.sort(names)
		for _, name in names do
			say(`export {name}: {show(exports[name])}`)
		end
	end)
	if not ok then
		-- Luau's own errors say where they are. The place goes to the terminal only.
		if type(why) == "string" and string.find(why, "^%[string ") then
			stdio.ewrite(`{job.name}: {why}\n`)
			why = "a value of the wrong kind"
		end
		say(`error: {if type(why) == "string" then why else show(why)}`)
	end
	return lines
end

local all = {}
for i, job in serde.decode("json", fs.readFile(jobsPath)) do
	all[i] = run(job)
end
-- What was put off, such as promises, finishes first.
task.wait(0.05)
fs.writeFile(linesPath, serde.encode("json", all))
