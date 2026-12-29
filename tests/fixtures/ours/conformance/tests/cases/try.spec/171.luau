-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local x = 0
		for i = 0, 1 do
			if i % 2 == 0 then
				local _success, _left = pcall(function()
					local _success_1, _left_1 = pcall(function()
						return true
					end)
					if _success_1 and _left_1 then
						return true
					end
				end)
				if _success and _left then
					continue
				end
			end
			x += 1
		end
		expect(x).to.equal(1)
	end
end
return {
	test = test,
}
