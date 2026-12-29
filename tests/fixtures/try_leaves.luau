-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Every way out of a `try`, its `catch` and its `finally`: the last one wins, and what comes after runs or not as in JavaScript.
local function fail(what)
	error(what, 0)
end
-- Prints what `f` gives, or the error.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, ok, if type(value) == "table" then "table" else value)
end
-- `return` in each part, with and without an error.
local function returns(from, broken)
	local _success, _left, _value = pcall(function()
		if broken then
			fail({})
		end
		if (string.find(from, "t")) ~= nil then
			return true, "try"
		end
	end)
	local _thrown
	if not _success then
		_success, _left, _value = xpcall(function()
			if (string.find(from, "c")) ~= nil then
				return true, "catch"
			end
		end, TS.keep)
		_thrown = not _success and TS.kept(_left)
	end
	print("finally runs")
	if (string.find(from, "f")) ~= nil then
		return "finally"
	end
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
	return "after"
end
for _, from in { "", "t", "c", "f", "tc", "tf", "cf", "tcf" } do
	print("returns", from, returns(from, false), returns(from, true))
end
-- An error in the `catch`: the `finally` runs, and may drop it.
show("error in catch", function()
	local _success, _error = pcall(function()
		fail("first")
	end)
	local _thrown
	if not _success then
		_success, _error = xpcall(function()
			error({
				second = true,
			})
		end, TS.keep)
		_thrown = not _success and TS.kept(_error)
	end
	print("still runs")
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end)
show("dropped error", function()
	local _success, _error = pcall(function()
		fail("first")
	end)
	if not _success then
		_success, _error = pcall(function()
			fail("second")
		end)
	end
	return "dropped"
end)
show("error in finally", function()
	local _success, _left, _value = xpcall(function()
		return true, "try"
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	error({
		last = true,
	})
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
end)
show("no catch", function()
	local _success, _error = xpcall(function()
		error({
			one = 1,
		})
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	print("cleaned")
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end)
-- `break` and `continue` out of each part.
local function loops(part, jump)
	local seen = {}
	for _, n in { 1, 2, 3 } do
		table.insert(seen, `{n}`)
		local _success, _left = pcall(function()
			if part == "try" and n == 2 then
				if jump == "break" then
					return "break"
				end
				return "continue"
			end
			if part == "catch" and n == 2 then
				fail({})
			end
			table.insert(seen, "t")
		end)
		local _thrown
		if not _success then
			_success, _left = xpcall(function()
				if jump == "break" then
					return "break"
				end
				return "continue"
			end, TS.keep)
			_thrown = not _success and TS.kept(_left)
		end
		table.insert(seen, "f")
		if part == "finally" and n == 2 then
			if jump == "break" then
				break
			else
				continue
			end
		end
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left == "break" then
			break
		elseif _left then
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
		local _success, _left, _value = pcall(function()
			if i == 1 then
				fail({})
			end
			if i == 3 then
				return true, `returned {table.concat(seen, "")}`
			end
		end)
		if not _success then
			if jump == "break" then
				break
			end
			if jump == "return" then
				return "from catch"
			end
			continue
		elseif _left then
			return _value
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
		local _success, _left, _value = pcall(function()
			local _success_1, _left_1, _value_1 = pcall(function()
				local _success_2, _left_2, _value_2 = xpcall(function()
					if way == "return" then
						return "return", table.concat(seen, "") .. "r"
					end
					if way == "break" then
						return "break"
					end
					if way == "continue" then
						return "continue"
					end
					if way == "error" then
						fail({})
					end
				end, TS.keep)
				local _thrown = not _success_2 and TS.kept(_left_2)
				table.insert(seen, `a{n}`)
				if not _success_2 then
					error(TS.rethrown(_left_2, _thrown), 0)
				elseif _left_2 == "return" then
					return "return", _value_2
				elseif _left_2 == "break" then
					return "break"
				elseif _left_2 then
					return "continue"
				end
				table.insert(seen, "in")
			end)
			if not _success_1 then
				table.insert(seen, "caught")
				if n == 2 then
					return "return", table.concat(seen, "")
				end
				fail({})
			elseif _left_1 == "return" then
				return "return", _value_1
			elseif _left_1 == "break" then
				return "break"
			elseif _left_1 then
				return "continue"
			end
			table.insert(seen, "mid")
		end)
		local _thrown
		if not _success then
			_success, _left, _value = xpcall(function()
				table.insert(seen, "outer")
			end, TS.keep)
			_thrown = not _success and TS.kept(_left)
		end
		table.insert(seen, "last")
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left == "return" then
			return _value
		elseif _left == "break" then
			break
		elseif _left then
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
		local _success, _left, _value = pcall(function()
			fail({})
		end)
		local _thrown
		if not _success then
			_success, _left, _value = xpcall(function()
				local _success_1, _left_1, _value_1 = pcall(function()
					if broken then
						fail({})
					end
					if n == 1 then
						return "continue"
					end
					if n == 2 then
						return "return", "inner try"
					end
				end)
				local _thrown_1
				if not _success_1 then
					_success_1, _left_1, _value_1 = xpcall(function()
						if n == 3 then
							return "break"
						end
					end, TS.keep)
					_thrown_1 = not _success_1 and TS.kept(_left_1)
				end
				table.insert(seen, `f{n}`)
				if not _success_1 then
					error(TS.rethrown(_left_1, _thrown_1), 0)
				elseif _left_1 == "return" then
					return "return", _value_1
				elseif _left_1 == "break" then
					return "break"
				elseif _left_1 then
					return "continue"
				end
			end, TS.keep)
			_thrown = not _success and TS.kept(_left)
		end
		do
			local _success_1 = pcall(function()
				if n == 2 and broken then
					fail({})
				end
				table.insert(seen, `g{n}`)
			end)
			if not _success_1 then
				table.insert(seen, "h")
			end
		end
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left == "return" then
			return _value
		elseif _left == "break" then
			break
		elseif _left then
			continue
		end
		table.insert(seen, `e{n}`)
	end
	return table.concat(seen, " ")
end
print("in the others", in_the_others(false), in_the_others(true))
-- What is thrown stays what it is.
show("no value", function()
	local _success, _error = pcall(function()
		error(nil)
	end)
	if not _success then
		local e = _error
		return if e == nil then "nothing" else "something"
	end
end)
show("no value goes on", function()
	local _success, _error = xpcall(function()
		error(nil)
	end, TS.keep)
	local _thrown = not _success and TS.kept(_error)
	print("cleaned")
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end)
show("false", function()
	local _success, _error = pcall(function()
		error(false)
	end)
	if not _success then
		local e = _error
		return e == false
	end
end)
show("the word that says how it left", function()
	for _, n in { 1, 2 } do
		local _success, _left, _value = pcall(function()
			if n == 2 then
				return true, "ended"
			end
			error({
				word = "return",
			})
		end)
		if not _success then
			local e = _left
			print(e.word)
		elseif _left then
			return _value
		end
	end
	return "after"
end)
show("the same table", function()
	local problem = {
		n = 1,
	}
	local _success, _error = pcall(function()
		local _success_1, _error_1 = xpcall(function()
			error(problem)
		end, TS.keep)
		local _thrown = not _success_1 and TS.kept(_error_1)
		problem.n += 1
		if not _success_1 then
			error(TS.rethrown(_error_1, _thrown), 0)
		end
	end)
	if not _success then
		local e = _error
		return e == problem and problem.n
	end
end)
-- `return` of nothing, of `false` and of `undefined`.
local function nothing(way)
	local _success, _left, _value = pcall(function()
		if way == 0 then
			return true
		end
		if way == 1 then
			return true, false
		end
		if way == 2 then
			return true
		end
		if way == 3 then
			return true, 0
		end
	end)
	if _success and _left then
		return _value
	end
	return "after"
end
for _, way in { 0, 1, 2, 3, 4 } do
	print("nothing", way, nothing(way))
end
local function just_leaves(early)
	local _success, _left = xpcall(function()
		if early then
			return true
		end
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	print("on the way")
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return nil
	end
	print("to the end")
end
just_leaves(true)
just_leaves(false)
-- Several values.
local function tuples(way)
	local _success, _left, _value = pcall(function()
		if way == 0 then
			return true, table.pack(pair(1))
		end
		if way == 1 then
			return true, table.pack(nil, "two", nil)
		end
		if way == 2 then
			fail({})
		end
	end)
	local _thrown
	if not _success then
		_success, _left, _value = xpcall(function()
			return true, table.pack(3)
		end, TS.keep)
		_thrown = not _success and TS.kept(_left)
	end
	print("tuple")
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
	return nil, nil, true
end
for _, way in { 0, 1, 2, 3 } do
	local a, b, c = tuples(way)
	print("tuples", way, a, b, c)
end
local function passes(f)
	local _success, _left, _value = pcall(function()
		local _success_1, _left_1, _value_1 = xpcall(function()
			return true, table.pack(f())
		end, TS.keep)
		local _thrown = not _success_1 and TS.kept(_left_1)
		print("passes")
		if not _success_1 then
			error(TS.rethrown(_left_1, _thrown), 0)
		elseif _left_1 then
			return true, _value_1
		end
	end)
	if not _success then
		return unpack(fail({}))
	elseif _left then
		return unpack(_value, 1, _value.n)
	end
end
local first, second = passes(function()
	return pair(5)
end)
print("passed", first, second)
-- The name of the error, and names that the parts share with what is around.
show("names", function()
	local name = "outside"
	local _success, _error = pcall(function()
		local name = "try"
		print(name)
		fail("e")
	end)
	local _thrown
	if not _success then
		_success, _error = xpcall(function(e)
			local name = "catch"
			e = name
			print(e)
		end, TS.keep, _error)
		_thrown = not _success and TS.kept(_error)
	end
	do
		local name = "finally"
		print(name)
	end
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
	return name
end)
show("a finally that ends", function()
	local kept = "kept"
	local _success, _error = pcall(function()
		fail({})
	end)
	do
		local inner = kept
		return inner
		-- and a comment
	end
end)
-- In a `switch`, which is a loop in Luau.
local function switches(n)
	local seen = {}
	for _, m in { n, n + 1 } do
		local _continue = false
		repeat
			local _fallthrough = false
			if m == 1 then
				local _success, _left = xpcall(function()
					return true
				end, TS.keep)
				local _thrown = not _success and TS.kept(_left)
				table.insert(seen, 1)
				if not _success then
					error(TS.rethrown(_left, _thrown), 0)
				elseif _left then
					break
				end
				_fallthrough = true
			end
			if _fallthrough or m == 2 then
				local _success, _left = pcall(function()
					local _exp = m + 1
					if _exp == 3 then
						return true
					end
				end)
				if _success and _left then
					_continue = true
					break
				end
				table.insert(seen, -1)
			end
			local _success = pcall(function()
				fail({})
			end)
			if not _success then
				if m == 4 then
					_continue = true
					break
				end
				break
			end
		until true
		if _continue then
			continue
		end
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
		local _success, _left, _value = pcall(function()
			if broken then
				fail({})
			end
			return true, self.held
		end)
		local _thrown
		if not _success then
			_success, _left, _value = xpcall(function()
				self.held += 1
				return true, -self.held
			end, TS.keep)
			_thrown = not _success and TS.kept(_left)
		end
		self.held += 10
		if not _success then
			error(TS.rethrown(_left, _thrown), 0)
		elseif _left then
			return _value
		end
	end
end
local box = Box.new()
print("this", box:take(false), box:take(true), box.held)
local function steps()
	return TS.generator(function()
		local _success, _error = pcall(function()
			coroutine.yield(1)
			coroutine.yield(fail({}))
		end)
		local _thrown
		if not _success then
			_success, _error = xpcall(function()
				coroutine.yield(2)
			end, TS.keep)
			_thrown = not _success and TS.kept(_error)
		end
		coroutine.yield(3)
		if not _success then
			error(TS.rethrown(_error, _thrown), 0)
		end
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
			local _success, _left = xpcall(function()
				table.insert(reads, function()
					return i
				end)
				if i == 1 then
					return true
				end
				i += 0
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			table.insert(calls, `{i}`)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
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
	local _success, _left, _value = pcall(function()
		local n = TS.await(TS.Promise.resolve(1))
		if broken then
			TS.await(TS.Promise.reject({}))
		end
		return true, n
	end)
	local _thrown
	if not _success then
		_success, _left, _value = xpcall(function()
			return true, TS.await(TS.Promise.resolve(2))
		end, TS.keep)
		_thrown = not _success and TS.kept(_left)
	end
	TS.await(TS.Promise.resolve())
	table.insert(calls, "waited")
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
end)
local waited = TS.async(function()
	return `{TS.await(waits(false))} {TS.await(waits(true))} {table.concat(calls, " ")}`
end)
return {
	waited = waited,
}
