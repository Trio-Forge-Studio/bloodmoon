-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function pair()
			return 7, 8
		end
		local i = 0
		-- prettier-ignore
		local _original = i
		i += 1
		local first = ({ pair() })[_original + 1]
		-- prettier-ignore
		local _original_1 = i
		i += 1
		local second = ({ pair() })[_original_1 + 1]
		expect(first).to.equal(7)
		expect(second).to.equal(8)
		expect(i).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local trace = ""
		local function pair()
			trace ..= "p"
			return 7, 8
		end
		local function key()
			trace ..= "k"
			return 1
		end
		-- prettier-ignore
		local value = ({ pair() })[key() + 1]
		expect(value).to.equal(8)
		expect(trace).to.equal("pk")
		trace = ""
		expect(({ pair() })[key() + 1]).to.equal(8)
		expect(trace).to.equal("pk")
	end
end
return {
	test = test,
}
-- CASE 38
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function read(callback)
			local _result = callback
			if _result ~= nil then
				_result = (select(2, _result()))
			end
			return _result
		end
		expect(read(function()
			return 7, 8
		end)).to.equal(8)
		expect(read(nil)).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 47
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function pair()
			return { 7, 8 }
		end
		local function stored(value, enabled)
			return if enabled then value else nil
		end
		expect(pair()[2]).to.equal(8)
		-- prettier-ignore
		expect((stored({ 7, 8 }, true))[2]).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 61
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local i = 0
		local function pair(index)
			i = index
			return 7, 8
		end
		-- prettier-ignore
		local _exp = { pair(0) }
		local _original = i
		i += 1
		local first = _exp[_original + 1]
		expect(first).to.equal(7)
		expect(i).to.equal(1)
		i = 0
		local _exp_1 = { pair(1) }
		local _original_1 = i
		i += 1
		local second = _exp_1[_original_1 + 1]
		expect(second).to.equal(8)
		expect(i).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 79
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function array()
			return { 7, 8 }
		end
		local function pair()
			return 7, 8
		end
		expect((array())[2]).to.equal(8)
		expect(({ pair() })[2]).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 91
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local pair = function()
			return 7, 8
		end
		local function choose(first)
			if first then
				return 3, 4
			end
			return 7, 8
		end
		-- prettier-ignore
		expect((select(2, pair()))).to.equal(8)
		-- prettier-ignore
		expect((select(2, choose(true)))).to.equal(4)
	end
end
return {
	test = test,
}
-- CASE 106
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function pair()
			return 7, 8
		end
		local function keep(value)
			return unpack(value)
		end
		local function read(raw)
			if raw then
				return 1, 2
			end
			return keep({ pair() })
		end
		local function capture(value)
			return function()
				return value
			end
		end
		local stored = capture({ pair() })
		-- prettier-ignore
		expect((select(2, read(false)))).to.equal(8)
		-- prettier-ignore
		expect((stored())[2]).to.equal(8)
		-- prettier-ignore
		expect((capture({ pair() })())[2]).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 134
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function pair()
			return 7, 8
		end
		local function invoke(fn)
			return fn()
		end
		expect((select(2, invoke(pair)))).to.equal(8)
	end
end
return {
	test = test,
}
-- CASE 146
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function invoke(fn)
			return fn()
		end
		local function pair()
			return { 7 }, nil
		end
		local function read()
			local values = { pair() }
			return unpack(values)
		end
		expect((invoke(read))[1]).to.equal(7)
	end
end
return {
	test = test,
}
