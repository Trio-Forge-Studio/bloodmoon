-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		for _, enumType in Enum:GetEnums() do
			for _1, _binding in enumType:GetEnumItems() do
				local name = _binding.Name
				expect(typeof(name)).to.equal("string")
			end
		end
	end
end
return {
	test = test,
}
-- CASE 9
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local axisNames = {
			X = true,
			Y = true,
			Z = true,
		}
		for _, _binding in Enum.Axis:GetEnumItems() do
			local name = _binding.Name
			expect(axisNames[name] ~= nil).to.equal(true)
		end
	end
end
return {
	test = test,
}
