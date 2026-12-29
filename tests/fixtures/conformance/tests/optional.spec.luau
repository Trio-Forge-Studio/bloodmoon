-- Compiled with roblox-ts v3.0.0-dev-d850993
return function()
	it("should evaluate the key and arguments only after their respective optional checks", function()
		local index = 0
		local args = 0
		local function call(callbacks)
			local _result = callbacks
			if _result ~= nil then
				local _original = index
				index += 1
				_result = _result[_original + 1]
				if _result ~= nil then
					args += 1
					_result = _result(args)
				end
			end
			return _result
		end
		expect(call(nil)).to.equal(nil)
		expect(index).to.equal(0)
		expect(args).to.equal(0)
		expect(call({})).to.equal(nil)
		expect(index).to.equal(1)
		expect(args).to.equal(0)
		expect(call({ function()
			return 0
		end, function(value)
			return value + 10
		end })).to.equal(11)
		expect(index).to.equal(2)
		expect(args).to.equal(1)
	end)
	describe("should support optional function calls", function()
		local foo = (function()
			return "bar"
		end)
		local _result = foo
		if _result ~= nil then
			_result = _result()
		end
		expect(_result).to.equal("bar")
	end)
end
