-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local config = TS.import(script, game:GetService("ReplicatedStorage"), "external", "config")
local addExternal = TS.import(script, game:GetService("ReplicatedStorage"), "external", "helper").add
local addFromReference = TS.import(script, game:GetService("ReplicatedStorage"), "referenceCommon", "external").add
local function test()
	do
		expect(config.value).to.equal(4)
		expect(addExternal(config.value)).to.equal(9)
		expect(addFromReference(config.value)).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 14
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local add = TS.import(script, game:GetService("ReplicatedStorage"), "referenceCommon", "native").add
local _src = TS.import(script, game:GetService("ReplicatedStorage"), "referenceShared")
local common = _src.common
local Counter = _src.Counter
local NamedCounter = _src.NamedCounter
local function test()
	do
		local counter = NamedCounter.new()
		local named = counter
		expect(named.name).to.equal("shared")
		expect(TS.instanceof(counter, Counter)).to.equal(true)
		expect(TS.instanceof(counter, common.Counter)).to.equal(true)
		expect(counter:increment()).to.equal(1)
		expect(add(4, 5)).to.equal(9)
	end
end
return {
	test = test,
}
-- CASE 25
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local _src = TS.import(script, game:GetService("ReplicatedStorage"), "referenceShared")
local accumulate = _src.accumulate
local common = _src.common
local function test()
	do
		local before = common.total
		local results = {}
		accumulate({ 2, 3 }, function(value)
			table.insert(results, value)
			return #results
		end)
		expect(results[1]).to.equal(before + 2)
		expect(results[2]).to.equal(before + 5)
		expect(common.total).to.equal(before + 5)
	end
end
return {
	test = test,
}
