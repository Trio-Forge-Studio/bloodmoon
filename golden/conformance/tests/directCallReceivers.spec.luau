-- Compiled with roblox-ts v3.0.0-dev-d850993
return function()
	it("should supply an undefined receiver to direct receiver calls", function()
		local function callback(self, value)
			expect(self).to.equal(nil)
			return value + 1
		end
		expect(callback(nil, 41)).to.equal(42)
		local optional = (function()
			return callback
		end)()
		local _result = optional
		if _result ~= nil then
			_result = _result(nil, 41)
		end
		expect(_result).to.equal(42)
		local adapted = function(value)
			return callback(nil, value)
		end
		expect(adapted(41)).to.equal(42)
	end)
	it("should preserve receiver slots and evaluation order with spread arguments", function()
		local order = {}
		local function callback(self, ...)
			local values = { ... }
			expect(self).to.equal(nil)
			return values[1] + values[2]
		end
		local function getCallback()
			table.insert(order, "callee")
			return callback
		end
		local function getValues()
			table.insert(order, "arguments")
			return 20, 22
		end
		expect(getCallback()(nil, getValues())).to.equal(42)
		expect(table.concat(order, ",")).to.equal("callee,arguments")
		local absent = (function()
			return nil
		end)()
		local _result = absent
		if _result ~= nil then
			_result = _result(nil, getValues())
		end
		expect(_result).to.equal(nil)
		expect(table.concat(order, ",")).to.equal("callee,arguments")
	end)
end
