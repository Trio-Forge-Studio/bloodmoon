-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a pattern that is a parameter names is kept in no variable of its own: roblox-ts takes it
-- for one that cannot change, except inside a `let`.
local Size
do
	local _inverse = {}
	Size = setmetatable({}, {
		__index = _inverse,
	})
	Size.Long = 0
	_inverse[0] = "Long"
	Size.Thin = 1
	_inverse[1] = "Thin"
end
local function part(_param)
	local size = _param.size
	local w = _param.w
	repeat
		if size == Size.Long then
			return w
		end
		if size == Size.Thin then
			return 2
		end
	until true
end
local function whole(size)
	local _exp = size
	repeat
		if _exp == Size.Long then
			return 1
		end
		if _exp == Size.Thin then
			return 2
		end
	until true
end
local function sums(_param, e)
	local a = _param.a
	local _binding = _param.b
	local c = _binding[1]
	local d = _binding[2]
	if d == nil then
		d = 1
	end
	print(a + next(), c + next(), d + next(), e + next())
	local list = { a, c, e, next() }
	return { list, {
		a = a,
		e = e,
		n = next(),
	} }
end
local function writes(_param)
	local a = _param.a
	local _exp = a
	local _original = a
	a += 1
	print(_exp, _original, a)
	local _exp_1 = a
	a = 3
	local b = _exp_1 + a
	return b
end
local inConst = function(_param, b)
	local a = _param.a
	return { a, b, next() }
end
local inLet = function(_param, b)
	local a = _param.a
	return { a, b, next() }
end
local named = function(_param)
	local a = _param.a
	local held = 1
	local function inner()
		return held
	end
	local Own
	do
		local _inverse = {}
		Own = setmetatable({}, {
			__index = _inverse,
		})
		Own.A = 0
		_inverse[0] = "A"
	end
	local _exp = a
	repeat
		if _exp == Own.A then
			return { inner, held, next() }
		end
	until true
	return { inner, Own, next() }
end
for k, v in pairs({
	a = 1,
}) do
	print(k, v + next())
end
for _, _binding in { { 1, 2 } } do
	local k = _binding[1]
	local v = _binding[2]
	print(k, v + next())
end
local first, second = 1, 2
print(first, second, next())
TS.try(function()
	next()
end, function(e)
	print(e, next())
end)
local run = function()
	TS.try(function()
		next()
	end, function(e)
		print({ e, next() })
	end)
	for _, x in { 1 } do
		print({ x, next() })
	end
end
local Made
do
	Made = setmetatable({}, {
		__tostring = function()
			return "Made"
		end,
	})
	Made.__index = Made
	function Made.new(...)
		local self = setmetatable({}, Made)
		return self:constructor(...) or self
	end
	function Made:constructor(_param, b)
		local a = _param.a
		print({ a, b, next() })
	end
end
inLet = inConst
print(part, whole, sums, writes, named, run, Made)
run()
return nil
