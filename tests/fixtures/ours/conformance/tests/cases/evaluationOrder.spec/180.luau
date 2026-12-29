-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local value = 0
		local function observe(found, assigned)
			return found ~= false and assigned > 0
		end
		local badIndex = 0 / 0
		local includesSuccess = pcall(function()
			local _exp = { 1 }
			local _exp_1 = table.find(_exp, 1, math.max(0, if badIndex <= -1 then #_exp + math.ceil(badIndex) else math.min(badIndex, #_exp)) + 1) ~= nil
			value = 1
			return observe(_exp_1, value)
		end)
		expect(includesSuccess).to.equal(false)
		expect(value).to.equal(0)
		local indexOfSuccess = pcall(function()
			local _exp = { 1 }
			local _exp_1 = (table.find(_exp, 1, math.max(0, if badIndex <= -1 then #_exp + math.ceil(badIndex) else math.min(badIndex, #_exp)) + 1) or 0) - 1
			value = 1
			return observe(_exp_1, value)
		end)
		expect(indexOfSuccess).to.equal(false)
		expect(value).to.equal(0)
	end
end
return {
	test = test,
}
