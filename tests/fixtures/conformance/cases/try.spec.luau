-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local events = {}
		local function run()
			local _exitType, _returns = TS.try(function()
				table.insert(events, "try")
				return TS.TRY_RETURN, table.pack(nil)
			end, nil, function()
				table.insert(events, "finally")
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
			table.insert(events, "after")
		end
		expect(run()).to.equal(nil)
		expect(table.concat(events, ",")).to.equal("try,finally")
	end
end
return {
	test = test,
}
-- CASE 18
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local x = 123
		TS.try(function()
			x = 456
		end, function(e) end)
		expect(x).to.equal(456)
	end
end
return {
	test = test,
}
-- CASE 26
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local exception
			TS.try(function()
				error("bar")
			end, function(e)
				exception = e
			end)
			return exception
		end
		expect(foo()).to.be.a("string")
		expect((string.find(tostring((foo())), "bar"))).to.be.ok()
	end
end
return {
	test = test,
}
-- CASE 40
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local exception
			TS.try(function()
				error({})
			end, function(e)
				exception = e
			end)
			return exception
		end
		expect(foo()).to.be.a("table")
	end
end
return {
	test = test,
}
-- CASE 53
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local _exitType, _returns = TS.try(function()
				return TS.TRY_RETURN, table.pack("foo")
			end, function(e) end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		expect(foo()).to.equal("foo")
	end
end
return {
	test = test,
}
-- CASE 62
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local _exitType, _returns = TS.try(function()
				error(nil)
			end, function()
				return TS.TRY_RETURN, table.pack("foo")
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		expect(foo()).to.equal("foo")
	end
end
return {
	test = test,
}
-- CASE 73
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local _exitType, _returns = TS.try(function()
				return TS.TRY_RETURN, table.pack(1)
			end, nil, function()
				return TS.TRY_RETURN, table.pack(2)
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		expect(foo()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 84
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local x = 0
		for i = 0, 1 do
			x += 1
			local _exitType, _returns = TS.try(function()
				return TS.TRY_BREAK
			end, function(e) end)
			if _exitType then
				break
			end
		end
		expect(x).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 95
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local x = 0
		for i = 0, 1 do
			if i % 2 == 0 then
				local _exitType, _returns = TS.try(function()
					return TS.TRY_CONTINUE
				end, function(e) end)
				if _exitType then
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
-- CASE 108
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local exception
			TS.try(function()
				error("bar")
			end, function()
				exception = "abc"
			end)
			return exception
		end
		expect(foo()).to.equal("abc")
	end
end
return {
	test = test,
}
-- CASE 121
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local values = {}
		TS.try(function()
			table.insert(values, "A")
			error("bar")
		end, function()
			table.insert(values, "B")
		end, function()
			table.insert(values, "C")
		end)
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("B")
		expect(values[3]).to.equal("C")
	end
end
return {
	test = test,
}
-- CASE 136
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local values = {}
		TS.try(function()
			table.insert(values, "A")
		end, nil, function()
			table.insert(values, "C")
		end)
		expect(values[1]).to.equal("A")
		expect(values[2]).to.equal("C")
	end
end
return {
	test = test,
}
-- CASE 147
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local _exitType, _returns = TS.try(function()
				local _exitType_1, _returns_1 = TS.try(function()
					return TS.TRY_RETURN, table.pack("foo")
				end, function(e) end)
				if _exitType_1 then
					return _exitType_1, _returns_1
				end
			end, function(e) end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		expect(foo()).to.be.a("string")
	end
end
return {
	test = test,
}
-- CASE 158
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local x = 0
		for i = 0, 1 do
			x += 1
			local _exitType, _returns = TS.try(function()
				local _exitType_1, _returns_1 = TS.try(function()
					return TS.TRY_BREAK
				end, function(e) end)
				if _exitType_1 then
					return _exitType_1
				end
			end, function(e) end)
			if _exitType then
				break
			end
		end
		expect(x).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 171
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local x = 0
		for i = 0, 1 do
			if i % 2 == 0 then
				local _exitType, _returns = TS.try(function()
					local _exitType_1, _returns_1 = TS.try(function()
						return TS.TRY_CONTINUE
					end, function(e) end)
					if _exitType_1 then
						return _exitType_1
					end
				end, function(e) end)
				if _exitType then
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
-- CASE 186
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local x = 0
			for i = 0, 9 do
				local _exitType, _returns = TS.try(function()
					if i == 5 then
						return TS.TRY_RETURN, table.pack(x)
					elseif i % 2 == 0 then
						return TS.TRY_CONTINUE
					end
					x += 1
				end, function() end)
				if _exitType == TS.TRY_RETURN then
					return unpack(_returns, 1, _returns.n)
				elseif _exitType then
					continue
				end
			end
		end
		expect(foo()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 204
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			local x = 0
			local _exitType, _returns = TS.try(function()
				for i = 0, 9 do
					local _exitType_1, _returns_1 = TS.try(function()
						if i == 5 then
							return TS.TRY_RETURN, table.pack(x)
						elseif i % 2 == 0 then
							return TS.TRY_CONTINUE
						end
						x += 1
					end, function() end)
					if _exitType_1 == TS.TRY_RETURN then
						return _exitType_1, _returns_1
					elseif _exitType_1 then
						continue
					end
				end
			end, function() end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		expect(foo()).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 224
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			TS.try(function()
				error("bar")
			end, nil, function() end)
		end
		expect(function()
			return foo()
		end).to.throw("bar")
	end
end
return {
	test = test,
}
-- CASE 235
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local array = {}
		TS.try(function()
			local condition = true
			TS.try(function()
				table.insert(array, 1)
				if condition then
					error("error")
				end
				table.insert(array, 999)
			end, function()
				table.insert(array, 2)
			end, function()
				table.insert(array, 3)
			end)
		end, function() end)
		expect(array[1]).to.equal(1)
		expect(array[2]).to.equal(2)
		expect(array[3]).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 255
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local array = {}
		TS.try(function()
			local condition = true
			TS.try(function()
				table.insert(array, 1)
				if condition then
					error("error")
				end
				table.insert(array, 999)
			end, nil, function()
				table.insert(array, 2)
			end)
		end, function() end)
		expect(array[1]).to.equal(1)
		expect(array[2]).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 272
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local ranFinally = false
		TS.try(function()
			TS.try(function()
				error("try error")
			end, function()
				error("catch error")
			end, function()
				ranFinally = true
			end)
		end, function() end)
		expect(ranFinally).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 287
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function foo()
			TS.try(function() end, nil, function()
				error("bar")
			end)
		end
		expect(function()
			return foo()
		end).to.throw("bar")
	end
end
return {
	test = test,
}
-- CASE 298
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local function tryErrorReturn()
			local _exitType, _returns = TS.try(function()
				error("try error")
			end, nil, function()
				return TS.TRY_RETURN, table.pack(true)
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
			return false
		end
		expect(tryErrorReturn()).to.equal(true)
		local function catchErrorReturn()
			local _exitType, _returns = TS.try(function()
				error("try error")
			end, function()
				error("catch error")
			end, function()
				return TS.TRY_RETURN, table.pack(true)
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
			return false
		end
		expect(catchErrorReturn()).to.equal(true)
		local function tryErrorBreak()
			for i = 0, 9 do
				local _exitType, _returns = TS.try(function()
					error("try error")
				end, nil, function()
					return TS.TRY_BREAK
				end)
				if _exitType then
					break
				end
				return false
			end
			return true
		end
		expect(tryErrorBreak()).to.equal(true)
		local function catchErrorBreak()
			for i = 0, 0 do
				local _exitType, _returns = TS.try(function()
					error("try error")
				end, function()
					error("catch error")
				end, function()
					return TS.TRY_BREAK
				end)
				if _exitType then
					break
				end
				return false
			end
			return true
		end
		expect(catchErrorBreak()).to.equal(true)
		local function tryErrorContinue()
			for i = 0, 0 do
				local _exitType, _returns = TS.try(function()
					error("try error")
				end, nil, function()
					return TS.TRY_CONTINUE
				end)
				if _exitType then
					continue
				end
				return false
			end
			return true
		end
		expect(tryErrorContinue()).to.equal(true)
		local function catchErrorContinue()
			for i = 0, 0 do
				local _exitType, _returns = TS.try(function()
					error("try error")
				end, function()
					error("catch error")
				end, function()
					return TS.TRY_CONTINUE
				end)
				if _exitType then
					continue
				end
				return false
			end
			return true
		end
		expect(catchErrorContinue()).to.equal(true)
	end
end
return {
	test = test,
}
