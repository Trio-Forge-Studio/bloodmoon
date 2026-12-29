-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function values()
			calls += 1
			return calls, "value"
		end
		do
			values()
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					values()
				else
					_shouldIncrement = true
				end
				if not (calls < 3) then
					break
				end
				expect(calls < 3).to.equal(true)
			end
		end
		values()
		local ignored = nil
		expect(calls).to.equal(4)
		expect(ignored).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function values()
			return 123, 456
		end
		expect((values())).to.equal(123)
		expect((select(2, values()))).to.equal(456)
	end
end
return {
	test = test,
}
-- CASE 24
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function pair(value)
			return 7, value
		end
		local tuple = { pair(8) }
		local function key()
			tuple = { pair(9) }
			return 1
		end
		local _exp = tuple
		local value = _exp[key() + 1]
		expect(value).to.equal(8)
		expect(tuple[2]).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 40
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function pair(value)
			return 7, value
		end
		local index = 1
		local _exp = { pair(index) }
		local _original = index
		index += 1
		local value = _exp[_original + 1]
		expect(value).to.equal(1)
		expect(index).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 51
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local index = 0
		local function pair()
			index = 1
			return 7, 8
		end
		local function invoke(fn)
			return fn()
		end
		local _exp = { invoke(pair) }
		local _original = index
		index += 1
		local second = _exp[_original + 1]
		expect(second).to.equal(8)
		expect(index).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 67
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local index = 0
		local function maybe()
			index = 0
			return { 7, 8 }
		end
		-- prettier-ignore
		local _exp = (maybe())
		local _original = index
		index += 1
		local first = _exp[_original + 1]
		expect(first).to.equal(7)
		expect(index).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 80
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local index = 0
		local function pair()
			return 7, 8
		end
		local function forward(_fallback, callback)
			index = 0
			return callback()
		end
		-- prettier-ignore
		local _exp = { forward({ pair() }, pair) }
		local _original = index
		index += 1
		local first = _exp[_original + 1]
		expect(first).to.equal(7)
		expect(index).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 96
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local index = 0
		local function single()
			index = 0
			return { 7 }
		end
		local function forward(fn)
			return fn()
		end
		-- prettier-ignore
		local _exp = { forward(single) }
		local _original = index
		index += 1
		local first = _exp[_original + 1]
		expect(first[1]).to.equal(7)
		expect(index).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 112
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local index = 0
		local function pair()
			index = 1
			return 7, 8
		end
		local function forward(fn)
			return function()
				return fn()
			end
		end
		local Lazy
		do
			Lazy = setmetatable({}, {
				__tostring = function()
					return "Lazy"
				end,
			})
			Lazy.__index = Lazy
			function Lazy.new(...)
				local self = setmetatable({}, Lazy)
				return self:constructor(...) or self
			end
			function Lazy:constructor(read)
				self.read = read
			end
			function Lazy:get()
				return self.read()
			end
		end
		local _exp = { forward(pair)() }
		local _original = index
		index += 1
		expect(_exp[_original + 1]).to.equal(8)
		expect(index).to.equal(2)
		index = 0
		local _exp_1 = { Lazy.new(pair):get() }
		local _original_1 = index
		index += 1
		expect(_exp_1[_original_1 + 1]).to.equal(8)
		expect(index).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 136
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return { 101, 203 }
		end
		local _binding = foo()
		local a = _binding[1]
		local b = _binding[2]
		expect(a).to.equal(101)
		expect(b).to.equal(203)
		local c = foo()
		expect(c[1]).to.equal(101)
		expect(c[2]).to.equal(203)
		expect(foo()[1]).to.equal(101)
		expect(foo()[2]).to.equal(203)
	end
end
return {
	test = test,
}
-- CASE 152
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return { 1, "2" }
		end
		local function bar()
			return foo()
		end
		local _binding = bar()
		local a = _binding[1]
		local b = _binding[2]
		expect(a).to.equal(1)
		expect(b).to.equal("2")
		local function wrapped()
			return { foo(), true }
		end
		local _binding_1 = wrapped()
		local _binding_2 = _binding_1[1]
		local wrappedA = _binding_2[1]
		local wrappedB = _binding_2[2]
		local c = _binding_1[2]
		expect(wrappedA).to.equal(1)
		expect(wrappedB).to.equal("2")
		expect(c).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 175
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local itWorked = false
		local function foo()
			itWorked = true
			return { 1, "2" }
		end
		foo()
		expect(itWorked).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 185
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local result = { 1, 2, 3 }
			return result
		end
		local _binding = foo()
		local x = _binding[1]
		local y = _binding[2]
		local z = _binding[3]
		expect(x).to.equal(1)
		expect(y).to.equal(2)
		expect(z).to.equal(3)
		local _exp = foo()
		-- ▼ Array.pop ▼
		local _length = #_exp
		local _result = _exp[_length]
		_exp[_length] = nil
		-- ▲ Array.pop ▲
		expect(_result).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 197
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return 101, 203
		end
		local a, b = foo()
		expect(a).to.equal(101)
		expect(b).to.equal(203)
		local c = { foo() }
		expect(c[1]).to.equal(101)
		expect(c[2]).to.equal(203)
		expect((foo())).to.equal(101)
		expect((select(2, foo()))).to.equal(203)
		local x = 0
		local y = 0
		x, y = foo()
		expect(x).to.equal(101)
		expect(y).to.equal(203)
	end
end
return {
	test = test,
}
-- CASE 219
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return 1, "2"
		end
		local function bar()
			return foo()
		end
		local a, b = bar()
		expect(a).to.equal(1)
		expect(b).to.equal("2")
		local function wrapped()
			return { foo() }, true
		end
		local _binding, c = wrapped()
		local wrappedA = _binding[1]
		local wrappedB = _binding[2]
		expect(wrappedA).to.equal(1)
		expect(wrappedB).to.equal("2")
		expect(c).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 242
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local itWorked = false
		local function foo()
			itWorked = true
			return 1, "2"
		end
		foo()
		expect(itWorked).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 252
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local result = { 1, 2, 3 }
			return unpack(result)
		end
		local x, y, z = foo()
		expect(x).to.equal(1)
		expect(y).to.equal(2)
		expect(z).to.equal(3)
		local _exp = { foo() }
		-- ▼ Array.pop ▼
		local _length = #_exp
		local _result = _exp[_length]
		_exp[_length] = nil
		-- ▲ Array.pop ▲
		expect(_result).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 264
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return 1, 2, "3"
		end
		local _exp = { foo() }
		-- ▼ Array.pop ▼
		local _length = #_exp
		local _result = _exp[_length]
		_exp[_length] = nil
		-- ▲ Array.pop ▲
		expect(_result).to.equal("3")
	end
end
return {
	test = test,
}
-- CASE 272
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return 101, 203, 345
		end
		local a = 0
		local b = 0
		a, _, b = foo()
		expect(a).to.equal(101)
		expect(b).to.equal(345)
	end
end
return {
	test = test,
}
-- CASE 284
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return 101, { 203, 345 }
		end
		local a = 0
		local b = 0
		local _binding, _binding_1 = foo()
		a = _binding
		b = _binding_1[2]
		expect(a).to.equal(101)
		expect(b).to.equal(345)
	end
end
return {
	test = test,
}
-- CASE 296
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function values()
			calls += 1
			return { 1, 2, 3 }, 4
		end
		local _binding, last = values()
		local first = _binding[1]
		local rest = table.move(_binding, 2, #_binding, 1, {})
		expect(first).to.equal(1)
		expect(#rest).to.equal(2)
		expect(rest[1]).to.equal(2)
		expect(rest[2]).to.equal(3)
		expect(last).to.equal(4)
		expect(calls).to.equal(1)
		local assignedFirst = 0
		local assignedRest = {}
		local assignedLast = 0
		local _binding_1, _binding_2 = values()
		assignedFirst = _binding_1[1]
		assignedRest = table.move(_binding_1, 2, #_binding_1, 1, {})
		assignedLast = _binding_2
		expect(assignedFirst).to.equal(1)
		expect(#assignedRest).to.equal(2)
		expect(assignedRest[1]).to.equal(2)
		expect(assignedRest[2]).to.equal(3)
		expect(assignedLast).to.equal(4)
		expect(calls).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 323
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return 101, {
				a = 203,
				b = 345,
			}
		end
		local a = 0
		local b = 0
		local _binding, _binding_1 = foo()
		a = _binding
		b = _binding_1.b
		expect(a).to.equal(101)
		expect(b).to.equal(345)
	end
end
return {
	test = test,
}
-- CASE 335
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function luaTupleReturn()
			return false
		end
		local hasRun1 = false
		while { luaTupleReturn() } do
			hasRun1 = true
			break
		end
		expect(hasRun1).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 348
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			return { 1, "2" }
		end
		local function bar()
			return nil
		end
		local function fnTuple()
			return { 1, function()
				return "2", function()
					return 3
				end
			end }
		end
		local _result = foo()
		if _result ~= nil then
			_result = _result[2]
		end
		expect(_result).to.equal("2")
		local _result_1 = bar()
		if _result_1 ~= nil then
			_result_1 = _result_1[2]
		end
		expect(_result_1).to.equal(nil)
		local _result_2 = fnTuple()
		if _result_2 ~= nil then
			_result_2 = _result_2[2]
			if _result_2 ~= nil then
				_result_2 = { _result_2() }
				if _result_2 ~= nil then
					_result_2 = _result_2[1]
				end
			end
		end
		expect(_result_2).to.equal("2")
		local _result_3 = fnTuple()
		if _result_3 ~= nil then
			_result_3 = _result_3[2]
			if _result_3 ~= nil then
				_result_3 = { _result_3() }
				if _result_3 ~= nil then
					_result_3 = _result_3[2]
					if _result_3 ~= nil then
						_result_3 = _result_3()
					end
				end
			end
		end
		expect(_result_3).to.equal(3)
		local _result_4 = foo
		if _result_4 ~= nil then
			_result_4 = _result_4()
			if _result_4 ~= nil then
				_result_4 = _result_4[2]
			end
		end
		expect(_result_4).to.equal("2")
		local _result_5 = bar
		if _result_5 ~= nil then
			_result_5 = _result_5()
			if _result_5 ~= nil then
				_result_5 = _result_5[2]
			end
		end
		expect(_result_5).to.equal(nil)
		local _result_6 = fnTuple
		if _result_6 ~= nil then
			_result_6 = _result_6()
			if _result_6 ~= nil then
				_result_6 = _result_6[2]
				if _result_6 ~= nil then
					_result_6 = { _result_6() }
					if _result_6 ~= nil then
						_result_6 = _result_6[1]
					end
				end
			end
		end
		expect(_result_6).to.equal("2")
		local _result_7 = fnTuple
		if _result_7 ~= nil then
			_result_7 = _result_7()
			if _result_7 ~= nil then
				_result_7 = _result_7[2]
				if _result_7 ~= nil then
					_result_7 = { _result_7() }
					if _result_7 ~= nil then
						_result_7 = _result_7[2]
						if _result_7 ~= nil then
							_result_7 = _result_7()
						end
					end
				end
			end
		end
		expect(_result_7).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 372
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function luaTupleMacroReturn()
			return 123, "abc", true
		end
		local function wrapperFunction()
			return luaTupleMacroReturn()
		end
		local tuple = { luaTupleMacroReturn() }
		expect(tuple[1]).to.equal(123)
		expect(tuple[2]).to.equal("abc")
		expect(tuple[3]).to.equal(true)
		local a, b, c = luaTupleMacroReturn()
		expect(a).to.equal(123)
		expect(b).to.equal("abc")
		expect(c).to.equal(true)
		local wrappedA, wrappedB, wrappedC = wrapperFunction()
		expect(wrappedA).to.equal(123)
		expect(wrappedB).to.equal("abc")
		expect(wrappedC).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 398
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function test()
			return 1
		end
		local value = test()
		expect(value).to.equal(1)
		expect((test())).to.equal(1)
	end
end
return {
	test = test,
}
