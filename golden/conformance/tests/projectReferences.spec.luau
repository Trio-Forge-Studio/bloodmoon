-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local add = TS.import(script, game:GetService("ReplicatedStorage"), "referenceCommon", "native").add
local config = TS.import(script, game:GetService("ReplicatedStorage"), "external", "config")
local addExternal = TS.import(script, game:GetService("ReplicatedStorage"), "external", "helper").add
local _src = TS.import(script, game:GetService("ReplicatedStorage"), "referenceShared")
local accumulate = _src.accumulate
local common = _src.common
local Counter = _src.Counter
local NamedCounter = _src.NamedCounter
local addFromReference
local exports = function()
	it("loads JSON and handwritten Luau outside the source roots through Rojo", function()
		expect(config.value).to.equal(4)
		expect(addExternal(config.value)).to.equal(9)
		expect(addFromReference(config.value)).to.equal(9)
	end)
	it("runs a transitive project reference and preserves class identity", function()
		local counter = NamedCounter.new()
		local named = counter
		expect(named.name).to.equal("shared")
		expect(TS.instanceof(counter, Counter)).to.equal(true)
		expect(TS.instanceof(counter, common.Counter)).to.equal(true)
		expect(counter:increment()).to.equal(1)
		expect(add(4, 5)).to.equal(9)
	end)
	it("observes mutable dependency exports and callback order", function()
		local before = common.total
		local results = {}
		accumulate({ 2, 3 }, function(value)
			table.insert(results, value)
			return #results
		end)
		expect(results[1]).to.equal(before + 2)
		expect(results[2]).to.equal(before + 5)
		expect(common.total).to.equal(before + 5)
	end)
end
addFromReference = TS.import(script, game:GetService("ReplicatedStorage"), "referenceCommon", "external").add
return exports
