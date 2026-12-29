-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- A `return` in a `try` that gives a function: the caller gets it, whatever the function is written as.
-- Prints what `f` gives. If that is a function, what it gives, and so on.
local function show(name, f)
	local given = f()
	while type(given) == "function" do
		given = given()
	end
	print(name, given)
end
local function later(n)
	local _success, _left, _value = pcall(function()
		if n < 0 then
			fails()
		end
		return true, function()
			return n
		end
	end)
	if not _success then
		return function()
			return -1
		end
	elseif _left then
		return _value
	end
end
show("try", function()
	return later(1)
end)
show("its catch", function()
	return later(-2)
end)
local function caught(n)
	local _success, _left, _value = pcall(function()
		if n > 1 then
			fails()
		end
		return true, function()
			return n
		end
	end)
	if not _success then
		local e = _left
		return function()
			return `{n} {e}`
		end
	elseif _left then
		return _value
	end
end
show("no catch", function()
	return caught(1)
end)
show("catch", function()
	return caught(2)
end)
local function last(wins)
	local _success, _left, _value = xpcall(function()
		return true, function()
			return "try"
		end
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	if wins then
		return function()
			return "finally"
		end
	end
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
end
show("finally", function()
	return last(true)
end)
show("not finally", function()
	return last(false)
end)
show("before finally", function()
	local _success, _left, _value = xpcall(function()
		return true, function()
			return "kept"
		end
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	print("cleaned")
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
end)
show("function", function()
	local _success, _left, _value = pcall(function()
		return true, function()
			return num()
		end
	end)
	if _success and _left then
		return _value
	end
	return "after"
end)
show("arguments", function()
	local _success, _left, _value = pcall(function()
		return true, function(a, ...)
			if a == nil then
				a = 1
			end
			local rest = { ... }
			return a + #rest
		end
	end)
	if _success and _left then
		return _value
	end
end)
show("parentheses", function()
	local _success, _left, _value = pcall(function()
		return true, function()
			return 3
		end
	end)
	if _success and _left then
		return _value
	end
end)
show("as", function()
	local _success, _left, _value = pcall(function()
		return true, function()
			return 4
		end
	end)
	if _success and _left then
		return _value
	end
end)
show("satisfies", function()
	local _success, _left, _value = pcall(function()
		return true, function()
			return 5
		end
	end)
	if _success and _left then
		return _value
	end
end)
show("not null", function()
	local _success, _left, _value = pcall(function()
		return true, function()
			return 6
		end
	end)
	if _success and _left then
		return _value
	end
end)
show("one of two", function()
	local _success, _left, _value = pcall(function()
		return true, if num() > 100 then function()
			return 7
		end else function()
			return 8
		end
	end)
	if _success and _left then
		return _value
	end
end)
show("in an object", function()
	local _success, _left, _value = pcall(function()
		return true, ({
			f = function()
				return 9
			end,
		}).f
	end)
	if _success and _left then
		return _value
	end
end)
-- The `return` belongs to the inner function, which is in no `try`.
show("inside", function()
	pcall(function()
		local inner = function()
			return function()
				return 10
			end
		end
		print(inner()())
	end)
	return "after"
end)
-- Here both are in one.
local function twice(inner)
	local _success, _left, _value = pcall(function()
		return true, function()
			local _success_1, _left_1, _value_1 = pcall(function()
				if inner then
					return true, function()
						return 11
					end
				end
			end)
			if _success_1 and _left_1 then
				return _value_1
			end
			return "after the inner one"
		end
	end)
	if _success and _left then
		return _value
	end
end
show("twice", function()
	return twice(true)
end)
show("once", function()
	return twice(false)
end)
show("nested", function()
	local _success, _left, _value = xpcall(function()
		local _success_1 = pcall(function()
			if num() > 0 then
				fails()
			end
		end)
		if not _success_1 then
			return true, function()
				return 12
			end
		end
		print("not here")
	end, TS.keep)
	local _thrown = not _success and TS.kept(_left)
	print("outer")
	if not _success then
		error(TS.rethrown(_left, _thrown), 0)
	elseif _left then
		return _value
	end
	return "after"
end)
-- Beside a `break` and a `continue`, which ask for something else.
local function find(wanted)
	for _, x in { 1, 2, 3, 4 } do
		local _success, _left, _value = pcall(function()
			if wanted < 0 then
				fails()
			end
			if x < wanted then
				return "continue"
			end
			if x > 3 then
				return "break"
			end
			return "return", function()
				return x
			end
		end)
		if not _success then
			return function()
				return 0
			end
		elseif _left == "return" then
			return _value
		elseif _left == "break" then
			break
		elseif _left then
			continue
		end
	end
	return function()
		return "none"
	end
end
show("first", function()
	return find(1)
end)
show("third", function()
	return find(3)
end)
show("fourth", function()
	return find(4)
end)
show("failed", function()
	return find(-1)
end)
show("while", function()
	while true do
		local _success, _left, _value = pcall(function()
			local _exp = num() > 0
			repeat
				if _exp == true then
					return "return", function()
						return 13
					end
				end
			until true
			return "break"
		end)
		if _success then
			if _left == "return" then
				return _value
			elseif _left then
				break
			end
		end
	end
	return "after"
end)
local Maker
do
	Maker = setmetatable({}, {
		__tostring = function()
			return "Maker"
		end,
	})
	Maker.__index = Maker
	function Maker.new(...)
		local self = setmetatable({}, Maker)
		return self:constructor(...) or self
	end
	function Maker:constructor(n)
		self.n = n
	end
	function Maker:make()
		local _success, _left, _value = pcall(function()
			if self.n < 0 then
				fails()
			end
			return true, function()
				return self.n
			end
		end)
		if not _success then
			return function()
				return 0
			end
		elseif _left then
			return _value
		end
	end
	function Maker:of(n)
		local _success, _left, _value = pcall(function()
			return true, function()
				return Maker.new(n):make()()
			end
		end)
		if _success and _left then
			return _value
		end
	end
end
show("method", function()
	return Maker.new(14):make()
end)
show("its catch", function()
	return Maker.new(-14):make()
end)
show("static", function()
	return Maker:of(15)
end)
local function each(n)
	return TS.generator(function()
		local _success, _left, _value = pcall(function()
			coroutine.yield(16)
			if n < 0 then
				fails()
			end
			return true, function()
				return 17
			end
		end)
		if not _success then
			return function()
				return 0
			end
		elseif _left then
			return _value
		end
	end)
end
for _, n in { 1, -1 } do
	local steps = each(n)
	print(steps.next().value)
	show("generator", function()
		return steps.next().value
	end)
end
local function pick(first)
	local _success, _left, _value = pcall(function()
		if first then
			return true, function()
				return 18
			end
		end
		return true, 19
	end)
	if not _success then
		return nil
	elseif _left then
		return _value
	end
end
show("one of the two", function()
	return pick(true)
end)
show("the other", function()
	return pick(false)
end)
-- A function in parentheses, and a class.
local function kinds(flag, broken)
	local _success, _left, _value = pcall(function()
		if broken then
			fails()
		end
		if flag then
			return true, function()
				return flag
			end
		end
		return true, function()
			return "not"
		end
	end)
	if not _success then
		local _class
		do
			_class = setmetatable({}, {
				__tostring = function()
					return "Anonymous"
				end,
			})
			_class.__index = _class
			function _class.new(...)
				local self = setmetatable({}, _class)
				return self:constructor(...) or self
			end
			function _class:constructor()
				self.value = 1
			end
		end
		return _class
	elseif _left then
		return _value
	end
end
show("flag", function()
	return kinds(true, false)
end)
show("no flag", function()
	return kinds(false, false)
end)
print("class", (kinds(true, true)).new().value)
local waits = TS.async(function(n)
	local _success, _left, _value = pcall(function()
		if n < 0 then
			fails()
		end
		return true, function()
			return 20
		end
	end)
	if not _success then
		return function()
			return 0
		end
	elseif _left then
		return _value
	end
end)
local waited = TS.async(function(n)
	local given = TS.await(waits(n))
	return given()
end)
return {
	waited = waited,
}
