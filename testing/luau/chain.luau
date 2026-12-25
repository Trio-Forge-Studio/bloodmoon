-- `expect` as TestEZ has it: `expect(x).to.be.near(1, 0.1)`, `expect(f).never.to.throw()`.
-- What passes and what fails is TestEZ's; the messages have the form of those of expect.luau.
-- `make(host)` gives `expect`, and `enter()` and `leave()` for around the run of a `describe` or an
-- `it`: what `expect.extend` adds in a hook or a test counts there and further in, and is gone after it.
local failure = require("./failure")

local FILLERS = { to = true, be = true, been = true, have = true, was = true, at = true }

local function make(host)
	local show = require("./show").make(host)
	local typeof, line = host.typeof, show.line
	-- The program's own `type`, which does not see a stand-in as the table it is.
	local type_of = host.env.type

	local matchers = {}

	local function says(self, name: string, argument: string, expected: string, received: string?): string
		local never = if self.negated then "never." else ""
		local wanted = `Expected: {if self.negated then "never " else ""}{expected}`
		return `expect(received).{never}to.{name}({argument})\n\n{wanted}`
			.. (if received then `\nReceived: {if self.negated then "      " else ""}{received}` else "")
	end

	local function check(self, passed: boolean, name: string, argument: string, expected: string, received: string?)
		if passed == self.negated then
			local never = if self.negated then "never " else ""
			failure.raise(says(self, name, argument, expected, received), never .. expected, received)
		end
	end

	local function wrong(name: string, problem: string): never
		return failure.raise(`expect(received).to.{name}\n\nMatcher error: {problem}`)
	end

	function matchers.a(self, kind)
		if type(kind) ~= "string" then
			wrong("be.a(type)", `the type must be a string, not {line(kind)}`)
		end
		-- Roblox's TestEZ asks `type`, that of `@rbxts/testez` asks `typeof`, and nothing tells which one a
		-- project runs on Roblox. So this fails only when both would, with `never` too.
		local basic, full = type_of(self.value), typeof(self.value)
		local passed = basic == kind or full == kind
		if self.negated then
			passed = basic == kind and full == kind
		end
		local received = if basic == full then full else `{full} (type: {basic})`
		check(self, passed, "be.a", "type", kind, `{received}, {line(self.value)}`)
	end
	matchers.an = matchers.a

	function matchers.ok(self)
		check(self, self.value ~= nil, "be.ok", "", "a value that is not nil", line(self.value))
	end

	function matchers.equal(self, expected)
		local received = line(self.value)
		local wanted = line(expected)
		if received == wanted and self.value ~= expected then
			-- `==` of two tables that hold the same.
			received ..= if type(expected) == "table"
				then ", which is another table: equal() does not look inside"
				else ", which is another value"
		end
		check(self, self.value == expected, "equal", "expected", wanted, received)
	end

	function matchers.near(self, expected, limit)
		limit = if limit == nil then 1e-7 else limit
		local values = { { "received value", self.value }, { "expected value", expected }, { "limit", limit } }
		for place = 1, #values do
			local name, value = values[place][1], values[place][2]
			if type(value) ~= "number" then
				wrong("be.near(expected, limit)", `the {name} must be a number, not {line(value)}`)
			end
		end
		local passed = math.abs(self.value - expected) <= limit
		check(self, passed, "be.near", "expected, limit", `{line(expected)} within {limit}`, line(self.value))
	end

	matchers["throw"] = function(self, search)
		local finished, problem = pcall(self.value)
		local text = if type(problem) == "string" then problem else tostring(problem)
		local came = if finished then "nothing, it did not throw" else line(problem)
		if search == nil then
			check(self, not finished, "throw", "", "an error", came)
			return
		end
		local wanted = `an error with {line(search)}`
		check(self, not finished and string.find(text, search, 1, true) ~= nil, "throw", "text", wanted, came)
	end

	local chain = {}
	local scope = {} -- the matchers of `expect.extend` that count now
	local scopes = {}

	-- `about` has the `value`, whether what follows is `negated`, and the `extensions`.
	local function new(about)
		return setmetatable({ [chain] = about }, chain)
	end

	function chain.__index(self, name)
		local about = rawget(self, chain)
		if FILLERS[name] then
			return self
		elseif name == "never" then
			return new({ value = about.value, negated = not about.negated, extensions = about.extensions })
		end
		local custom = about.extensions[name]
		local matcher = matchers[name]
		if not custom and not matcher then
			error(`expect(...).{tostring(name)} is not in TestEZ, nor something that expect.extend added`, 2)
		end

		local function run(...)
			if custom then
				local result = custom(about.value, ...)
				if type(result) ~= "table" or type(result.pass) ~= "boolean" then
					error(`{name} of expect.extend must give \{ pass: boolean, message: string }, not {line(result)}`, 0)
				elseif result.pass == about.negated then
					failure.raise(tostring(result.message or "Assertion failed!"))
				end
			else
				matcher(about, ...)
			end
			-- `never` counts up to here: `expect(5).never.to.equal(6).to.equal(5)`.
			about.negated = false
			return self
		end
		-- Both `to.equal(4)` and `to:throw()` come out of roblox-ts.
		return function(...)
			if select("#", ...) > 0 and rawequal((...), self) then
				return run(select(2, ...))
			end
			return run(...)
		end
	end

	local expect = {}

	local function extend(added)
		if #scopes == 0 then
			error('Cannot call "expect.extend" from within a "describe" node: call it in a hook or a test', 0)
		end
		for name, matcher in added do
			if scope[name] ~= nil then
				error(`Cannot reassign "{name}" in expect.extend`, 0)
			elseif FILLERS[name] or name == "never" or matchers[name] then
				error(`Cannot overwrite matcher "{name}"; it already exists`, 0)
			end
			scope[name] = matcher
		end
	end

	function expect.extend(first, ...)
		if rawequal(first, expect) then
			extend(...)
		else
			extend(first)
		end
	end

	setmetatable(expect, {
		__call = function(_, value)
			return new({ value = value, negated = false, extensions = scope })
		end,
		__index = function(_, name)
			error(`expect.{tostring(name)} is not in TestEZ`, 2)
		end,
	})

	return {
		expect = expect,
		enter = function()
			table.insert(scopes, scope)
			scope = table.clone(scope)
		end,
		leave = function()
			scope = table.remove(scopes) or {}
		end,
	}
end

return { make = make }
