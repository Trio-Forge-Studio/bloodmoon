-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
return function()
	it("should preserve a bare return through finally", function()
		local events = {}
		local function run()
			local _success, _left = xpcall(function()
				table.insert(events, "try")
				return true
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			table.insert(events, "finally")
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				return nil
			end
			table.insert(events, "after")
		end
		expect(run()).to.equal(nil)
		expect(table.concat(events, ",")).to.equal("try,finally")
	end)
	it("should support try/catch", function()
		local x = 123
		pcall(function()
			x = 456
		end)
		expect(x).to.equal(456)
	end)
	it("should support try/catch with throwing strings", function()
		local function foo()
			local exception
			local _success, _error = pcall(function()
				error("bar", 0)
			end)
			if not _success then
				local e = _error
				exception = e
			end
			return exception
		end
		expect(foo()).to.be.a("string")
		expect((string.find(tostring((foo())), "bar"))).to.be.ok()
	end)
	it("should support try/catch with throwing objects", function()
		local function foo()
			local exception
			local _success, _error = pcall(function()
				error({})
			end)
			if not _success then
				local e = _error
				exception = e
			end
			return exception
		end
		expect(foo()).to.be.a("table")
	end)
	it("should support try/catch with return in try block", function()
		local function foo()
			local _success, _left, _value = pcall(function()
				return true, "foo"
			end)
			if _success and _left then
				return _value
			end
		end
		expect(foo()).to.equal("foo")
	end)
	it("should support try/catch with return in catch block", function()
		local function foo()
			local _success = pcall(function()
				error(nil)
			end)
			if not _success then
				return "foo"
			end
		end
		expect(foo()).to.equal("foo")
	end)
	it("should support try/catch with return in finally block", function()
		local function foo()
			local _success, _left, _value = pcall(function()
				return true, 1
			end)
			return 2
		end
		expect(foo()).to.equal(2)
	end)
	it("should support try/catch with break", function()
		local x = 0
		for i = 0, 1 do
			x += 1
			local _success, _left = pcall(function()
				return true
			end)
			if _success and _left then
				break
			end
		end
		expect(x).to.equal(1)
	end)
	it("should support try/catch with continue", function()
		local x = 0
		for i = 0, 1 do
			if i % 2 == 0 then
				local _success, _left = pcall(function()
					return true
				end)
				if _success and _left then
					continue
				end
			end
			x += 1
		end
		expect(x).to.equal(1)
	end)
	it("should support try/catch without a catch variable", function()
		local function foo()
			local exception
			local _success = pcall(function()
				error("bar", 0)
			end)
			if not _success then
				exception = "abc"
			end
			return exception
		end
		expect(foo()).to.equal("abc")
	end)
	it("should support try/catch with finally", function()
		local values = {}
		local _success, _error = pcall(function()
			table.insert(values, "A")
			error("bar", 0)
		end)
		local _thrown
		if not _success then
			_success, _error = xpcall(function()
				table.insert(values, "B")
			end, TS.keep)
			_thrown = not _success and TS.kept(_error)
		end
		table.insert(values, "C")
		if not _success then
			error(TS.rethrown(_error, _thrown), 0)
		end
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("B")
		expect(values[3]).to.equal("C")
	end)
	it("should support try with finally", function()
		local values = {}
		local _success, _error = xpcall(function()
			table.insert(values, "A")
		end, TS.keep)
		local _thrown = not _success and TS.kept(_error)
		table.insert(values, "C")
		if not _success then
			error(TS.rethrown(_error, _thrown), 0)
		end
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("C")
	end)
	it("should support nested try/catch with return", function()
		local function foo()
			local _success, _left, _value = pcall(function()
				local _success_1, _left_1, _value_1 = pcall(function()
					return true, "foo"
				end)
				if _success_1 and _left_1 then
					return true, _value_1
				end
			end)
			if _success and _left then
				return _value
			end
		end
		expect(foo()).to.be.a("string")
	end)
	it("should support nested try/catch with break", function()
		local x = 0
		for i = 0, 1 do
			x += 1
			local _success, _left = pcall(function()
				local _success_1, _left_1 = pcall(function()
					return true
				end)
				if _success_1 and _left_1 then
					return true
				end
			end)
			if _success and _left then
				break
			end
		end
		expect(x).to.equal(1)
	end)
	it("should support nested try/catch with continue", function()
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
	end)
	it("should support try/catch with multiple flow control cases", function()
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
	end)
	it("should support loops between nested try/catch with break", function()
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
	end)
	it("should rethrow the error if there's no catch block", function()
		local function foo()
			local _success, _error = xpcall(function()
				error("bar", 0)
			end, TS.keep)
			local _thrown = not _success and TS.kept(_error)
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
		end
		expect(function()
			return foo()
		end).to:throw("bar")
	end)
	it("should run try -> catch -> finally in order", function()
		local array = {}
		pcall(function()
			local condition = true
			local _success, _error = pcall(function()
				table.insert(array, 1)
				if condition then
					error("error", 0)
				end
				table.insert(array, 999)
			end)
			local _thrown
			if not _success then
				_success, _error = xpcall(function()
					table.insert(array, 2)
				end, TS.keep)
				_thrown = not _success and TS.kept(_error)
			end
			table.insert(array, 3)
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
		end)
		expect(array[1]).to.equal(1)
		expect(array[2]).to.equal(2)
		expect(array[3]).to.equal(3)
	end)
	it("should run try -> finally in order", function()
		local array = {}
		pcall(function()
			local condition = true
			local _success, _error = xpcall(function()
				table.insert(array, 1)
				if condition then
					error("error", 0)
				end
				table.insert(array, 999)
			end, TS.keep)
			local _thrown = not _success and TS.kept(_error)
			table.insert(array, 2)
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
		end)
		expect(array[1]).to.equal(1)
		expect(array[2]).to.equal(2)
	end)
	it("should run finally even if catch throws", function()
		local ranFinally = false
		pcall(function()
			local _success, _error = pcall(function()
				error("try error", 0)
			end)
			local _thrown
			if not _success then
				_success, _error = xpcall(function()
					error("catch error", 0)
				end, TS.keep)
				_thrown = not _success and TS.kept(_error)
			end
			ranFinally = true
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
		end)
		expect(ranFinally).to.equal(true)
	end)
	it("should throw if finally throws", function()
		local function foo()
			local _success, _error = xpcall(function() end, TS.keep)
			local _thrown = not _success and TS.kept(_error)
			error("bar", 0)
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
		end
		expect(function()
			return foo()
		end).to:throw("bar")
	end)
	it("should discard errors if finally has a control flow statement", function()
		local function tryErrorReturn()
			local _success, _error = pcall(function()
				error("try error", 0)
			end)
			return true
		end
		expect(tryErrorReturn()).to.equal(true)
		local function catchErrorReturn()
			local _success, _error = pcall(function()
				error("try error", 0)
			end)
			if not _success then
				_success, _error = pcall(function()
					error("catch error", 0)
				end)
			end
			return true
		end
		expect(catchErrorReturn()).to.equal(true)
		local function tryErrorBreak()
			for i = 0, 9 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				break
			end
			return true
		end
		expect(tryErrorBreak()).to.equal(true)
		local function catchErrorBreak()
			for i = 0, 0 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				if not _success then
					_success, _error = pcall(function()
						error("catch error", 0)
					end)
				end
				break
			end
			return true
		end
		expect(catchErrorBreak()).to.equal(true)
		local function tryErrorContinue()
			for i = 0, 0 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				continue
			end
			return true
		end
		expect(tryErrorContinue()).to.equal(true)
		local function catchErrorContinue()
			for i = 0, 0 do
				local _success, _error = pcall(function()
					error("try error", 0)
				end)
				if not _success then
					_success, _error = pcall(function()
						error("catch error", 0)
					end)
				end
				continue
			end
			return true
		end
		expect(catchErrorContinue()).to.equal(true)
	end)
end
