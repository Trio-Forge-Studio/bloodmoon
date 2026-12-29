-- Run by `../run.mjs`: runs each job's Luau with the runtime library and writes what it printed.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")
local task = require("@lune/task")

local jobsPath, linesPath, include = process.args[1], process.args[2], process.args[3]
local runtimeSource = fs.readFile(include .. "/RuntimeLib.luau")
local promiseSource = fs.readFile(include .. "/Promise.luau")

local ESCAPES = { ["\n"] = "\\n", ["\r"] = "\\r", ["\t"] = "\\t", ["\b"] = "\\b", ["\f"] = "\\f", ['"'] = '\\"', ["\\"] = "\\\\" }
for code = 0, 31 do
	local char = string.char(code)
	ESCAPES[char] = ESCAPES[char] or string.format("\\u%04x", code)
end

-- What a Roblox says of its values, while a run that has one goes on.
local show_roblox: ((v: any) -> string?)?

-- A text with `(place) ` for the place that Luau puts before what an error says. The number of a line would change with
-- each line above it. JavaScript has no place at all, so where a program sees one, the two sides still differ.
local function placed(text: string): string
	return (string.gsub(text, '%[string "[%w_]*"%]:%d+: ', "(place) "))
end

-- A value as `prelude.js` writes it. Nothing here may make the two sides equal: see there.
local function show(v: any, open: { any }?): string
	local ofRoblox = show_roblox and show_roblox(v)
	if ofRoblox then
		return ofRoblox
	end
	if type(v) == "number" then
		if v ~= v then
			return "nan"
		elseif v == math.huge or v == -math.huge then
			return if v > 0 then "inf" else "-inf"
		elseif v == 0 then
			return if 1 / v < 0 then "-0" else "0"
		elseif v % 1 == 0 and math.abs(v) < 2 ^ 53 then
			return string.format("%d", v)
		end
		return string.format("%.16e", v)
	elseif type(v) == "string" then
		return '"' .. string.gsub(placed(v), '[%z\1-\31"\\]', ESCAPES) .. '"'
	elseif type(v) ~= "table" then
		return if type(v) == "function" then "function" else tostring(v)
	elseif rawget(v, "_status") and rawget(v, "_values") then
		return "promise"
	end
	local meta = getmetatable(v)
	local callable, class = meta and rawget(meta, "__call"), rawget(v, "__index") == v or rawget(v, "constructor")
	local inside = if open then table.clone(open) else {}
	if table.find(inside, v) then
		return "(again)"
	end
	table.insert(inside, v)
	local fields = {}
	local function add(from: any)
		for k, x in next, from do
			if not class or k ~= "__index" and type(x) ~= "function" then
				table.insert(fields, show(k, inside) .. ": " .. show(x, inside))
			end
		end
	end
	add(v)
	-- An enum has what its numbers are called behind its metatable.
	local behind = meta and rawget(meta, "__index")
	if type(behind) == "table" and behind ~= meta and not class then
		add(behind)
	end
	table.sort(fields)
	local held = "{" .. table.concat(fields, ", ") .. "}"
	if callable or class then
		return (if callable then "function" else "class") .. (if #fields > 0 then held else "")
	end
	return held
end

local function run(job: any): { string }
	local lines = {}
	local function say(line: string)
		table.insert(lines, line)
	end
	local function written(...: any): string
		local parts = {}
		for i = 1, select("#", ...) do
			parts[i] = show((select(i, ...)))
		end
		return table.concat(parts, " ")
	end
	local function print(...: any)
		say(written(...))
	end
	local function warn(...: any)
		say("warn: " .. written(...))
	end

	local modules, later = {}, {}
	local make: (v: any, name: string) -> any
	local roblox = if job.run.roblox then require("./roblox")(job.run.roblox, print, warn, say) else nil
	show_roblox = if roblox then function(v)
		return roblox.show(v, show)
	end else nil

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
		elseif roblox and roblox.is_own(v) then
			return roblox.make(v, function(x)
				return make(x, name)
			end)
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
				local args = {}
				for i = 1, select("#", ...) do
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
			ClassName = "ModuleScript",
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
			-- By this `Promise` waits before it warns of one that failed and that nothing took.
			Heartbeat = {
				Wait = function()
					return task.wait()
				end,
			},
		}, {
			__index = function(_, child)
				return instance(child)
			end,
		})
	end
	-- Lune puts its own words around a text that a coroutine failed with. Roblox gives the text.
	local coroutines = table.clone(coroutine) :: any
	function coroutines.resume(co, ...)
		local answer = table.pack(coroutine.resume(co, ...))
		if not answer[1] and type(answer[2]) == "string" then
			answer[2] = string.match(answer[2], "^runtime error: (.*)\nstack traceback:\n") or answer[2]
		end
		return table.unpack(answer, 1, answer.n)
	end
	local env = setmetatable({
		coroutine = coroutines,
		print = print,
		warn = warn,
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
	-- Those of a program of several files, for `../modules.mjs`.
	for name, source in job.modules or {} do
		local loaded
		modules[name] = function()
			loaded = loaded or { load(source, name)() }
			return loaded[1]
		end
	end
	if roblox then
		for name, value in job.run.roblox.services or {} do
			roblox.set_service(name, make(value, name))
		end
		for name, value in roblox.env do
			env[name] = value
		end
		for _, list in job.run.roblox.game or {} do
			for i = 2, #list do
				make(list[i], list[1]).Parent = roblox.find(list[1])
			end
		end
	end
	for name, v in job.run.given or {} do
		env[name] = make(v, name)
	end

	local function body()
		-- A game of its own has no place where roblox-ts's library is.
		local source = if roblox then string.gsub(job.luau, "\nlocal TS = require%b()", "\nlocal TS = require({ Name = \"RuntimeLib\" })", 1) else job.luau
		local exports = load(source, job.name)() or {}
		for _, f in later do
			f()
		end
		for _, fired in roblox and job.run.roblox.fires or {} do
			local args = {}
			for i = 3, #fired do
				args[i - 2] = make(fired[i], "given")
			end
			roblox.fire(fired[1], fired[2], table.unpack(args, 1, #fired - 2))
		end
		if roblox and job.run.roblox.seconds then
			roblox.env.task.wait(job.run.roblox.seconds)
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
			table.insert(names, name)
		end
		table.sort(names)
		for _, name in names do
			say(`export {name}: {show(exports[name])}`)
		end
	end
	local ok, why
	if roblox then
		ok, why = roblox.run(body)
	else
		ok, why = pcall(body)
	end
	if not ok then
		-- That Luau cannot read a file is no text but a value of Lune's own, with the whole way to it.
		if type(why) == "userdata" then
			why = string.split(tostring(why), "\n")[1]
		end
		say(`error: {show(why)}`)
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
