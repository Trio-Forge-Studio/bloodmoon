-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Declarations that stand where a block would.
if go then
	local A1
	do
		A1 = setmetatable({}, {
			__tostring = function()
				return "A1"
			end,
		})
		A1.__index = A1
		function A1.new(...)
			local self = setmetatable({}, A1)
			return self:constructor(...) or self
		end
		function A1:constructor()
			self.x = 1
		end
	end
end
print(A1.new().x)
if go then
	local A2
	do
		A2 = setmetatable({}, {
			__tostring = function()
				return "A2"
			end,
		})
		A2.__index = A2
		function A2.new(...)
			local self = setmetatable({}, A2)
			return self:constructor(...) or self
		end
		function A2:constructor()
			self.x = 1
		end
	end
else
	local B2
	do
		local super = A1
		B2 = setmetatable({}, {
			__tostring = function()
				return "B2"
			end,
			__index = super,
		})
		B2.__index = B2
		function B2.new(...)
			local self = setmetatable({}, B2)
			return self:constructor(...) or self
		end
		function B2:constructor(...)
			super.constructor(self, ...)
			self.y = 2
		end
	end
end
while go do
	local A3
	do
		A3 = setmetatable({}, {
			__tostring = function()
				return "A3"
			end,
		})
		A3.__index = A3
		function A3.new(...)
			local self = setmetatable({}, A3)
			return self:constructor(...) or self
		end
		function A3:constructor()
		end
		A3.s = 1
	end
end
for _, x in { 1, 2 } do
	local A4
	do
		A4 = setmetatable({}, {
			__tostring = function()
				return "A4"
			end,
		})
		A4.__index = A4
		function A4.new(...)
			local self = setmetatable({}, A4)
			return self:constructor(...) or self
		end
		function A4:constructor()
			self.v = x
		end
	end
end
for i = 0, 1 do
	local A5
	do
		A5 = setmetatable({}, {
			__tostring = function()
				return "A5"
			end,
		})
		A5.__index = A5
		function A5.new(...)
			local self = setmetatable({}, A5)
			return self:constructor(...) or self
		end
		function A5:constructor()
			self.v = i
		end
	end
end
if go then
	local E1
	do
		local _inverse = {}
		E1 = setmetatable({}, {
			__index = _inverse,
		})
		E1.A = 0
		_inverse[0] = "A"
		E1.B = 1
		_inverse[1] = "B"
	end
else
	local E2
	do
		local _inverse = {}
		E2 = setmetatable({}, {
			__index = _inverse,
		})
		E2.C = 0
		_inverse[0] = "C"
	end
end
if go then
	local function f1()
		return 1
	end
end
print(f1())
local function g()
	return h()
end
repeat
	do
		local A6
		do
			A6 = setmetatable({}, {
				__tostring = function()
					return "A6"
				end,
			})
			A6.__index = A6
			function A6.new(...)
				local self = setmetatable({}, A6)
				return self:constructor(...) or self
			end
			function A6:constructor()
				self.x = 1
			end
		end
	end
until not go
local function f2()
	if go then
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
			function A:constructor()
			end
			function A:m()
				return A.new()
			end
		end
	else
		print("x")
	end
	return 1
end
f2()
for a, b in pairs({
	x = 1,
}) do
	local A7
	do
		A7 = setmetatable({}, {
			__tostring = function()
				return "A7"
			end,
		})
		A7.__index = A7
		function A7.new(...)
			local self = setmetatable({}, A7)
			return self:constructor(...) or self
		end
		function A7:constructor()
			self.v = b
			self.k = a
		end
	end
end
return nil
