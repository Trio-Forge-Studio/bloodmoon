-- Compiled with roblox-ts v3.0.0-dev-d850993
local exports = {}
-- 3207: a pattern in `export let`.
local one, two = 1, 2
exports.three = xs[1]
exports.four = xs[3]
if exports.four == nil then
	exports.four = 4
end
local five, six = pair()
exports.a = o.a
local _binding = o.b
exports.c = _binding.c
exports.d = o.d
if exports.d == nil then
	exports.d = 3
end
local _binding_1, _binding_2 = xs, o
exports.seven = _binding_1[1]
exports.eight = _binding_2.a
local _ = xs
local nine, ten = pair()
exports.lone = 1
exports.one += 1
exports.five = 3
exports.two = 3
exports.six = "s"
local _binding_3 = o
local _exp = exports
_exp.a = _binding_3.a
local _exp_1 = exports
local _binding_4 = _binding_3.d
if _binding_4 == nil then
	_binding_4 = 2
end
_exp_1.d = _binding_4
print(exports.one, exports.two, exports.three, exports.four, exports.five, exports.six, exports.a, exports.c, exports.d, exports.seven, exports.eight, nine, ten, exports.lone)
exports.nine = nine
exports.ten = ten
return exports
