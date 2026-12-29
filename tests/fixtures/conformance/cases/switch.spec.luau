-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = {}
		local function value()
			table.insert(events, "value")
			return 1
		end
		local function key()
			table.insert(events, "key")
			return "key"
		end
		local function classify(input)
			local _exp = input
			repeat
				local _fallthrough = false
				if _exp == function()
					return 1
				end then
					_fallthrough = true
				end
				if _fallthrough or _exp == { 1 } then
					_fallthrough = true
				end
				if not _fallthrough then
					local _caseValue = { value() }
					_fallthrough = _exp == _caseValue
				end
				if _fallthrough then
					_fallthrough = true
				end
				if _fallthrough or _exp == {
					[1] = true,
				} then
					_fallthrough = true
				end
				if not _fallthrough then
					local _caseValue = {
						[value()] = true,
					}
					_fallthrough = _exp == _caseValue
				end
				if _fallthrough then
					_fallthrough = true
				end
				if _fallthrough or _exp == {
					key = 1,
				} then
					_fallthrough = true
				end
				if not _fallthrough then
					local _caseValue = {
						[key()] = 1,
					}
					_fallthrough = _exp == _caseValue
				end
				if _fallthrough then
					_fallthrough = true
				end
				if not _fallthrough then
					local _caseValue = {
						key = value(),
					}
					_fallthrough = _exp == _caseValue
				end
				if _fallthrough then
					_fallthrough = true
				end
				if _fallthrough or _exp == -1 then
					_fallthrough = true
				end
				if not _fallthrough then
					local _caseValue = -value()
					_fallthrough = _exp == _caseValue
				end
				if _fallthrough then
					return "matched"
				end
				return "different"
			until true
		end
		expect(classify({
			key = 1,
		})).to.equal("different")
		expect(table.concat(events, ",")).to.equal("value,value,key,value,value")
	end
end
return {
	test = test,
}
-- CASE 34
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local mutable = 1
		local function classify(input)
			local _exp = input
			repeat
				if _exp == (if true then 0 else 1) then
					return "zero"
				end
				local _caseValue = if true then mutable else 0
				if _exp == _caseValue then
					return "first"
				end
				local _caseValue_1 = if false then 0 else mutable + 1
				if _exp == _caseValue_1 then
					return "second"
				end
				local _caseValue_2 = (mutable + 2)
				if _exp == _caseValue_2 then
					mutable = 10
					return "third"
				end
				return "missing"
			until true
		end
		expect(classify(0)).to.equal("zero")
		expect(classify(1)).to.equal("first")
		expect(classify(2)).to.equal("second")
		expect(classify(3)).to.equal("third")
		expect(mutable).to.equal(10)
	end
end
return {
	test = test,
}
-- CASE 60
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo(s)
			repeat
				local _fallthrough = false
				if s == "a" then
					_fallthrough = true
				end
				if _fallthrough or s == "b" then
					return 1
				end
				if s == "c" then
					return 2
				end
				if s == "d" then
					if true then
						break
					end
					_fallthrough = true
				end
				if _fallthrough or s == "e" then
					return 4
				end
				return -1
			until true
			return 3
		end
		expect(foo("a")).to.equal(1)
		expect(foo("b")).to.equal(1)
		expect(foo("c")).to.equal(2)
		expect(foo("d")).to.equal(3)
		expect(foo("e")).to.equal(4)
		expect(foo("f")).to.equal(-1)
	end
end
return {
	test = test,
}
-- CASE 89
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function bar(s)
			repeat
				if s == "a" then
					return 1
				end
				if s == "b" then
					return 2
				end
				if s == "c" then
					return 3
				end
			until true
			return 4
		end
		expect(bar("a")).to.equal(1)
		expect(bar("b")).to.equal(2)
		expect(bar("c")).to.equal(3)
		expect(bar("d")).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 108
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local evaluations = 0
		local function getCase(value)
			evaluations += 1
			return value
		end
		repeat
			local _fallthrough = false
			local _caseValue = getCase(1)
			if 3 == _caseValue then
				_fallthrough = true
			end
			if not _fallthrough then
				local _caseValue_1 = getCase(2)
				_fallthrough = 3 == _caseValue_1
			end
			if _fallthrough then
				_fallthrough = true
			end
			if not _fallthrough then
				local _caseValue_1 = getCase(3)
				_fallthrough = 3 == _caseValue_1
			end
			if _fallthrough then
				break
			end
			local _caseValue_1 = getCase(4)
			if 3 == _caseValue_1 then
				break
			end
		until true
		expect(evaluations).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 127
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local a = 1
		local matchedAfterMutation = false
		local function increaseA()
			a += 1
			return 0
		end
		local _exp = a
		repeat
			local _caseValue = increaseA()
			if _exp == _caseValue then
				break
			end
			if _exp == 2 then
				matchedAfterMutation = true
				break
			end
		until true
		expect(matchedAfterMutation).to.equal(false)
	end
end
return {
	test = test,
}
-- CASE 147
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function assign(value)
			local _exp = value
			repeat
				value = 2
				local _caseValue = value
				if _exp == _caseValue then
					return "two"
				end
				return "original"
			until true
		end
		local function call(value)
			local function change()
				value = 2
				return 0
			end
			local _exp = value
			repeat
				local _caseValue = change()
				if _exp == _caseValue then
					return "zero"
				end
				if _exp == 2 then
					return "two"
				end
				return "original"
			until true
		end
		expect(assign(1)).to.equal("original")
		expect(assign(2)).to.equal("two")
		expect(call(1)).to.equal("original")
		expect(call(2)).to.equal("two")
	end
end
return {
	test = test,
}
-- CASE 179
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function classify(value)
			local events = {}
			repeat
				local _fallthrough = false
				if value == "a" then
					table.insert(events, "a")
					value = "changed"
					_fallthrough = true
				end
				if _fallthrough or value == "b" then
					table.insert(events, "b")
					_fallthrough = true
				end
				if _fallthrough or value == "c" then
					table.insert(events, "c")
					break
				end
				table.insert(events, "default")
			until true
			return `{table.concat(events, ",")}:{value}`
		end
		expect(classify("a")).to.equal("a,b,c:changed")
		expect(classify("b")).to.equal("b,c:b")
		expect(classify("c")).to.equal("c:c")
		expect(classify("missing")).to.equal("default:missing")
	end
end
return {
	test = test,
}
-- CASE 204
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function classify(value)
			local events = {}
			repeat
				if value == 1 then
					table.insert(events, "one")
					break
				end
				if value == 2 then
					table.insert(events, "two")
				end
				table.insert(events, "default")
			until true
			return table.concat(events, ",")
		end
		expect(classify(1)).to.equal("one")
		expect(classify(2)).to.equal("two,default")
		expect(classify(3)).to.equal("default")
	end
end
return {
	test = test,
}
-- CASE 225
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function classify(value)
			local _exp = value
			repeat
				local _fallthrough = false
				local value
				if _exp == "a" then
					value = "inner"
					_fallthrough = true
				end
				if _fallthrough or _exp == "b" then
					return value
				end
				return "missing"
			until true
		end
		expect(classify("a")).to.equal("inner")
		expect(classify("missing")).to.equal("missing")
	end
end
return {
	test = test,
}
-- CASE 241
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function bar(s)
			repeat
				local _fallthrough = false
				if s == "a" then
					return 1
				end
				if s == "b" then
					_fallthrough = true
				end
				if _fallthrough or s == "c" then
				end
			until true
			return 2
		end
		expect(bar("a")).to.equal(1)
		expect(bar("b")).to.equal(2)
		expect(bar("c")).to.equal(2)
		expect(bar("d")).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 258
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function bar(n)
			local x = 1
			local _exp = n
			repeat
				local _original = x
				x += 1
				if _exp == _original then
					return -1
				end
				local _original_1 = x
				x += 1
				if _exp == _original_1 then
					return -2
				end
			until true
			return 0
		end
		expect(bar(1)).to.equal(-1)
		expect(bar(2)).to.equal(-2)
		expect(bar(3)).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 275
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function bar(n)
			local x = 1
			local _exp = n
			repeat
				local _fallthrough = false
				local _original = x
				x += 1
				if _exp == _original then
					_fallthrough = true
				end
				if not _fallthrough then
					local _original_1 = x
					x += 1
					_fallthrough = _exp == _original_1
				end
				if _fallthrough then
					return -2
				end
			until true
			return 0
		end
		expect(bar(1)).to.equal(-2)
		expect(bar(2)).to.equal(-2)
		expect(bar(3)).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 291
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function bar(n)
			local x = 1
			n += 1
			local _exp = n
			repeat
				local _fallthrough = false
				local _original = x
				x += 1
				if _exp == _original then
					_fallthrough = true
				end
				if not _fallthrough then
					local _original_1 = x
					x += 1
					_fallthrough = _exp == _original_1
				end
				if _fallthrough then
					_fallthrough = true
				end
				if not _fallthrough then
					local _original_1 = x
					x += 1
					_fallthrough = _exp == _original_1
				end
				if _fallthrough then
					_fallthrough = true
				end
				if not _fallthrough then
					local _original_1 = x
					x += 1
					_fallthrough = _exp == _original_1
				end
				if _fallthrough then
					return -2
				end
			until true
			return 0
		end
		expect(bar(0)).to.equal(-2)
		expect(bar(1)).to.equal(-2)
		expect(bar(2)).to.equal(-2)
		expect(bar(3)).to.equal(-2)
		expect(bar(4)).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 311
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo(n)
			repeat
				local _caseValue = n >= 10
				if true == _caseValue then
					return 10
				end
				local _caseValue_1 = n >= 5
				if true == _caseValue_1 then
					return 5
				end
				local _caseValue_2 = n >= 0
				if true == _caseValue_2 then
					return 0
				end
			until true
		end
		expect(foo(10)).to.equal(10)
		expect(foo(7)).to.equal(5)
		expect(foo(5)).to.equal(5)
		expect(foo(3)).to.equal(0)
		expect(foo(0)).to.equal(0)
	end
end
return {
	test = test,
}
