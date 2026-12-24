-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `import a = M` where the name means something else too.
local foo = m1
local foo
do
	foo = setmetatable({}, {
		__tostring = function()
			return "foo"
		end,
	})
	foo.__index = foo
	function foo.new(...)
		local self = setmetatable({}, foo)
		return self:constructor(...) or self
	end
	function foo:constructor()
	end
end
print(foo.new())
local a = 1
local a = M
print(a)
local Z = {}
do
	local _container = Z
	local M = {}
	do
		local _container_1 = M
		local function bar()
			return ""
		end
		_container_1.bar = bar
	end
	_container.M = M
end
local A = {}
do
	local _container = A
	local M = {}
	do
		local _container_1 = M
		local M = Z.M
		local function bar()
		end
		_container_1.bar = bar
		local m = {
			size = 1,
		}
		_container_1.m = m
		print(M.bar())
	end
	_container.M = M
end
local Values = {}
do
	local _container = Values
	local v = 1
	_container.v = v
end
local v = Values.v
local s = "a"
print(v, s)
return {
	A = A,
	s = s,
}
