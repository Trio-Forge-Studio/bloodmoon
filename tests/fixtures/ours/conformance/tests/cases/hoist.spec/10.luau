-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function read(input)
			repeat
				local value
				if input == 1 then
					return function()
						return value
					end
				end
				value = 42
				return function()
					return value
				end
			until true
		end
		expect(read(0)()).to.equal(42)
		expect(read(1)()).to.equal(nil)
	end
end
return {
	test = test,
}
