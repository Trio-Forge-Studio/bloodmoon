-- CASE 8
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		local function remove(object)
			local _result = object
			if _result ~= nil then
				_result.value = nil
			end
			local _result_1 = object
			if _result_1 ~= nil then
				_result_1.value = nil
			end
			return true
		end
		local object = {
			value = 42,
		}
		expect(remove(object)).to.equal(true)
		expect(object.value).to.equal(nil)
		expect(remove()).to.equal(true)
	end
end
return {
	test = test,
}
-- CASE 21
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = {
				apples = 5,
				bananas = 6,
				pears = 7,
			}
			myTrolly.apples = nil
			-- prettier-ignore
			myTrolly.pears = nil
			expect(myTrolly.apples).to.equal(nil)
			expect(myTrolly.pears).to.equal(nil)
		end
	end
end
return {
	test = test,
}
-- CASE 36
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = {
				apples = 5,
				bananas = 6,
				pears = 7,
			}
			local _result = myTrolly
			if _result ~= nil then
				_result.apples = nil
			end
			-- prettier-ignore
			local _result_1 = myTrolly
			if _result_1 ~= nil then
				_result_1.pears = nil
			end
			expect(myTrolly.apples).to.equal(nil)
			expect(myTrolly.pears).to.equal(nil)
		end
	end
end
return {
	test = test,
}
-- CASE 51
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = {
				apples = 5,
				bananas = 6,
				pears = 7,
			}
			myTrolly.apples = nil
			-- prettier-ignore
			myTrolly.pears = nil
			expect(myTrolly.apples).to.equal(nil)
			expect(myTrolly.pears).to.equal(nil)
		end
	end
end
return {
	test = test,
}
-- CASE 66
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = {
				apples = 5,
				bananas = 6,
				pears = 7,
			}
			local _result = myTrolly
			if _result ~= nil then
				_result.apples = nil
			end
			-- prettier-ignore
			local _result_1 = myTrolly
			if _result_1 ~= nil then
				_result_1.pears = nil
			end
			expect(myTrolly.apples).to.equal(nil)
			expect(myTrolly.pears).to.equal(nil)
		end
	end
end
return {
	test = test,
}
-- CASE 81
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = {
				apples = 5,
				bananas = 6,
			}
			myTrolly.apples = nil
			local _result = myTrolly
			if _result ~= nil then
				_result.apples = nil
			end
			local _result_1 = myTrolly
			if _result_1 ~= nil then
				_result_1.apples = nil
			end
			local _result_2 = myTrolly
			if _result_2 ~= nil then
				_result_2.apples = nil
			end
			expect(myTrolly.bananas).to.equal(6)
		end
	end
end
return {
	test = test,
}
-- CASE 95
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrollies = {
				c = {
					apples = 5,
					bananas = 6,
				},
			}
			myTrollies.c.apples = nil
			expect(myTrollies.c.apples).to.equal(nil)
		end
	end
end
return {
	test = test,
}
-- CASE 115
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = {
				apples = 5,
				bananas = 6,
				pears = 7,
			}
			myTrolly.apples = nil
			expect(true).to.equal(true)
			-- prettier-ignore
			myTrolly.pears = nil
			expect(true).to.equal(true)
		end
	end
end
return {
	test = test,
}
-- CASE 127
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = getFruitsOrUndefined()
			local _result = myTrolly
			if _result ~= nil then
				_result.apples = nil
			end
			expect(true).to.equal(true)
			-- prettier-ignore
			local _result_1 = myTrolly
			if _result_1 ~= nil then
				_result_1.pears = nil
			end
			expect(true).to.equal(true)
		end
	end
end
return {
	test = test,
}
-- CASE 135
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = {
				apples = 5,
				bananas = 6,
				pears = 7,
			}
			myTrolly.apples = nil
			expect(true).to.equal(true)
			-- prettier-ignore
			myTrolly.apples = nil
			expect(true).to.equal(true)
		end
	end
end
return {
	test = test,
}
-- CASE 147
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	-- we use this function as otherwise TypeScript will evaluate the type of the variable and determine if it's possible to perform optional chaining on it.
	local function getFruitsOrUndefined()
		return nil
	end
	do
		do
			local myTrolly = getFruitsOrUndefined()
			local _result = myTrolly
			if _result ~= nil then
				_result.apples = nil
			end
			expect(true).to.equal(true)
			-- prettier-ignore
			local _result_1 = myTrolly
			if _result_1 ~= nil then
				_result_1.pears = nil
			end
			expect(true).to.equal(true)
		end
	end
end
return {
	test = test,
}
