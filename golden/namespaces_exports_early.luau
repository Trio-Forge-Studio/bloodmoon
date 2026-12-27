-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- The same as namespaces_exports_lost for what is no class: roblox-ts exports a `const` or an enum behind the first statement of its
-- name, and a namespace that only holds types is one. A function is exported behind itself wherever it stands, a `let` lives in
-- the table, and a file exports all at its end.
local Const = {}
do
	local _container = Const
	_container.C = C
	local before = 1
	_container.before = before
	local C = 2
	local beside = 3
	_container.beside = beside
	local after = C + beside
	_container.after = after
end
local Let = {}
do
	local _container = Let
	_container.C = 2
	_container.C += 1
end
local Pattern = {}
do
	local _container = Pattern
	_container.C = C
	_container.D = D
	local C, other = 2, 3
	_container.other = other
	local _binding = {
		held = {
			D = nil,
		},
	}
	local _binding_1 = _binding.held
	local D = _binding_1.D
	if D == nil then
		D = 4
	end
end
local Func = {}
do
	local _container = Func
	local function C()
		return 2
	end
	_container.C = C
end
local Two = {}
do
	local _container = Two
	_container.C = C
	local C = {
		id = 2,
	}
end
local Behind = {}
do
	local _container = Behind
	local C = 2
	_container.C = C
end
local Between = {}
do
	local _container = Between
	_container.C = C
	local C = 2
end
local Enumerated = {}
do
	local _container = Enumerated
	_container.C = C
	local C
	do
		local _inverse = {}
		C = setmetatable({}, {
			__index = _inverse,
		})
		C.One = 0
		_inverse[0] = "One"
	end
end
local Declared = {}
do
	local _container = Declared
	local C = 2
	_container.C = C
end
local Apart = {}
do
	local _container = Apart
	local C = 2
	local read = C
	_container.read = read
end
local Outer = {}
do
	local _container = Outer
	local Inner = {}
	do
		local _container_1 = Inner
		_container_1.C = C
		local C = 2
	end
	_container.Inner = Inner
end
local Hidden = {}
do
	local _container = Hidden
	local C = 2
	local read = C
	_container.read = read
end
print("Const", Const.C ~= nil, Const.before, Const.beside, Const.after)
print("Let", Let.C)
print("Pattern", Pattern.C ~= nil, Pattern.D ~= nil, Pattern.other)
print("Func", Func.C())
print("Two", Two.C ~= nil)
print("Behind", Behind.C)
print("Between", Between.C ~= nil)
print("Enumerated", Enumerated.C ~= nil)
print("Declared", Declared.C)
print("Apart", Apart.C ~= nil, Apart.read)
print("Outer", Outer.Inner.C ~= nil)
print("Hidden", Hidden.read)
local Top = 2
exports.TopLet = 3
local TopPattern = 4
local function TopFunc()
	return 5
end
exports.TopFunc = TopFunc
exports.Top = Top
exports.TopPattern = TopPattern
return exports
