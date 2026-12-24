-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A property that a file gives a function of a namespace: roblox-ts takes the assignment for the
-- declaration of the namespace, and declares its name there.
local real = {}
do
	local _container = real
	local function foo()
	end
	_container.foo = foo
	local In = {}
	do
		local _container_1 = In
		local function g()
		end
		_container_1.g = g
	end
	_container.In = In
	local h = function() end
	_container.h = h
end
local used = {}
do
	local _container = used
	local function foo()
	end
	_container.foo = foo
end
local plain = {}
do
	local _container = plain
	local function foo()
	end
	_container.foo = foo
end
local real
real.foo()
real.foo.bar = 1
real.foo.bar = 2
real.foo()
local app
app.foo.bar = (function()
	return 1
end)()
app.foo()
local used
local early = function()
	return used.foo()
end
early()
used.foo.count = 1
if plain.foo then
	plain.foo.inner = 1
end
plain.foo()
real.In.g.deep = 1
real.In.g()
local In
local deep = {}
do
	local _container = deep
	local before = function()
		return In.g()
	end
	_container.before = before
	In = {}
	do
		local _container_1 = In
		local function g()
		end
		_container_1.g = g
	end
	_container.In = In
	In.g()
end
local deep
deep.In.g.z = 1
deep.In.g()
local called = {}
do
	local _container = called
	local function foo()
	end
	_container.foo = foo
end
(called.foo)[key] = 1
called.foo()
local chained = {}
do
	local _container = chained
	local function foo()
	end
	_container.foo = foo
end
local other = 1
local chained
local _exp = chained.foo
_exp.first = 2
other = _exp.first
print(other)
local wrapped = {}
do
	local _container = wrapped
	local function foo()
	end
	_container.foo = foo
end
wrapped.foo.first = 2
local blocks = {}
do
	local _container = blocks
	local function foo()
	end
	_container.foo = foo
end
do
	blocks.foo.first = 2
	blocks.foo()
end
return {
	early = early,
}
