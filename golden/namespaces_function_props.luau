-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A property that a file gives a function of a namespace by a name it works out: that declares nothing. TypeScript 7.1 refuses the
-- plain assignment, `called.foo.bar = 1`.
local called = {}
do
	local _container = called
	local function foo()
	end
	_container.foo = foo
end
(called.foo)[key] = 1
called.foo()
return nil
