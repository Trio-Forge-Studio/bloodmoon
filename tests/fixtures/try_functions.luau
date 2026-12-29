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
	local _exitType, _returns = TS.try(function()
		if n < 0 then
			fails()
		end
		return TS.TRY_RETURN, table.pack(function()
			return n
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(function()
			return -1
		end)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
show("try", function()
	return later(1)
end)
show("its catch", function()
	return later(-2)
end)
local function caught(n)
	local _exitType, _returns = TS.try(function()
		if n > 1 then
			fails()
		end
		return TS.TRY_RETURN, table.pack(function()
			return n
		end)
	end, function(e)
		return TS.TRY_RETURN, table.pack(function()
			return `{n} {e}`
		end)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
show("no catch", function()
	return caught(1)
end)
show("catch", function()
	return caught(2)
end)
local function last(wins)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return "try"
		end)
	end, nil, function()
		if wins then
			return TS.TRY_RETURN, table.pack(function()
				return "finally"
			end)
		end
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
show("finally", function()
	return last(true)
end)
show("not finally", function()
	return last(false)
end)
show("before finally", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return "kept"
		end)
	end, nil, function()
		print("cleaned")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("function", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return num()
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return "after"
end)
show("arguments", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function(a, ...)
			if a == nil then
				a = 1
			end
			local rest = { ... }
			return a + #rest
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("parentheses", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return 3
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("as", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return 4
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("satisfies", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return 5
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("not null", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			return 6
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("one of two", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(if num() > 100 then function()
			return 7
		end else function()
			return 8
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
show("in an object", function()
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(({
			f = function()
				return 9
			end,
		}).f)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
-- The `return` belongs to the inner function, which is in no `try`.
show("inside", function()
	TS.try(function()
		local inner = function()
			return function()
				return 10
			end
		end
		print(inner()())
	end, function() end)
	return "after"
end)
-- Here both are in one.
local function twice(inner)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(function()
			local _exitType_1, _returns_1 = TS.try(function()
				if inner then
					return TS.TRY_RETURN, table.pack(function()
						return 11
					end)
				end
			end, function() end)
			if _exitType_1 then
				return unpack(_returns_1, 1, _returns_1.n)
			end
			return "after the inner one"
		end)
	end, function() end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
show("twice", function()
	return twice(true)
end)
show("once", function()
	return twice(false)
end)
show("nested", function()
	local _exitType, _returns = TS.try(function()
		local _exitType_1, _returns_1 = TS.try(function()
			fails()
		end, function()
			return TS.TRY_RETURN, table.pack(function()
				return 12
			end)
		end)
		if _exitType_1 then
			return _exitType_1, _returns_1
		end
		print("not here")
	end, nil, function()
		print("outer")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return "after"
end)
-- Beside a `break` and a `continue`, which ask for something else.
local function find(wanted)
	for _, x in { 1, 2, 3, 4 } do
		local _exitType, _returns = TS.try(function()
			if wanted < 0 then
				fails()
			end
			if x < wanted then
				return TS.TRY_CONTINUE
			end
			if x > 3 then
				return TS.TRY_BREAK
			end
			return TS.TRY_RETURN, table.pack(function()
				return x
			end)
		end, function()
			return TS.TRY_RETURN, table.pack(function()
				return 0
			end)
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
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
		local _exitType, _returns = TS.try(function()
			local _exp = num() > 0
			repeat
				if _exp == true then
					return TS.TRY_RETURN, table.pack(function()
						return 13
					end)
				end
			until true
			return TS.TRY_BREAK
		end, function() end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType then
			break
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
		local _exitType, _returns = TS.try(function()
			if self.n < 0 then
				fails()
			end
			return TS.TRY_RETURN, table.pack(function()
				return self.n
			end)
		end, function()
			return TS.TRY_RETURN, table.pack(function()
				return 0
			end)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	function Maker:of(n)
		local _exitType, _returns = TS.try(function()
			return TS.TRY_RETURN, table.pack(function()
				return Maker.new(n):make()()
			end)
		end, function() end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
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
		local _exitType, _returns = TS.try(function()
			coroutine.yield(16)
			if n < 0 then
				fails()
			end
			return TS.TRY_RETURN, table.pack(function()
				return 17
			end)
		end, function()
			return TS.TRY_RETURN, table.pack(function()
				return 0
			end)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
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
	local _exitType, _returns = TS.try(function()
		if first then
			return TS.TRY_RETURN, table.pack(function()
				return 18
			end)
		end
		return TS.TRY_RETURN, table.pack(19)
	end, function()
		return TS.TRY_RETURN, table.pack(nil)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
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
	local _exitType, _returns = TS.try(function()
		if broken then
			fails()
		end
		if flag then
			return TS.TRY_RETURN, table.pack(function()
				return flag
			end)
		end
		return TS.TRY_RETURN, table.pack(function()
			return "not"
		end)
	end, function()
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
		return TS.TRY_RETURN, table.pack(_class)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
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
	local _exitType, _returns = TS.try(function()
		if n < 0 then
			fails()
		end
		return TS.TRY_RETURN, table.pack(function()
			return 20
		end)
	end, function()
		return TS.TRY_RETURN, table.pack(function()
			return 0
		end)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
local waited = TS.async(function(n)
	local given = TS.await(waits(n))
	return given()
end)
return {
	waited = waited,
}
