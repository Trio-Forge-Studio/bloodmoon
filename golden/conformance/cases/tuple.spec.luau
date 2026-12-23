-- CASE 2
-- Compiled with roblox-ts v3.0.0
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
-- CASE 18
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function foo()
			return { 1, 2, 3 }
		end
		expect(foo()[1]).to.equal(1)
		expect(foo()[2]).to.equal(2)
		expect(foo()[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 27
-- Compiled with roblox-ts v3.0.0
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
	end
end
return {
	test = test,
}
-- CASE 41
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function foo()
			return { 1, "2" }
		end
		local function bar()
			return { foo(), true }
		end
		local _binding = bar()
		local _binding_1 = _binding[1]
		local a = _binding_1[1]
		local b = _binding_1[2]
		local c = _binding[2]
		expect(a).to.equal(1)
		expect(b).to.equal("2")
		expect(c).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 56
-- Compiled with roblox-ts v3.0.0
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
-- CASE 66
-- Compiled with roblox-ts v3.0.0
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
	end
end
return {
	test = test,
}
-- CASE 77
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function foo()
			local result = { 1, 2, 3 }
			return result
		end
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
-- CASE 86
-- Compiled with roblox-ts v3.0.0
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
	end
end
return {
	test = test,
}
-- CASE 102
-- Compiled with roblox-ts v3.0.0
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
	end
end
return {
	test = test,
}
-- CASE 116
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function foo()
			return 1, "2"
		end
		local function bar()
			return { foo() }, true
		end
		local _binding, c = bar()
		local a = _binding[1]
		local b = _binding[2]
		expect(a).to.equal(1)
		expect(b).to.equal("2")
		expect(c).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 131
-- Compiled with roblox-ts v3.0.0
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
-- CASE 141
-- Compiled with roblox-ts v3.0.0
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
	end
end
return {
	test = test,
}
-- CASE 152
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function foo()
			local result = { 1, 2, 3 }
			return unpack(result)
		end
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
-- CASE 161
-- Compiled with roblox-ts v3.0.0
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
-- CASE 169
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function foo()
			return 101, 203
		end
		local a = 0
		local b = 0
		a, b = foo()
		expect(a).to.equal(101)
		expect(b).to.equal(203)
	end
end
return {
	test = test,
}
-- CASE 181
-- Compiled with roblox-ts v3.0.0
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
-- CASE 193
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function foo()
			return 101, { 203, 345 }
		end
		local a = 0
		local b = 0
		local _binding
		a, _binding = foo()
		b = _binding[2]
		expect(a).to.equal(101)
		expect(b).to.equal(345)
	end
end
return {
	test = test,
}
-- CASE 205
-- Compiled with roblox-ts v3.0.0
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
		local _binding
		a, _binding = foo()
		b = _binding.b
		expect(a).to.equal(101)
		expect(b).to.equal(345)
	end
end
return {
	test = test,
}
-- CASE 217
-- Compiled with roblox-ts v3.0.0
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
-- CASE 230
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function luaTupleMacroReturn()
			return 123, "abc", true
		end
		local tuple = { luaTupleMacroReturn() }
		expect(tuple[1]).to.equal(123)
		expect(tuple[2]).to.equal("abc")
		expect(tuple[3]).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 242
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function luaTupleMacroReturn()
			return 123, "abc", true
		end
		local a, b, c = luaTupleMacroReturn()
		expect(a).to.equal(123)
		expect(b).to.equal("abc")
		expect(c).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 254
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function luaTupleMacroReturn()
			return 123, "abc", true
		end
		local function wrapperFunction()
			return luaTupleMacroReturn()
		end
		local a, b, c = wrapperFunction()
		expect(a).to.equal(123)
		expect(b).to.equal("abc")
		expect(c).to.equal(true)
	end
end
return {
	test = test,
}
