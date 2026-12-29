-- Compiled with roblox-ts v3.0.0-dev-d850993
local Outer = {}
do
	local _container = Outer
	local Inner = {}
	do
		local _container_1 = Inner
		_container_1.n = 0
		local function bump()
			_container_1.n += 1
			return _container_1.n
		end
		_container_1.bump = bump
	end
	_container.Inner = Inner
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		Kind.A = 0
		_inverse[0] = "A"
		Kind.B = 1
		_inverse[1] = "B"
	end
	_container.Kind = Kind
	local I = Inner
	I.bump()
	print(I.n)
end
local Inner = Outer.Inner
local Shape = Outer.Inner.Shape
local Kind = Outer.Kind
local Fixed = Outer.Fixed
local Whole = Outer
local shape = {
	side = 1,
}
local again = shape
local kind = Kind.B
if kind == Kind.B then
	kind = Whole.Kind.A
end
print(Inner.bump(), Inner.n, again.side, kind, 4)
Inner.n = 10
print(Outer.Inner.bump())
local Again = {}
do
	local _container = Again
	local Same = Outer.Inner
	_container.Same = Same
	local Hidden = Outer.Kind
	print(Same.n, Hidden.A)
end
local Up = Again.Same
local Letters = Again
print(Again.Same.bump(), Up.n)
local Soon
local function useAlias()
	return Soon.a
end
local After = {}
do
	local _container = After
	local In = {}
	do
		local _container_1 = In
		local a = 1
		_container_1.a = a
	end
	_container.In = In
end
Soon = After.In
print(useAlias())
return {
	Again = Again,
	Up = Up,
	Letters = Letters,
}
