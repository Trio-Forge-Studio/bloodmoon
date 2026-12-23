-- Compiled with roblox-ts v3.0.0
local exports = {}
-- Functions, hoisting and destructuring.
exports.counter = 0
local function bump(by)
	if by == nil then
		by = 1
	end
	exports.counter += by
	exports.counter += 1
	return exports.counter
end
local isOdd
local function isEven(n)
	return if n == 0 then true else isOdd(n - 1)
end
function isOdd(n)
	return if n == 0 then false else isEven(n - 1)
end
local late
local early = function()
	return late + 1
end
late = 5
local _binding = {
	a = 1,
	b = 2,
}
local a = _binding.a
local c = _binding.b
local d = _binding.d
if d == nil then
	d = 3
end
local x, y = 1, 2
local list = { 1, 2, 3 }
local _binding_1 = list
local p = _binding_1[1]
local q = _binding_1[3]
local _binding_2 = {
	r = {
		s = 1,
	},
}
local _binding_3 = _binding_2.r
local s = _binding_3.s
local function rest(first, ...)
	local others = { ... }
	return #others + #first
end
local function pat(_param, _param_1)
	local a = _param.a
	local b = _param.b
	if b == nil then
		b = 2
	end
	local m = _param_1[1]
	return a + b + m
end
local obj = {
	n = 1,
	get2 = function(self)
		return self.n
	end,
	arrow = function()
		return 1
	end,
	fn = function(self, z)
		return z
	end,
	["with space"] = 2,
	[5] = "five",
	list = list,
}
obj.n = 2
obj["with space"] = 3
obj:get2()
print(obj:get2() + obj.arrow() + obj:fn(1), obj["with space"], obj[5])
obj.n = nil
local un
local fact
fact = function(n)
	return if n <= 1 then 1 else n * fact(n - 1)
end
local function noop()
end
local function early2(n)
	if n > 1 then
		return nil
	end
	-- trailing comment
end
do
	local scoped = 1
	print(scoped)
end
print(isEven(4), early(), a, c, d, x, y, p, q, s, rest("a", 1, 2), pat({
	a = 1,
}, { 2 }), un, fact(5), (noop()), (early2(1)))
print((1 + 2), list[1], "it's", 'say "hi"', "plain", "tab\t")
exports.bump = bump
return exports
