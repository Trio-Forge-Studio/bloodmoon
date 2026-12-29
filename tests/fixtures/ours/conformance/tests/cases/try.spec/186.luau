-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function foo()
			local x = 0
			for i = 0, 9 do
				local _success, _left, _value = pcall(function()
					if i == 5 then
						return "return", x
					elseif i % 2 == 0 then
						return "continue"
					end
					x += 1
				end)
				if _success then
					if _left == "return" then
						return _value
					elseif _left then
						continue
					end
				end
			end
		end
		expect(foo()).to.equal(2)
	end
end
return {
	test = test,
}
