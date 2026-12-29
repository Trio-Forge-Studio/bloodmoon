-- lune run run.luau IN OUT: runs each compiled program of a batch with the Luau of `Effect` that its build wrote, and writes what
-- each one says, a list of lines. `javascript.mjs` writes the same lines for the program as JavaScript.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local process = require("@lune/process")
local serde = require("@lune/serde")
local task = require("@lune/task")

local batch = serde.decode("json", fs.readFile(process.args[1]))
local source = fs.readFile(batch.effect)

local function show(v: any): string
	if v == nil then
		return "undefined"
	elseif type(v) == "string" then
		return `"{v}"`
	elseif type(v) ~= "table" then
		return tostring(v)
	elseif v._tag ~= nil then
		return `{v._tag}\{{show(v.n)}}`
	elseif v.run ~= nil then
		return "program"
	elseif v.stop ~= nil then
		return "handle"
	elseif v.bug ~= nil then
		return `Bug\{{show(v.bug)}}`
	elseif v.a ~= nil then
		return `\{{show(v.a)},{show(v.b)}}`
	end
	local all = {}
	for _, item in v do
		table.insert(all, show(item))
	end
	return `[{table.concat(all, ",")}]`
end

local out = table.create(#batch.programs)
for i, program in batch.programs do
	local log, kept, laters = {}, {}, {}
	local fuel, runs, values = program.fuel, 0, nil

	local effect = luau.load(source, { debugName = "effect", environment = { task = task } })()
	-- How a run ends is only seen from inside it.
	local run = effect.run
	effect.run = function(body)
		runs += 1
		local id = runs
		return run(function()
			local ok, failure, value = pcall(body)
			if not ok then
				table.insert(log, `run {id} bug {show(failure)}`)
			elseif failure ~= nil then
				table.insert(log, `run {id} failed {show(failure)}`)
			else
				table.insert(log, `run {id} ok {show(value)}`)
			end
			return nil, value
		end)
	end

	local function tick()
		if fuel <= 0 then
			return false
		end
		fuel -= 1
		return true
	end
	local env = {
		game = { GetService = function(_, name) return name end },
		TS = {
			import = function(_, _, ...)
				assert(table.concat({ ... }, "/") == "rbxts_include/bloodmoon/framework/effect", "a module that this does not have")
				return effect
			end,
		},
		t = function(id, v)
			table.insert(log, `{id}:{show(v)}`)
			return v
		end,
		fuel = tick,
		kept = function(f)
			table.insert(kept, f)
		end,
		again = function(at)
			if #kept > 0 and tick() then
				return kept[at % #kept + 1]()
			end
			return 0
		end,
		later = function(p)
			table.insert(laters, p)
		end,
		maybe = function(v)
			return v
		end,
		done = function(f)
			values = f
		end,
		N0 = 0, N1 = 1, N2 = 2, N3 = 3, N4 = 4, N5 = 5, N6 = 6, N7 = 7,
		B0 = false, B1 = true, S0 = "", S1 = "x", S2 = "yy",
	}

	local ok, why = pcall(function()
		local code = string.gsub(fs.readFile(program.file), "\nlocal TS = require[^\n]*", "")
		luau.load(code, { debugName = "p", environment = env })()
		fuel = 40
		for at = 1, math.min(#kept, 40) do
			local ok, v = pcall(kept[at])
			table.insert(log, if ok then `kept {show(v)}` else `kept bug {show(v)}`)
		end
		for at = 1, math.min(#laters, 40) do
			local p = laters[at]
			effect.run(function()
				if p._tag ~= nil then
					return p
				end
				return p.run()
			end)
		end
		local shared, all = values(), {}
		for at = 1, program.shown do
			table.insert(all, show(shared[at]))
		end
		table.insert(log, "end " .. table.concat(all, " "))
	end)
	if not ok then
		table.insert(log, "FAULT " .. tostring(why))
	end
	out[i] = table.concat(log, "\n")
end
fs.writeFile(process.args[2], serde.encode("json", out))
