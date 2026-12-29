-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What `prefer-optional-chain` makes of this file is `optional_chain_links.ts`, and both must print the same.
local made = 0
local inner
inner = function(name, isDeep)
	return {
		name = name,
		deep = if isDeep then {
			word = `{name}!`,
		} else nil,
		say = function(self, more)
			print(`say {self.name} {more}`)
			return `{self.name}{more}`
		end,
		find = function(self, key)
			made += 1
			print(`find {key} in {self.name}`)
			return if key == "none" then nil else inner(key, true)
		end,
		nothing = function(self)
			print(`nothing of {self.name}`)
		end,
	}
end
local outer = function(isFull)
	return {
		inner = if isFull then inner("full", true) else nil,
		sure = inner("sure", isFull),
		hook = if isFull then function(n)
			return `hook {n}`
		end else nil,
		method = if isFull then function(self, more)
			return `method {self.sure.name} {more}`
		end else nil,
		pair = function()
			return 1, "two"
		end,
		list = if isFull then { inner("first", false), nil } else nil,
		count = function()
			return 0
		end,
	}
end
local show = function(what, value)
	return print(what, if value == nil then "nothing" else `{typeof(value)} {if type(value) == "table" then "" else value}`)
end
local step = function(text)
	print(`step {text}`)
	return text
end
local function returnedName(a)
	return a and a.inner and a.inner.deep and a.inner.deep.word
end
local function returnedNothing(a)
	return a and a.sure:nothing()
end
local function values(which)
	local a = if which == 0 then nil else outer(which == 2)
	show("member", a and a.sure.name)
	show("three", a and a.inner and a.inner.deep)
	show("returned", returnedName(a))
	show("not", not a or not a.inner)
	show("not three", not a or not a.inner or not a.inner.deep)
	show("compared", a ~= nil and a.inner ~= nil)
	show("compared three", a ~= nil and a.inner ~= nil and a.inner.deep ~= nil)
	show("compared or", a == nil or a.inner == nil)
	show("index", a and a.list and a.list[1])
	show("index gone", a and a.list and a.list[2])
	show("number", a and a:count())
end
local function calls(which)
	local a = if which == 0 then nil else outer(which == 2)
	show("method", a and a.method and a:method("x"))
	show("hook", a and a.hook and a.hook(1))
	show("order", a and a.inner and a.inner:say(step("argument")))
	show("found", a and a.inner and a.inner:find(step("none")))
	local _ = a and a.inner and a.inner:say(step("statement"))
	local tuple = a and { a:pair() }
	show("tuple", tuple and tuple[2])
	show("tuple itself", a and { a:pair() })
	local _1 = a and { a:pair() }
	if a and { a:pair() } then
		print("tuple as a condition")
	end
	show("nothing returned", returnedNothing(a))
	print(a and a.sure:nothing())
	print(`made {made}`)
end
local function conditions(which)
	local a = if which == 0 then nil else outer(which == 2)
	if a ~= nil and a.inner then
		print("if")
	end
	if a and a.inner ~= nil then
		print("if compared")
	end
	if not (a ~= nil and a.inner) then
		print("if not")
	end
	if which > 0 and (a ~= nil and a.inner) then
		print("behind and")
	end
	if which > 5 or (a and a.inner ~= nil) then
		print("behind or")
	end
	local _value = a and a:count()
	if _value ~= 0 and _value == _value and _value then
		print("a count that is 0")
	end
	show("choice", if a ~= nil and a.inner then 1 else 2)
	show("not not", not not (a ~= nil and a.inner and a.inner.deep))
	local turns = 0
	while a ~= nil and a.inner and turns < 2 do
		turns += 1
	end
	while a and a.inner ~= nil and turns < 4 do
		turns += 1
	end
	repeat
		do
			turns += 1
		end
	until not (a ~= nil and a.inner and turns < 6)
	show("turns", turns)
end
return {
	values = values,
	calls = calls,
	conditions = conditions,
}
