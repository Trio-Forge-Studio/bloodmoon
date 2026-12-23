-- CASE 2
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function loop(array)
			local i = 0
			-- prettier-ignore
			for _, value in array do
				local _to = expect(value).to
				local _original = i
				i += 1
				_to.equal(_original)
			end
		end
		loop({ 0, 1, 2, 3 })
	end
end
return {
	test = test,
}
-- CASE 11
-- Compiled with roblox-ts v3.0.0
local function test()
	do
		local function wow(str)
			return str
		end
		local foo = wow
		expect(foo("foo")).to.equal("foo")
	end
end
return {
	test = test,
}
