-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Decorators after `export`, and generic functions as the first type argument.
local seen = {}
local function mark(name)
	return function(_)
		table.insert(seen, name)
	end
end
local A
do
	A = {}
	function A:constructor()
	end
	A.made = 1
	local _decorator = mark("a")
	A = mark("b")(A) or A
	A = _decorator(A) or A
end
local C
do
	local super = A
	C = setmetatable({}, {
		__tostring = function()
			return "C"
		end,
		__index = super,
	})
	C.__index = C
	function C.new(...)
		local self = setmetatable({}, C)
		return self:constructor(...) or self
	end
	function C:constructor(...)
		super.constructor(self, ...)
	end
	C = mark("c")(C) or C
end
local D
do
	D = setmetatable({}, {
		__tostring = function()
			return "D"
		end,
	})
	D.__index = D
	function D.new(...)
		local self = setmetatable({}, D)
		return self:constructor(...) or self
	end
	function D:constructor()
	end
	D = mark("d")(D) or D
end
local function on(value)
	return value
end
local same = on(function(x)
	return x
end)
local all = {}
all[same] = "same"
local shifted = bit32.lshift(1, 2)
local list = { same }
print(table.concat(seen, ","), A.made, C.new() ~= nil, D.new() ~= nil)
print(same(3), (all[same]), shifted, #list)
return {
	A = A,
	C = C,
	D = D,
}
