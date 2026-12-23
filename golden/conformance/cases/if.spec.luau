-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo(n)
			if n < 5 then
				return "bar"
			elseif n < 10 then
				return "foo"
			else
				return "baz"
			end
		end
		expect(foo(9)).to.equal("foo")
		expect(foo(4)).to.equal("bar")
		expect(foo(11)).to.equal("baz")
	end
end
return {
	test = test,
}
-- CASE 17
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local array = { 1 }
		if true then
		else
			-- ▼ Array.pop ▼
			local _length = #array
			local _result = array[_length]
			array[_length] = nil
			-- ▲ Array.pop ▲
			if _result == 1 then
			end
		end
		expect(#array).to.equal(1)
	end
end
return {
	test = test,
}
