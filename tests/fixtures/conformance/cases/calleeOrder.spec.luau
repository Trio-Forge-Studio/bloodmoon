-- CASE 2
-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local function test()
	do
		local A
		do
			A = setmetatable({}, {
				__tostring = function()
					return "A"
				end,
			})
			A.__index = A
			function A.new(...)
				local self = setmetatable({}, A)
				return self:constructor(...) or self
			end
			function A:constructor(value)
				self.value = value
			end
		end
		local B
		do
			local super = A
			B = setmetatable({}, {
				__tostring = function()
					return "B"
				end,
				__index = super,
			})
			B.__index = B
			function B.new(...)
				local self = setmetatable({}, B)
				return self:constructor(...) or self
			end
			function B:constructor(...)
				super.constructor(self, ...)
			end
		end
		local choices = { A, B }
		local index = 0
		local _exp = choices[index + 1]
		local _original = index
		index += 1
		local instance = _exp.new(_original)
		expect(TS.instanceof(instance, B)).to.equal(false)
		expect(instance.value).to.equal(0)
		expect(index).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 16
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local function first(_strings, value)
			return "first", value
		end
		local function second(_strings, value)
			return "second", value
		end
		local tags = { first, second }
		local index = 0
		local _exp = tags[index + 1]
		local _original = index
		index += 1
		local name, value = _exp({ "", "" }, _original)
		expect(name).to.equal("first")
		expect(value).to.equal(0)
		expect(index).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
local function test()
	do
		local Box
		do
			Box = setmetatable({}, {
				__tostring = function()
					return "Box"
				end,
			})
			Box.__index = Box
			function Box.new(...)
				local self = setmetatable({}, Box)
				return self:constructor(...) or self
			end
			function Box:constructor(value)
				self.value = value
			end
		end
		local function tag(_strings, value)
			return value
		end
		local n = 0
		local function choose()
			n += 1
			return 0
		end
		local boxes = { Box }
		local tags = { tag }
		local _exp = boxes[choose() + 1]
		local _original = n
		n += 1
		expect(_exp.new(_original).value).to.equal(1)
		local _exp_1 = tags[choose() + 1]
		local _original_1 = n
		n += 1
		expect(_exp_1({ "", "" }, _original_1)).to.equal(3)
		expect(n).to.equal(4)
	end
end
return {
	test = test,
}
