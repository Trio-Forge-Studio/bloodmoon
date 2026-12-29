-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- The default of a name in a pattern that is assigned, `({ a = b } = from)`, where `a` or `b` is exported and changes. roblox-ts
-- takes the `b` for the `a` there, or for a global.
exports.a = 1
exports.b = 2
local c = 3
local none = function()
	return {}
end
exports.a = none().a
if exports.a == nil then
	exports.a = c
end
print(exports.a)
c = none().c
if c == nil then
	c = exports.b
end
print(c)
local _binding = none()
local _exp = exports
local _binding_1 = _binding.a
if _binding_1 == nil then
	_binding_1 = c
end
_exp.a = _binding_1
local _exp_1 = exports
local _binding_2 = _binding.b
if _binding_2 == nil then
	_binding_2 = exports.a
end
_exp_1.b = _binding_2
local _binding_3 = _binding.c
if _binding_3 == nil then
	_binding_3 = exports.b
end
c = _binding_3
print(exports.a, exports.b, c)
exports.b = 5
exports.a = none().a
if exports.a == nil then
	exports.a = exports.b
end
print(exports.a, exports.b)
local _binding_4 = none()
local _exp_2 = exports
local _binding_5 = _binding_4.a
if _binding_5 == nil then
	_binding_5 = exports.b
end
_exp_2.a = _binding_5
local _exp_3 = exports
local _binding_6 = _binding_4.b
if _binding_6 == nil then
	_binding_6 = 7
end
_exp_3.b = _binding_6
print(exports.a, exports.b)
-- Deeper, in a list, and in the head of a loop.
local _binding_7 = none()
local _binding_8 = _binding_7.at
if _binding_8 == nil then
	_binding_8 = {}
end
local _exp_4 = exports
local _binding_9 = _binding_8.a
if _binding_9 == nil then
	_binding_9 = c
end
_exp_4.a = _binding_9
local _binding_10 = _binding_8.c
if _binding_10 == nil then
	_binding_10 = exports.b
end
c = _binding_10
print(exports.a, c)
local _binding_11 = {
	at = {
		a = 1,
	},
}
local _binding_12 = _binding_11.at
if _binding_12 == nil then
	_binding_12 = {}
end
local _binding_13 = _binding_12.at
if _binding_13 == nil then
	_binding_13 = {}
end
local _exp_5 = exports
local _binding_14 = _binding_13.b
if _binding_14 == nil then
	_binding_14 = c
end
_exp_5.b = _binding_14
local _binding_15 = _binding_11.c
if _binding_15 == nil then
	_binding_15 = exports.a
end
c = _binding_15
print(exports.b, c)
local _binding_16 = {}
local _exp_6 = exports
local _binding_17 = _binding_16[1]
if _binding_17 == nil then
	_binding_17 = c
end
_exp_6.a = _binding_17
local _binding_18 = _binding_16[2]
if _binding_18 == nil then
	_binding_18 = exports.b
end
c = _binding_18
print(exports.a, c)
local _binding_19, _binding_20 = none()
local _exp_7 = exports
local _binding_21 = _binding_19.a
if _binding_21 == nil then
	_binding_21 = exports.b
end
_exp_7.a = _binding_21
local _exp_8 = exports
if _binding_20 == nil then
	_binding_20 = exports.a
end
_exp_8.b = _binding_20
print(exports.a, exports.b)
for _, _binding_22 in { none(), {
	a = 8,
}, {
	c = 9,
} } do
	local _exp_9 = exports
	local _binding_23 = _binding_22.a
	if _binding_23 == nil then
		_binding_23 = exports.b
	end
	_exp_9.a = _binding_23
	local _binding_24 = _binding_22.c
	if _binding_24 == nil then
		_binding_24 = exports.a
	end
	c = _binding_24
	print(exports.a, c)
end
-- What works something out, and `undefined`.
local calls = 0
local following = function()
	calls += 1
	return calls
end
exports.a = none().a
if exports.a == nil then
	exports.a = following()
end
exports.a = ({
	a = 10,
}).a
if exports.a == nil then
	exports.a = following()
end
print(exports.a, calls)
local maybe = 4
maybe = none().a
if maybe == nil then
	maybe = nil
end
print(maybe)
do
	local a = 1
	a = none().a
	if a == nil then
		a = undefined
	end
	print(a)
	a = none().a
	if a == nil then
		a = exports.b
	end
	print(a)
end
-- The name of a namespace's own.
local Held = {}
do
	local _container = Held
	_container.a = 11
	_container.d = 12
	local function read(from)
		_container.a = from.a
		if _container.a == nil then
			_container.a = _container.d
		end
		_container.d = from.d
		if _container.d == nil then
			_container.d = exports.b
		end
		return table.concat({ _container.a, _container.d }, ",")
	end
	_container.read = read
end
print(Held.read({}), Held.read({
	a = 13,
	d = 14,
}))
local function read(from)
	local own = 15
	local _binding_22 = from
	local _exp_9 = exports
	local _binding_23 = _binding_22.a
	if _binding_23 == nil then
		_binding_23 = own
	end
	_exp_9.a = _binding_23
	local _exp_10 = exports
	local _binding_24 = _binding_22.b
	if _binding_24 == nil then
		_binding_24 = own
	end
	_exp_10.b = _binding_24
	local _binding_25 = _binding_22.c
	if _binding_25 == nil then
		_binding_25 = exports.b
	end
	own = _binding_25
	return table.concat({ exports.a, exports.b, own }, ",")
end
print(read({}), read({
	a = 1,
	c = 2,
}))
exports.read = read
return exports
