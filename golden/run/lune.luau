-- Run by `../run.mjs`: runs each job's Luau with roblox-ts's RuntimeLib and writes what it printed.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")
local stdio = require("@lune/stdio")
local task = require("@lune/task")

local jobsPath, linesPath, include = process.args[1], process.args[2], process.args[3]
local runtimeSource = fs.readFile(include .. "/RuntimeLib.luau")
local promiseSource = fs.readFile(include .. "/Promise.luau")

local ESCAPES = { ["\n"] = "\\n", ["\r"] = "\\r", ["\t"] = "\\t", ['"'] = '\\"', ["\\"] = "\\\\" }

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
		return '"' .. string.gsub(v, '[\n\r\t"\\]', ESCAPES) .. '"'
	elseif type(v) ~= "table" then
		return if type(v) == "function" then "function" else tostring(v)
	elseif rawget(v, "__index") == v then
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
		elseif v["$nil"] then
			return nil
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
		elseif v["$fn"] then
			local answers, calls = v["$fn"], 0
			return function(...)
				local args = {}
				for i = 1, select("#", ...) do
					args[i] = show((select(i, ...)))
				end
				say(`{name}({table.concat(args, ", ")})`)
				calls += 1
				if #answers == 0 then
					return nil
				end
				return answer(answers[(calls - 1) % #answers + 1], name)
			end
		end
		local out = {}
		if v["$map"] then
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
	local modules = {}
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
	local env = setmetatable({
		print = print,
		warn = print,
		-- Without the place in the file, which JavaScript has no match for.
		error = function(message: any)
			error(message, 0)
		end,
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
		for _, call in job.run.calls or {} do
			local args, n = {}, 0
			for i = 2, #call do
				n += 1
				args[n] = make(call[i], "given")
			end
			local answers = table.pack(pcall(exports[call[1]], table.unpack(args, 1, n)))
			if not answers[1] then
				say(`{call[1]} threw {show(answers[2])}`)
			elseif answers.n > 2 then
				say(`{call[1]}: {show(table.move(answers, 2, answers.n, 1, {}))}`)
			else
				say(`{call[1]}: {show(answers[2])}`)
			end
		end
		local names = {}
		for name in exports do
			table.insert(names, name)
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
