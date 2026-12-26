-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What `prefer-optional-chain` makes of `optional_chain_checks.ts`, and both must print the same.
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
	local _result = a
	if _result ~= nil then
		_result = _result.inner
		if _result ~= nil then
			_result = _result.deep
			if _result ~= nil then
				_result = _result.word
			end
		end
	end
	return _result
end
local function returnedNothing(a)
	local _result = a
	if _result ~= nil then
		_result = _result.sure:nothing()
	end
	return _result
end
local function values(which)
	local a = if which == 0 then nil else outer(which == 2)
	local _result = a
	if _result ~= nil then
		_result = _result.sure.name
	end
	show("member", _result)
	local _result_1 = a
	if _result_1 ~= nil then
		_result_1 = _result_1.inner
		if _result_1 ~= nil then
			_result_1 = _result_1.deep
		end
	end
	show("three", _result_1)
	show("returned", returnedName(a))
	local _result_2 = a
	if _result_2 ~= nil then
		_result_2 = _result_2.inner
	end
	show("not", not _result_2)
	local _result_3 = a
	if _result_3 ~= nil then
		_result_3 = _result_3.inner
		if _result_3 ~= nil then
			_result_3 = _result_3.deep
		end
	end
	show("not three", not _result_3)
	local _result_4 = a
	if _result_4 ~= nil then
		_result_4 = _result_4.inner
	end
	show("compared", _result_4 ~= nil)
	local _result_5 = a
	if _result_5 ~= nil then
		_result_5 = _result_5.inner
		if _result_5 ~= nil then
			_result_5 = _result_5.deep
		end
	end
	show("compared three", _result_5 ~= nil)
	local _result_6 = a
	if _result_6 ~= nil then
		_result_6 = _result_6.inner
	end
	show("compared or", _result_6 == nil)
	local _result_7 = a
	if _result_7 ~= nil then
		_result_7 = _result_7.list
		if _result_7 ~= nil then
			_result_7 = _result_7[1]
		end
	end
	show("index", _result_7)
	local _result_8 = a
	if _result_8 ~= nil then
		_result_8 = _result_8.list
		if _result_8 ~= nil then
			_result_8 = _result_8[2]
		end
	end
	show("index gone", _result_8)
	local _result_9 = a
	if _result_9 ~= nil then
		_result_9 = _result_9:count()
	end
	show("number", _result_9)
end
local function calls(which)
	local a = if which == 0 then nil else outer(which == 2)
	local _self = a
	local _result = _self
	if _result ~= nil then
		_result = _result.method
		if _result ~= nil then
			_result = _result(_self, "x")
		end
	end
	show("method", _result)
	local _result_1 = a
	if _result_1 ~= nil then
		_result_1 = _result_1.hook
		if _result_1 ~= nil then
			_result_1 = _result_1(1)
		end
	end
	show("hook", _result_1)
	local _result_2 = a
	if _result_2 ~= nil then
		_result_2 = _result_2.inner
		if _result_2 ~= nil then
			_result_2 = _result_2:say(step("argument"))
		end
	end
	show("order", _result_2)
	local _result_3 = a
	if _result_3 ~= nil then
		_result_3 = _result_3.inner
		if _result_3 ~= nil then
			_result_3 = _result_3:find(step("none"))
		end
	end
	show("found", _result_3)
	local _result_4 = a
	if _result_4 ~= nil then
		_result_4 = _result_4.inner
		if _result_4 ~= nil then
			_result_4:say(step("statement"))
		end
	end
	local _tuple = a
	if _tuple ~= nil then
		_tuple = { _tuple:pair() }
	end
	local tuple = _tuple
	local _result_5 = tuple
	if _result_5 ~= nil then
		_result_5 = _result_5[2]
	end
	show("tuple", _result_5)
	local _result_6 = a
	if _result_6 ~= nil then
		_result_6 = { _result_6:pair() }
	end
	show("tuple itself", _result_6)
	local _result_7 = a
	if _result_7 ~= nil then
		_result_7:pair()
	end
	local _result_8 = a
	if _result_8 ~= nil then
		_result_8 = { _result_8:pair() }
	end
	if _result_8 then
		print("tuple as a condition")
	end
	show("nothing returned", returnedNothing(a))
	local _result_9 = a
	if _result_9 ~= nil then
		_result_9 = _result_9.sure:nothing()
	end
	print(_result_9)
	print(`made {made}`)
end
local function conditions(which)
	local a = if which == 0 then nil else outer(which == 2)
	local _result = a
	if _result ~= nil then
		_result = _result.inner
	end
	if _result then
		print("if")
	end
	local _result_1 = a
	if _result_1 ~= nil then
		_result_1 = _result_1.inner
	end
	if _result_1 ~= nil then
		print("if compared")
	end
	local _result_2 = a
	if _result_2 ~= nil then
		_result_2 = _result_2.inner
	end
	if not _result_2 then
		print("if not")
	end
	local _condition = which > 0
	if _condition then
		local _result_3 = a
		if _result_3 ~= nil then
			_result_3 = _result_3.inner
		end
		_condition = _result_3
	end
	if _condition then
		print("behind and")
	end
	local _condition_1 = which > 5
	if not _condition_1 then
		local _result_3 = a
		if _result_3 ~= nil then
			_result_3 = _result_3.inner
		end
		_condition_1 = (_result_3 ~= nil)
	end
	if _condition_1 then
		print("behind or")
	end
	local _result_3 = a
	if _result_3 ~= nil then
		_result_3 = _result_3:count()
	end
	if _result_3 ~= 0 and _result_3 == _result_3 and _result_3 then
		print("a count that is 0")
	end
	local _result_4 = a
	if _result_4 ~= nil then
		_result_4 = _result_4.inner
	end
	show("choice", if _result_4 then 1 else 2)
	local _result_5 = a
	if _result_5 ~= nil then
		_result_5 = _result_5.inner
		if _result_5 ~= nil then
			_result_5 = _result_5.deep
		end
	end
	show("not not", not not _result_5)
	local turns = 0
	while true do
		local _result_6 = a
		if _result_6 ~= nil then
			_result_6 = _result_6.inner
		end
		local _condition_2 = _result_6
		if _condition_2 then
			_condition_2 = turns < 2
		end
		if not _condition_2 then
			break
		end
		turns += 1
	end
	while true do
		local _result_6 = a
		if _result_6 ~= nil then
			_result_6 = _result_6.inner
		end
		local _condition_2 = _result_6 ~= nil
		if _condition_2 then
			_condition_2 = turns < 4
		end
		if not _condition_2 then
			break
		end
		turns += 1
	end
	repeat
		do
			turns += 1
		end
		local _result_6 = a
		if _result_6 ~= nil then
			_result_6 = _result_6.inner
		end
		local _condition_2 = _result_6
		if _condition_2 then
			_condition_2 = turns < 6
		end
	until not _condition_2
	show("turns", turns)
end
return {
	values = values,
	calls = calls,
	conditions = conditions,
}
