-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local function a(n)
	n = 1
	while num() > 2 do
		n = n + 1
	end
	return n
end
local function b(s)
	s = "a"
	for _, x in { 1, 2 } do
		print(#s)
		s = "b"
	end
	return s
end
local function c(s)
	s = nil
	for i = 0, 2 do
		if not (s ~= 0 and s == s and s) then
			print(1)
		end
		s = 1
	end
	return s
end
local function d(s)
	s = 1
	repeat
		do
			local t = s
			print(t + 1)
			s = num()
		end
	until not (num() > 3)
	return s
end
local function e(s)
	s = ""
	while true do
		if s ~= "" and s then
			print(#s)
		end
		if num() > 3 then
			s = "x"
			continue
		end
		s = nil
		if num() > 4 then
			break
		end
		s = text()
	end
	return s
end
local function f(s)
	s = 1
	while num() > 1 do
		while num() > 2 do
			s += 1
		end
		s = s * 2
	end
	return s
end
local function g(n)
	local at = n
	while at do
		print(at.v)
		at = at.next
	end
	local q = n
	while q.next do
		q = q.next
	end
	return q.v
end
local function h(s)
	s = 1
	s += 1
	print(s + 1)
	s = "a"
	s ..= tostring(1)
	print(#s)
	local u = 5
	u *= 2
	return tostring(u) .. s
end
local function i(s, o)
	s = "x"
	o.a = "y"
	o.b.c = 1
	for _, x in { 1, 2, 8 } do
		if x > 1 then
			if x == 8 then
				s = nil
				continue
			elseif x == 9 then
			end
		end
		local _value = o.a
		if _value ~= "" and _value then
			print(#o.a)
		end
		(function()
			o.b.c = nil
		end)()
		if not (s ~= "" and s) then
			print(o.b.c)
		end
		s = "k"
		o.a = nil
	end
	return s
end
local function j(s)
	s = "a"
	do
		local _shouldIncrement = false
		while true do
			if _shouldIncrement then
				s = if num() > 2 then nil else 1
			else
				_shouldIncrement = true
			end
			if not (s ~= 0 and s == s and s ~= "" and s) then
				break
			end
			if num() > 1 then
				s = nil
				continue
			end
			local _success, _left = xpcall(function()
				s = 1
				if num() > 3 then
					return true
				end
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			print(s)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				break
			end
		end
	end
	if s ~= 0 and s == s and s ~= "" and s then
		print(s)
	end
	local k = "a"
	for _, _v in { "b", "c" } do
		k = _v
		print(#k)
	end
	return #k
end
local function w1(s)
	if s == nil then
		while num() > 2 do
			if not s then
				print(1)
			end
			local _success, _error = xpcall(function()
				num()
			end, TS.keep)
			local _thrown = not _success and TS.kept(_error)
			num()
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
		end
	end
end
local function w2(s)
	if s == nil then
		while num() > 2 do
			if not s then
				print(1)
			end
			local _success, _error = xpcall(function()
				num()
			end, TS.keep)
			local _thrown = not _success and TS.kept(_error)
			num()
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
			local _success_1, _error_1 = xpcall(function()
				num()
			end, TS.keep)
			local _thrown_1 = not _success_1 and TS.kept(_error_1)
			num()
			if not _success_1 then
				error(TS.rethrown(_error_1, _thrown_1), 0)
			end
		end
	end
end
local function w3(s)
	if s == nil then
		while num() > 2 do
			if not s then
				print(1)
			end
			local _success, _error = pcall(function()
				num()
			end)
			local _thrown
			if not _success then
				_success, _error = xpcall(function()
					num()
				end, TS.keep)
				_thrown = not _success and TS.kept(_error)
			end
			do
				local c = function()
					s = nil
				end
				c()
			end
			if not _success then
				error(TS.rethrown(_error, _thrown), 0)
			end
			local _success_1, _error_1 = xpcall(function()
				num()
			end, TS.keep)
			local _thrown_1 = not _success_1 and TS.kept(_error_1)
			num()
			if not _success_1 then
				error(TS.rethrown(_error_1, _thrown_1), 0)
			end
		end
	end
end
local function w4(s)
	if s == nil then
		while num() > 2 do
			if not s then
				print(1)
			end
			num()
			local c = function()
				s = nil
			end
			c()
		end
	end
end
local function w5(s)
	if s == nil then
		while num() > 2 do
			if not s then
				print(1)
			end
			local c = function()
				s = nil
			end
		end
	end
end
local function w6(s)
	if s == nil then
		while num() > 2 do
			if not s then
				print(1)
			end
			local c = function() end
			c()
		end
	end
end
return {
	a = a,
	b = b,
	c = c,
	d = d,
	e = e,
	f = f,
	g = g,
	h = h,
	i = i,
	j = j,
	w1 = w1,
	w2 = w2,
	w3 = w3,
	w4 = w4,
	w5 = w5,
	w6 = w6,
}
