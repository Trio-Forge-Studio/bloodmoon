-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Every way out of a `try`, its `catch` and its `finally`: the last one wins, and what comes after runs or not as in JavaScript.
local function fail(what)
	error(what)
end
-- Prints what `f` gives, or the error.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, ok, if type(value) == "table" then "table" else value)
end
-- `return` in each part, with and without an error.
local function returns(from, broken)
	local _exitType, _returns = TS.try(function()
		if broken then
			fail({})
		end
		if (string.find(from, "t")) ~= nil then
			return TS.TRY_RETURN, table.pack("try")
		end
	end, function()
		if (string.find(from, "c")) ~= nil then
			return TS.TRY_RETURN, table.pack("catch")
		end
	end, function()
		print("finally runs")
		if (string.find(from, "f")) ~= nil then
			return TS.TRY_RETURN, table.pack("finally")
		end
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return "after"
end
for _, from in { "", "t", "c", "f", "tc", "tf", "cf", "tcf" } do
	print("returns", from, returns(from, false), returns(from, true))
end
-- An error in the `catch`: the `finally` runs, and may drop it.
show("error in catch", function()
	TS.try(function()
		fail("first")
	end, function()
		error({
			second = true,
		})
	end, function()
		print("still runs")
	end)
end)
show("dropped error", function()
	local _exitType, _returns = TS.try(function()
		fail("first")
	end, function()
		fail("second")
	end, function()
		return TS.TRY_RETURN, table.pack("dropped")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("error in finally", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack("try")
	end, nil, function()
		error({
			last = true,
		})
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("no catch", function()
	TS.try(function()
		error({
			one = 1,
		})
	end, nil, function()
		print("cleaned")
	end)
end)
-- `break` and `continue` out of each part.
local function loops(part, jump)
	local seen = {}
	for _, n in { 1, 2, 3 } do
		table.insert(seen, `{n}`)
		local _exitType, _returns = TS.try(function()
			if part == "try" and n == 2 then
				if jump == "break" then
					return TS.TRY_BREAK
				end
				return TS.TRY_CONTINUE
			end
			if part == "catch" and n == 2 then
				fail({})
			end
			table.insert(seen, "t")
		end, function()
			if jump == "break" then
				return TS.TRY_BREAK
			end
			return TS.TRY_CONTINUE
		end, function()
			table.insert(seen, "f")
			if part == "finally" and n == 2 then
				if jump == "break" then
					return TS.TRY_BREAK
				else
					return TS.TRY_CONTINUE
				end
			end
		end)
		if _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
		table.insert(seen, "a")
	end
	return table.concat(seen, "")
end
for _, part in { "try", "catch", "finally" } do
	print("loops", part, loops(part, "break"), loops(part, "continue"))
end
local function only_catch(jump)
	local seen = {}
	for i = 0, 3 do
		local _exitType, _returns = TS.try(function()
			if i == 1 then
				fail({})
			end
			if i == 3 then
				return TS.TRY_RETURN, table.pack(`returned {table.concat(seen, "")}`)
			end
		end, function()
			if jump == "break" then
				return TS.TRY_BREAK
			end
			if jump == "return" then
				return TS.TRY_RETURN, table.pack("from catch")
			end
			return TS.TRY_CONTINUE
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
		table.insert(seen, i)
	end
	return table.concat(seen, "")
end
print("only catch", only_catch("break"), only_catch("return"), only_catch("continue"))
-- A `try` in a `try`: each way goes through all of them.
local function deep(way)
	local seen = {}
	for _, n in { 1, 2 } do
		local _exitType, _returns = TS.try(function()
			local _exitType_1, _returns_1 = TS.try(function()
				local _exitType_2, _returns_2 = TS.try(function()
					if way == "return" then
						return TS.TRY_RETURN, table.pack(table.concat(seen, "") .. "r")
					end
					if way == "break" then
						return TS.TRY_BREAK
					end
					if way == "continue" then
						return TS.TRY_CONTINUE
					end
					if way == "error" then
						fail({})
					end
				end, nil, function()
					table.insert(seen, `a{n}`)
				end)
				if _exitType_2 then
					return _exitType_2, _returns_2
				end
				table.insert(seen, "in")
			end, function()
				table.insert(seen, "caught")
				if n == 2 then
					return TS.TRY_RETURN, table.pack(table.concat(seen, ""))
				end
				fail({})
			end)
			if _exitType_1 then
				return _exitType_1, _returns_1
			end
			table.insert(seen, "mid")
		end, function()
			table.insert(seen, "outer")
		end, function()
			table.insert(seen, "last")
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
		table.insert(seen, "end")
	end
	return table.concat(seen, " ")
end
for _, way in { "return", "break", "continue", "error", "none" } do
	print("deep", way, deep(way))
end
-- In a `catch` that stands as it is, and in a `finally`.
local function in_the_others(broken)
	local seen = {}
	for _, n in { 1, 2, 3 } do
		local _exitType, _returns = TS.try(function()
			fail({})
		end, function()
			local _exitType_1, _returns_1 = TS.try(function()
				if broken then
					fail({})
				end
				if n == 1 then
					return TS.TRY_CONTINUE
				end
				if n == 2 then
					return TS.TRY_RETURN, table.pack("inner try")
				end
			end, function()
				if n == 3 then
					return TS.TRY_BREAK
				end
			end, function()
				table.insert(seen, `f{n}`)
			end)
			if _exitType_1 then
				return _exitType_1, _returns_1
			end
		end, function()
			TS.try(function()
				if n == 2 and broken then
					fail({})
				end
				table.insert(seen, `g{n}`)
			end, function()
				table.insert(seen, "h")
			end)
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
		table.insert(seen, `e{n}`)
	end
	return table.concat(seen, " ")
end
print("in the others", in_the_others(false), in_the_others(true))
-- What is thrown stays what it is.
show("no value", function()
	local _exitType, _returns = TS.try(function()
		error(nil)
	end, function(e)
		return TS.TRY_RETURN, table.pack(if e == nil then "nothing" else "something")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("no value goes on", function()
	TS.try(function()
		error(nil)
	end, nil, function()
		print("cleaned")
	end)
end)
show("false", function()
	local _exitType, _returns = TS.try(function()
		error(false)
	end, function(e)
		return TS.TRY_RETURN, table.pack(e == false)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("the word that says how it left", function()
	for _, n in { 1, 2 } do
		local _exitType, _returns = TS.try(function()
			if n == 2 then
				return TS.TRY_RETURN, table.pack("ended")
			end
			error({
				word = "return",
			})
		end, function(e)
			print(e.word)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	return "after"
end)
show("the same table", function()
	local problem = {
		n = 1,
	}
	local _exitType, _returns = TS.try(function()
		TS.try(function()
			error(problem)
		end, nil, function()
			problem.n += 1
		end)
	end, function(e)
		return TS.TRY_RETURN, table.pack(e == problem and problem.n)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
-- `return` of nothing, of `false` and of `undefined`.
local function nothing(way)
	local _exitType, _returns = TS.try(function()
		if way == 0 then
			return TS.TRY_RETURN, table.pack(nil)
		end
		if way == 1 then
			return TS.TRY_RETURN, table.pack(false)
		end
		if way == 2 then
			return TS.TRY_RETURN, table.pack(nil)
		end
		if way == 3 then
			return TS.TRY_RETURN, table.pack(0)
		end
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return "after"
end
for _, way in { 0, 1, 2, 3, 4 } do
	print("nothing", way, nothing(way))
end
local function just_leaves(early)
	local _exitType, _returns = TS.try(function()
		if early then
			return TS.TRY_RETURN, table.pack(nil)
		end
	end, nil, function()
		print("on the way")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	print("to the end")
end
just_leaves(true)
just_leaves(false)
-- Several values.
local function tuples(way)
	local _exitType, _returns = TS.try(function()
		if way == 0 then
			return TS.TRY_RETURN, table.pack(pair(1))
		end
		if way == 1 then
			return TS.TRY_RETURN, table.pack(nil, "two", nil)
		end
		if way == 2 then
			fail({})
		end
	end, function()
		return TS.TRY_RETURN, table.pack(3)
	end, function()
		print("tuple")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return nil, nil, true
end
for _, way in { 0, 1, 2, 3 } do
	local a, b, c = tuples(way)
	print("tuples", way, a, b, c)
end
local function passes(f)
	local _exitType, _returns = TS.try(function()
		local _exitType_1, _returns_1 = TS.try(function()
			return TS.TRY_RETURN, table.pack(f())
		end, nil, function()
			print("passes")
		end)
		if _exitType_1 then
			return _exitType_1, _returns_1
		end
	end, function()
		return TS.TRY_RETURN, table.pack(unpack(fail({})))
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local first, second = passes(function()
	return pair(5)
end)
print("passed", first, second)
-- The name of the error, and names that the parts share with what is around.
show("names", function()
	local name = "outside"
	TS.try(function()
		local name = "try"
		print(name)
		fail("e")
	end, function(e)
		local name = "catch"
		e = name
		print(e)
	end, function()
		local name = "finally"
		print(name)
	end)
	return name
end)
show("a finally that ends", function()
	local kept = "kept"
	local _exitType, _returns = TS.try(function()
		fail({})
	end, nil, function()
		local inner = kept
		return TS.TRY_RETURN, table.pack(inner)
		-- and a comment
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
-- In a `switch`, which is a loop in Luau.
local function switches(n)
	local seen = {}
	for _, m in { n, n + 1 } do
		repeat
			local _fallthrough = false
			if m == 1 then
				local _exitType, _returns = TS.try(function()
					return TS.TRY_BREAK
				end, nil, function()
					table.insert(seen, 1)
				end)
				if _exitType then
					break
				end
				_fallthrough = true
			end
			if _fallthrough or m == 2 then
				TS.try(function()
					local _exp = m + 1
					repeat
						if _exp == 3 then
							continue
						end
					until true
				end, function() end)
				table.insert(seen, -1)
			end
			local _exitType, _returns = TS.try(function()
				fail({})
			end, function()
				if m == 4 then
					return TS.TRY_CONTINUE
				end
				return TS.TRY_BREAK
			end)
			if _exitType == TS.TRY_BREAK then
				break
			elseif _exitType then
				continue
			end
		until true
		table.insert(seen, m)
	end
	return table.concat(seen, " ")
end
print("switches", switches(1), switches(3))
-- `this`, a generator, and a loop whose variable a function keeps.
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor()
		self.held = 1
	end
	function Box:take(broken)
		local _exitType, _returns = TS.try(function()
			if broken then
				fail({})
			end
			return TS.TRY_RETURN, table.pack(self.held)
		end, function()
			self.held += 1
			return TS.TRY_RETURN, table.pack(-self.held)
		end, function()
			self.held += 10
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
end
local box = Box.new()
print("this", box:take(false), box:take(true), box.held)
local function steps()
	return TS.generator(function()
		TS.try(function()
			coroutine.yield(1)
			coroutine.yield(fail({}))
		end, function()
			coroutine.yield(2)
		end, function()
			coroutine.yield(3)
		end)
		return 4
	end)
end
local walk = steps()
print("steps", walk.next().value, walk.next().value, walk.next().value, walk.next().value, walk.next().done)
local function kept()
	local reads = {}
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			local _exitType, _returns = TS.try(function()
				table.insert(reads, function()
					return i
				end)
				if i == 1 then
					return TS.TRY_CONTINUE
				end
				i += 0
			end, nil, function()
				table.insert(calls, `{i}`)
			end)
			if _exitType then
				_i = i
				continue
			end
			_i = i
		end
	end
	local _arg0 = function(read)
		return read()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#reads)
	for _k, _v in reads do
		_newValue[_k] = _arg0(_v, _k - 1, reads)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, " ")
end
print("kept", kept(), table.concat(calls, " "))
-- It waits in the middle.
local waits = TS.async(function(broken)
	local _exitType, _returns = TS.try(function()
		local n = TS.await(TS.Promise.resolve(1))
		if broken then
			TS.await(TS.Promise.reject({}))
		end
		return TS.TRY_RETURN, table.pack(n)
	end, function()
		return TS.TRY_RETURN, table.pack(TS.await(TS.Promise.resolve(2)))
	end, function()
		TS.await(TS.Promise.resolve())
		table.insert(calls, "waited")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
local waited = TS.async(function()
	return `{TS.await(waits(false))} {TS.await(waits(true))} {table.concat(calls, " ")}`
end)
return {
	waited = waited,
}
