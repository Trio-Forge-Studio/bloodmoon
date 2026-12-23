-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect(string.sub("Hello, world", 1, 1)).to.equal("H")
	end
end
return {
	test = test,
}
-- CASE 6
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local str = "Hello, world"
		expect(string.sub(str, 1, 1)).to.equal("H")
	end
end
return {
	test = test,
}
-- CASE 11
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function checkLen(len, arr)
			expect(#arr).to.equal(len)
			return arr
		end
		local str = "Hello, world"
		local _exp = { string.byte(str, 0, -1) }
		local _arg0 = function(i)
			return string.char(i)
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = _arg0(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		local chars = _newValue
		local words = { "Hello", "world" }
		local hSplit = { "", "ello, world" }
		local _exp_1 = string.split(str, "")
		local _arg0_1 = function(char, i)
			return char == chars[i + 1]
		end
		-- ▼ ReadonlyArray.every ▼
		local _result = true
		for _k, _v in _exp_1 do
			if not _arg0_1(_v, _k - 1, _exp_1) then
				_result = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result).to.equal(true)
		local _exp_2 = string.split(str, ", ")
		local _arg0_2 = function(word, i)
			return word == words[i + 1]
		end
		-- ▼ ReadonlyArray.every ▼
		local _result_1 = true
		for _k, _v in _exp_2 do
			if not _arg0_2(_v, _k - 1, _exp_2) then
				_result_1 = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result_1).to.equal(true)
		local _exp_3 = string.split(str, "H")
		local _arg0_3 = function(word, i)
			return word == hSplit[i + 1]
		end
		-- ▼ ReadonlyArray.every ▼
		local _result_2 = true
		for _k, _v in _exp_3 do
			if not _arg0_3(_v, _k - 1, _exp_3) then
				_result_2 = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result_2).to.equal(true)
		expect(checkLen(1, string.split("", "a"))[1]).to.equal("")
		for i = 2, 9 do
			local str = string.rep("d", i - 1)
			local str1 = string.split(str, "d")
			expect(#str1).to.equal(i)
			local _arg0_4 = function(c)
				return c == ""
			end
			-- ▼ ReadonlyArray.every ▼
			local _result_3 = true
			for _k, _v in str1 do
				if not _arg0_4(_v, _k - 1, str1) then
					_result_3 = false
					break
				end
			end
			-- ▲ ReadonlyArray.every ▲
			expect(_result_3).to.equal(true)
		end
		expect(#string.split("", "") == 0).to.equal(true)
		local slasher = { "", "Validark", "Osyris", "Vorlias", "" }
		local _exp_4 = checkLen(5, string.split("/Validark/Osyris/Vorlias/", "/"))
		local _arg0_4 = function(word, i)
			return word == slasher[i + 1]
		end
		-- ▼ ReadonlyArray.every ▼
		local _result_3 = true
		for _k, _v in _exp_4 do
			if not _arg0_4(_v, _k - 1, _exp_4) then
				_result_3 = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result_3).to.equal(true)
		local _exp_5 = checkLen(4, string.split("Validark/Osyris/Vorlias/", "/"))
		local _arg0_5 = function(word, i)
			return word == slasher[i + 2]
		end
		-- ▼ ReadonlyArray.every ▼
		local _result_4 = true
		for _k, _v in _exp_5 do
			if not _arg0_5(_v, _k - 1, _exp_5) then
				_result_4 = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result_4).to.equal(true)
		local _exp_6 = checkLen(3, string.split("Validark/Osyris/Vorlias", "/"))
		local _arg0_6 = function(word, i)
			return word == slasher[i + 2]
		end
		-- ▼ ReadonlyArray.every ▼
		local _result_5 = true
		for _k, _v in _exp_6 do
			if not _arg0_6(_v, _k - 1, _exp_6) then
				_result_5 = false
				break
			end
		end
		-- ▲ ReadonlyArray.every ▲
		expect(_result_5).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 48
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect((string.gmatch("Hello", ".")())).to.equal("H")
	end
end
return {
	test = test,
}
-- CASE 52
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local data = { string.find("Hello", "H", 1, true) }
		local _value = data[1]
		if _value ~= 0 and _value == _value and _value then
			expect(data[1]).to.equal(1)
			expect(data[2]).to.equal(1)
		end
		local data2 = { string.find("Hello", "e", 2, true) }
		local _value_1 = data2[1]
		if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
			expect(data2[1]).to.equal(2)
			expect(data2[2]).to.equal(2)
		end
	end
end
return {
	test = test,
}
-- CASE 66
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect("a" .. tostring(1) .. tostring(true) .. tostring(false)).to.equal("a1truefalse")
	end
end
return {
	test = test,
}
-- CASE 70
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local i = 1
		local j = 3
		expect(string.sub("foobar", i, j)).to.equal("foo")
	end
end
return {
	test = test,
}
-- CASE 76
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function compare(results, array2)
			do
				local i = 0
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += 1
					else
						_shouldIncrement = true
					end
					if not (i < #array2) then
						break
					end
					expect(results[i + 1]).to.equal(array2[i + 1])
				end
			end
		end
		-- optimized destructuring
		local _array = {}
		local _length = #_array
		for _char in string.gmatch("𝟘𝟙𝟚𝟛", utf8.charpattern) do
			_length += 1
			_array[_length] = _char
		end
		compare(_array, { "𝟘", "𝟙", "𝟚", "𝟛" })
		local _array_1 = {}
		local _length_1 = #_array_1
		for _char in string.gmatch("யாமறிந்த", utf8.charpattern) do
			_length_1 += 1
			_array_1[_length_1] = _char
		end
		compare(_array_1, { "ய", "ா", "ம", "ற", "ி", "ந", "்", "த" })
		local spreadString = function(str)
			local _array_2 = {}
			local _length_2 = #_array_2
			for _char in string.gmatch(str, utf8.charpattern) do
				_length_2 += 1
				_array_2[_length_2] = _char
			end
			return _array_2
		end
		-- run-time destructuring
		compare(spreadString("𝟘𝟙𝟚𝟛"), { "𝟘", "𝟙", "𝟚", "𝟛" })
		compare(spreadString("யாமறிந்த"), { "ய", "ா", "ம", "ற", "ி", "ந", "்", "த" })
		local i = 0
		for substr in string.gmatch("𝟘𝟙𝟚𝟛", utf8.charpattern) do
			local _fn = expect(substr).to.equal
			local _original = i
			i += 1
			_fn(({ "𝟘", "𝟙", "𝟚", "𝟛" })[_original + 1])
		end
		local j = 0
		local myStr = "யாமறிந்த"
		for substr in string.gmatch(myStr, utf8.charpattern) do
			local _fn = expect(substr).to.equal
			local _original = j
			j += 1
			_fn(({ "ய", "ா", "ம", "ற", "ி", "ந", "்", "த" })[_original + 1])
		end
	end
end
return {
	test = test,
}
-- CASE 105
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local key = `str\
			ing`
		local obj = {
			[`str\
			ing`] = "foo",
		}
		-- prettier-ignore
		expect(obj[`str\
			ing`]).to.equal("foo")
		expect(obj[key]).to.equal("foo")
		-- prettier-ignore
		obj[`str\
			ing`] = "bar"
		-- prettier-ignore
		expect(obj[`str\
			ing`]).to.equal("bar")
		expect(obj[key]).to.equal("bar")
	end
end
return {
	test = test,
}
-- CASE 130
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local str1 = `A string with a " and ' ending in a ]`
		expect(#str1).to.equal(37)
		local str2 = `A string with a " and ' ending in a ]] ]=`
		expect(#str2).to.equal(41)
	end
end
return {
	test = test,
}
-- CASE 138
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local str1 = "Hello, world!"
		expect(if 0 < #str1 then string.sub(str1, 1, 1) else nil).to.equal("H")
		expect(if 13 < #str1 then string.sub(str1, 14, 14) else nil).to.equal(nil)
		local str2 = "I like 苺"
		expect(if 7 < #str2 then string.sub(str2, 8, 8) else nil).to.equal(string.char(0xe8))
		local str3 = "However, 西瓜 is awesome too"
		expect(if 9 < #str3 then string.sub(str3, 10, 10) else nil).to.equal(string.char(0xe8))
		expect(if 16 < #str3 then string.sub(str3, 17, 17) else nil).to.equal("i")
		local str4 = "😂 that was fun!"
		expect(if 5 < #str4 then string.sub(str4, 6, 6) else nil).to.equal("t")
	end
end
return {
	test = test,
}
-- CASE 154
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function read(value, index)
			return if index >= 0 and index % 1 == 0 and index < #value then string.sub(value, index + 1, index + 1) else nil
		end
		expect(read("abc", -1)).to.equal(nil)
		expect(read("abc", -2)).to.equal(nil)
		expect(read("abc", -0.5)).to.equal(nil)
		expect(read("abc", 0.5)).to.equal(nil)
		expect(read("abc", 3)).to.equal(nil)
		expect(read("abc", math.huge)).to.equal(nil)
		expect(read("abc", -math.huge)).to.equal(nil)
		expect(read("abc", 0 / 0)).to.equal(nil)
		expect(read("", 0)).to.equal(nil)
		expect(read("abc", -0)).to.equal("a")
		expect(read("abc", 2)).to.equal("c")
		expect(nil).to.equal(nil)
		expect(nil).to.equal(nil)
		local _condition = if 3 < #"abc" then string.sub("abc", 4, 4) else nil
		if _condition == nil then
			_condition = "fallback"
		end
		expect(_condition).to.equal("fallback")
	end
end
return {
	test = test,
}
-- CASE 175
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = "🍓\0"
		expect(if 0 < #value then string.sub(value, 1, 1) else nil).to.equal(string.char(0xf0))
		expect(if 1 < #value then string.sub(value, 2, 2) else nil).to.equal(string.char(0x9f))
		expect(if 2 < #value then string.sub(value, 3, 3) else nil).to.equal(string.char(0x8d))
		expect(if 3 < #value then string.sub(value, 4, 4) else nil).to.equal(string.char(0x93))
		expect(if 4 < #value then string.sub(value, 5, 5) else nil).to.equal(string.char(0))
		expect(if 5 < #value then string.sub(value, 6, 6) else nil).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 186
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function getIndex()
			local _original = calls
			calls += 1
			return _original
		end
		local _arg0 = getIndex()
		local value = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #"abcd" then string.sub("abcd", _arg0 + 1, _arg0 + 1) else nil
		expect(value).to.equal("a")
		expect(calls).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 198
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local events = ""
		local function getValue()
			events ..= "s"
			return "abc"
		end
		local function getIndex()
			events ..= "i"
			return 0
		end
		local _exp = getValue()
		local _arg0 = getIndex()
		local value = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp then string.sub(_exp, _arg0 + 1, _arg0 + 1) else nil
		expect(value).to.equal("a")
		expect(events).to.equal("si")
		events = ""
		local _exp_1 = getValue()
		local _arg0_1 = getIndex()
		local _ = if _arg0_1 >= 0 and _arg0_1 % 1 == 0 and _arg0_1 < #_exp_1 then string.sub(_exp_1, _arg0_1 + 1, _arg0_1 + 1) else nil
		expect(events).to.equal("si")
		events = ""
		getValue()
		local _1 = nil
		expect(events).to.equal("s")
	end
end
return {
	test = test,
}
-- CASE 223
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = "abc"
		local function getIndex()
			value = "xyz"
			return 0
		end
		local _exp = value
		local _arg0 = getIndex()
		local byte = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp then string.sub(_exp, _arg0 + 1, _arg0 + 1) else nil
		expect(byte).to.equal("a")
		expect(value).to.equal("xyz")
	end
end
return {
	test = test,
}
-- CASE 236
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local index = 0
		local function getValue()
			expect(index).to.equal(0)
			return "abc"
		end
		local _exp = getValue()
		local _original = index
		index += 1
		local byte = if _original >= 0 and _original % 1 == 0 and _original < #_exp then string.sub(_exp, _original + 1, _original + 1) else nil
		expect(byte).to.equal("a")
		expect(index).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 249
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function getValue()
			error("receiver error")
		end
		local function getIndex()
			calls += 1
			return 0
		end
		local success = pcall(function()
			local _exp = getValue()
			local _arg0 = getIndex()
			return if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_exp then string.sub(_exp, _arg0 + 1, _arg0 + 1) else nil
		end)
		expect(success).to.equal(false)
		expect(calls).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 265
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function getIndex()
			calls += 1
			return 0
		end
		local function read(value)
			local _result = value
			if _result ~= nil then
				local _arg0 = getIndex()
				_result = if _arg0 >= 0 and _arg0 % 1 == 0 and _arg0 < #_result then string.sub(_result, _arg0 + 1, _arg0 + 1) else nil
			end
			return _result
		end
		expect(read(nil)).to.equal(nil)
		expect(calls).to.equal(0)
		expect(read("abc")).to.equal("a")
		expect(calls).to.equal(1)
		expect(read("")).to.equal(nil)
		expect(calls).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 283
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function readGeneric(value, index)
			return if index >= 0 and index % 1 == 0 and index < #value then string.sub(value, index + 1, index + 1) else nil
		end
		local function readUnion(value)
			if type(value) == "string" then
				return if 0 < #value then string.sub(value, 1, 1) else nil
			end
			return value[1]
		end
		expect(readGeneric("abc", 1)).to.equal("b")
		expect(readUnion("abc")).to.equal("a")
		expect(readUnion({ "xyz" })).to.equal("xyz")
	end
end
return {
	test = test,
}
-- CASE 299
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function getIndex()
			calls += 1
			return "1"
		end
		local function read(index)
			local _index = tonumber(index)
			return if _index ~= nil and (index == "0" or string.match(index, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #"abc" then string.sub("abc", _index + 1, _index + 1) else nil
		end
		expect(if 0 < #"abc" then string.sub("abc", 1, 1) else nil).to.equal("a")
		local _arg0 = getIndex()
		local _index = tonumber(_arg0)
		expect(if _index ~= nil and (_arg0 == "0" or string.match(_arg0, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #"abc" then string.sub("abc", _index + 1, _index + 1) else nil).to.equal("b")
		expect(calls).to.equal(1)
		expect(read("0")).to.equal("a")
		expect(read("NaN")).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 316
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function read(index)
			local _index = tonumber(index)
			return if _index ~= nil and (index == "0" or string.match(index, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #"abcdefghijk" then string.sub("abcdefghijk", _index + 1, _index + 1) else nil
		end
		expect(read("0")).to.equal("a")
		expect(read("1")).to.equal("b")
		expect(read("10")).to.equal("k")
		expect(read("11")).to.equal(nil)
		for _, index in { "01", "1.0", "+1", "0x1", "1e0", " 1", "1 ", "-0", "00" } do
			expect(read(index)).to.equal(nil)
		end
	end
end
return {
	test = test,
}
-- CASE 331
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function read(index)
			local _index = tonumber(index)
			return if _index ~= nil and (type(index) == "number" or (index == "0" or string.match(index, "^[1-9]%d*$") ~= nil)) and _index >= 0 and _index % 1 == 0 and _index < #"abc" then string.sub("abc", _index + 1, _index + 1) else nil
		end
		expect(read(0)).to.equal("a")
		expect(read(-0)).to.equal("a")
		expect(read(1)).to.equal("b")
		expect(read(0.5)).to.equal(nil)
		expect(read("0")).to.equal("a")
		expect(read("1")).to.equal("b")
		expect(read("-0")).to.equal(nil)
		expect(read("01")).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 346
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function getIndex()
			calls += 1
			return "01"
		end
		local function read(value)
			local _result = value
			if _result ~= nil then
				local _arg0 = getIndex()
				local _index = tonumber(_arg0)
				_result = if _index ~= nil and (_arg0 == "0" or string.match(_arg0, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #_result then string.sub(_result, _index + 1, _index + 1) else nil
			end
			return _result
		end
		expect(read(nil)).to.equal(nil)
		expect(calls).to.equal(0)
		expect(read("abc")).to.equal(nil)
		expect(calls).to.equal(1)
		local _binding = "abc"
		local _key = getIndex()
		local _index = tonumber(_key)
		local value = if _index ~= nil and (_key == "0" or string.match(_key, "^[1-9]%d*$") ~= nil) and _index >= 0 and _index % 1 == 0 and _index < #_binding then string.sub(_binding, _index + 1, _index + 1) else nil
		if value == nil then
			value = "missing"
		end
		expect(value).to.equal("missing")
		expect(calls).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 366
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local _binding = "苺"
		local first = if 0 < #_binding then string.sub(_binding, 1, 1) else nil
		local second = if 1 < #_binding then string.sub(_binding, 2, 2) else nil
		local third = if 2 < #_binding then string.sub(_binding, 3, 3) else nil
		local missing = if 3 < #_binding then string.sub(_binding, 4, 4) else nil
		if missing == nil then
			missing = "fallback"
		end
		expect(first).to.equal(string.char(0xe8))
		expect(second).to.equal(string.char(0x8b))
		expect(third).to.equal(string.char(0xba))
		expect(missing).to.equal("fallback")
	end
end
return {
	test = test,
}
-- CASE 375
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local calls = 0
		local function getIndex()
			local _original = calls
			calls += 1
			return _original
		end
		local _binding = "abc"
		local _key = getIndex()
		local first = if _key >= 0 and _key % 1 == 0 and _key < #_binding then string.sub(_binding, _key + 1, _key + 1) else nil
		local _key_1 = getIndex()
		local second = if _key_1 >= 0 and _key_1 % 1 == 0 and _key_1 < #_binding then string.sub(_binding, _key_1 + 1, _key_1 + 1) else nil
		expect(first).to.equal("a")
		expect(second).to.equal("b")
		expect(calls).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 388
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local first = ""
		local second = ""
		local index = 1
		local _binding = "苺"
		first = if 0 < #_binding then string.sub(_binding, 1, 1) else nil
		local _original = index
		index += 1
		local _key = _original
		second = if _key >= 0 and _key % 1 == 0 and _key < #_binding then string.sub(_binding, _key + 1, _key + 1) else nil
		expect(first).to.equal(string.char(0xe8))
		expect(second).to.equal(string.char(0x8b))
		expect(index).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 400
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = "abc"
		local result = ""
		do
			local index = 0
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					index += 1
				else
					_shouldIncrement = true
				end
				if not ((if index >= 0 and index % 1 == 0 and index < #value then string.sub(value, index + 1, index + 1) else nil) ~= nil) then
					break
				end
				result ..= if index >= 0 and index % 1 == 0 and index < #value then string.sub(value, index + 1, index + 1) else nil
			end
		end
		expect(result).to.equal(value)
	end
end
return {
	test = test,
}
-- CASE 411
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect("a\\b'\"c").to.equal(string.char(97, 92, 98, 39, 34, 99))
		expect("a\u{005c}b'\"c").to.equal(string.char(97, 92, 98, 39, 34, 99))
		expect("a'\"123").to.equal(string.char(97, 39, 34, 49, 50, 51))
		-- prettier-ignore
		expect("ab'\"c").to.equal(string.char(97, 98, 39, 34, 99))
		-- prettier-ignore
		expect('a\\b\'"c').to.equal(string.char(97, 92, 98, 39, 34, 99))
		expect("a\nb'\"c").to.equal(string.char(97, 10, 98, 39, 34, 99))
		expect("a\r\nb'\"c").to.equal(string.char(97, 13, 10, 98, 39, 34, 99))
		expect("a\0b'\"c").to.equal(string.char(97, 0, 98, 39, 34, 99))
		expect("a\x01b'\"c").to.equal(string.char(97, 1, 98, 39, 34, 99))
		expect("a\\\"'b").to.equal(string.char(97, 92, 34, 39, 98))
	end
end
return {
	test = test,
}
-- CASE 427
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local key = string.char(97, 92, 98, 39, 34, 99)
		local object = {
			["a\\b'\"c"] = 1,
		}
		expect(object[key]).to.equal(1)
		expect(object["a\\b'\"c"]).to.equal(1)
		expect(({
			["a\\b'\"c"] = true,
		})[key] ~= nil).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 435
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function tag(strings)
			return strings[1]
		end
		local expected = string.char(97, 92, 98, 39, 34, 99)
		expect(tag({ [[a\b'"c]] })).to.equal(expected)
		expect([[a\b'"c]]).to.equal(expected)
	end
end
return {
	test = test,
}
-- CASE 447
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		expect("\u{1f600}").to.equal("😀")
		expect("\\uD83D\\uDE00").to.equal(string.char(92) .. "uD83D" .. string.char(92) .. "uDE00")
		expect("\u{00000041}").to.equal("A")
		-- prettier-ignore
		expect("az/$`{}").to.equal("az/$`{}")
	end
end
return {
	test = test,
}
