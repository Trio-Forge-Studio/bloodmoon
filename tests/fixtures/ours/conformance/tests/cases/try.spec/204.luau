-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local x = 0
			local _success, _left, _value = pcall(function()
				for i = 0, 9 do
					local _success_1, _left_1, _value_1 = pcall(function()
						if i == 5 then
							return "return", x
						elseif i % 2 == 0 then
							return "continue"
						end
						x += 1
					end)
					if _success_1 then
						if _left_1 == "return" then
							return true, _value_1
						elseif _left_1 then
							continue
						end
					end
				end
			end)
			if _success and _left then
				return _value
			end
		end
		expect(foo()).to.equal(2)
	end
end
return {
	test = test,
}
