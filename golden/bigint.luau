-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `bigint` as a type: roblox-ts has no literals of it, but takes the values something else gives.
take(N.x)
take(N.f(a))
local function case0()
	local x = nil
end
local function case1()
	local x = a
	x = c
end
local function case2()
	local x = anyV
end
local function case3()
	local x = nil
end
local function case4()
	local x = a
end
local function case5()
	local x = a
end
local function case6()
	local x = a
end
local function case7()
	local x = opt
end
local function case8()
	local x = a
end
local function case9()
	local x = a
end
local function case10()
	take(a)
end
local function case11()
	local x = gen(a)
	take(x)
end
local function case12()
	local x = id(a)
	take(x)
end
local function case13()
	local x = nil
	take(x)
end
local function case14()
	local x = nil
	take(x)
end
local function case15()
	local x = nil
	take(x)
	local y = x
end
local function case16()
	local x = nil
end
local function case17()
	local x = nil
end
local function case18()
	local x = bit32.bnot(a)
end
local function case19()
	local x = not a
end
local function case20()
	print(not a)
end
local function case21()
	if a then
		print(1)
	end
end
local function case22()
	while a do
		print(1)
	end
end
local function case23()
	local x = if a then 1 else 2
end
local function case24()
	local x = a and 1
end
local function case25()
	local x = a or 1
end
local function case26()
	local x = opt or a
	take(x)
end
local function case27()
	local x = opt and 1
end
local function case28()
	if opt then
		take(opt)
	end
end
local function case29()
	if opt ~= nil then
		take(opt)
	end
end
local function case30()
	local _ = a + c
end
local function case31()
	local x = a + c
	take(x)
end
local function case32()
	local x = a - c
	take(x)
end
local function case33()
	local x = a * c
	take(x)
end
local function case34()
	local x = a / c
	take(x)
end
local function case35()
	local x = a % c
	take(x)
end
local function case36()
	local x = a ^ c
	take(x)
end
local function case37()
	local x = bit32.bor(a, c)
	take(x)
end
local function case38()
	local x = bit32.band(a, c)
	take(x)
end
local function case39()
	local x = bit32.bxor(a, c)
	take(x)
end
local function case40()
	local x = bit32.lshift(a, c)
	take(x)
end
local function case41()
	local x = bit32.arshift(a, c)
	take(x)
end
local function case42()
	local x = tostring(a) .. s
	local _ = #x
end
local function case43()
	local x = s .. tostring(a)
	local _ = #x
end
local function case44()
	local x = `{a}`
	local _ = #x
end
local function case45()
	local x = "1"
end
local function case46()
	local x = "-1"
end
local function case47()
	local x = "a10"
end
local function case48()
	local x = "1"
end
local function case49()
	local x = "2"
end
local function case50()
	local x = nil
	take(x)
end
local function case51()
	local x = nil
end
local function case52()
	local x = a
	x += 1
end
local function case53()
	local x = a
	x += 1
end
local function case54()
	local x = a
	x -= 1
end
local function case55()
	local x = a
	x += c
end
local function case56()
	local x = a
	x -= c
end
local function case57()
	local x = a
	x *= c
end
local function case58()
	local x = a
	x = bit32.bor(x, c)
end
local function case59()
	local x = a
	x ^= c
end
local function case60()
	local x = a
	if x == nil then
		x = c
	end
end
local function case61()
	local x = opt
	if x == nil then
		x = c
	end
	take(x)
end
local function case62()
	local x = opt
	if not x then
		x = c
	end
	take(x)
end
local function case63()
	local x = s
	x ..= tostring(a)
	local _ = #x
end
local function case64()
	print(n >= a)
end
local function case65()
	print(a == c)
end
local function case66()
	print(a == nil)
end
local function case67()
	print(nb == a)
end
local function case68()
	if type(u) == "string" then
		local _ = #u
	else
		take(u)
	end
end
local function case69()
	if type(nb) == "number" then
		print(nb + 1)
	else
		take(nb)
	end
end
local function case70()
	print(typeof(a))
end
local function case71()
	repeat
		if a == c then
			print(1)
			break
		end
		print(2)
	until true
end
local function case72()
	local _ = a
end
local function case73()
	local x = 2
end
local function case74()
	local x = 1
end
local function case75()
	local x = 2
end
local function case76()
	local x = 1
end
local function case77()
	local x = 2
end
local function case78()
	local x = 1
end
local function case79()
	local x = a
end
local function case80()
	local x = a
end
local function case81()
	local x = nil
	take(x)
	local _ = x._brand
end
local function case82()
	local x = nil
	local y = x
end
local function case83()
	local x = {
		a = a,
	}
	take(x.a)
end
local function case84()
	local x = { a, c }
	take(x[1])
end
local function case85()
	local m = {}
	m[a] = "x"
	local _ = m[c]
end
local function case86()
	local m = {
		[a] = true,
	}
	local _ = m[c] ~= nil
end
local function case87()
	local function f(x)
		return x
	end
	take(f(a))
end
local function case88()
	local function f(x)
		if x == nil then
			x = a
		end
		return x
	end
	f()
end
local function case89()
	local f = function(x)
		return x
	end
	f(a)
end
local function case90()
	local C
	do
		C = setmetatable({}, {
			__tostring = function()
				return "C"
			end,
		})
		C.__index = C
		function C.new(...)
			local self = setmetatable({}, C)
			return self:constructor(...) or self
		end
		function C:constructor()
			self.x = a
		end
		function C:m()
			return self.x
		end
	end
	take(C.new():m())
end
local function case91()
	local x = nil
	take(x)
end
local function case92()
	local x = a
end
local function case93()
	local x = nb
	take(x)
end
local function case94()
	local x = unk
	take(x)
end
local function case95()
	local x = a
end
local function case96()
	local x = a
end
local function case97()
	local x = a
end
local function case98()
	print(a)
end
local function case99()
	local _ = #tostring(a)
end
local function case100()
	tonumber(a)
end
local function case101()
	local x = c
	take(x)
end
local function case102()
	local x
	x = a
	take(x)
end
local function case103()
	local x = if b then a else s
	if type(x) == "string" then
		local _ = #x
	else
		take(x)
	end
end
local function case104()
	local function f(x)
		return x + x
	end
	take(f(a))
end
local function case105()
	local function f(x)
		return x
	end
end
local function case106()
	local _ = a
	local _1 = nil
end
local function case107()
	error(a)
end
local function case108()
	local f = function(x)
		if x == nil then
			local y = x
		end
	end
end
local function case109()
	local f = function(...)
		local args = { ... }
		return args[1]
	end
	take(f(a, a))
end
local function case110()
	local x = { a }
	local _arg0 = function(v)
		return take(v)
	end
	for _k, _v in x do
		_arg0(_v, _k - 1, x)
	end
end
local function case111()
	local x = {}
	if x.a then
		take(x.a)
	end
end
local function case112()
	local x = {}
	take(x.a)
end
local function case113()
	local x = a
	take(x)
end
local function case114()
	local x = {
		a = a,
	}
	take(x.a)
end
local function case115()
	local x = "1"
end
local function case116()
	local _ = opt
	take(opt)
end
local function case117()
	local _ = ({
		[a] = 1,
	})[c]
end
local function case118()
	local x = `{a}`
end
local function case119()
	local x = "0x10"
end
local function case120()
	local x = "-0"
end
local function case121()
	local x = "q"
end
local function case122()
	local x = "true"
end
local function case123()
	local x = nil
end
local function case124()
	local x = {
		a = a,
	}
	x.a += 1
end
local function case125()
	local x = nb
	x += 1
end
local function case126()
	local _ = tostring(u) .. "a"
end
local function case127()
	local function f(x)
		local _ = x - 1
	end
end
local function case128()
	local function f(x)
		local y = x
		y += 1
	end
end
local function case129()
	local x = a
end
local function case130()
	local x = nil
end
local function case131()
	local x = `{nil}`
end
local function case132()
	local x = `a{nil}`
end
local function case134()
	local E
	do
		local _inverse = {}
		E = setmetatable({}, {
			__index = _inverse,
		})
		E.A = -1
		_inverse[-1] = "A"
		E.B = 1
		_inverse[1] = "B"
		E.C = -1
		_inverse[-1] = "C"
	end
	local x = -1
end
local function case135()
	local x = -1
end
return nil
