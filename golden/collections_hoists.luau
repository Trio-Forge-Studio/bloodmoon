-- Compiled with roblox-ts v3.0.0-dev-d850993
for _, _binding in list do
	local b
	local a = _binding.a
	if a == nil then
		a = function()
			return b
		end
	end
	b = _binding.b
	print(a(), b)
end
for a, b in map do
	if a == nil then
		a = function()
			return b
		end
	end
	print(a(), b)
end
for a, b in pairs_of do
	if a == nil then
		a = function()
			return b
		end
	end
	print(a(), b)
end
for a, b in loose do
	if a == nil then
		a = 1
	end
	if b == nil then
		b = function()
			return a
		end
	end
	print(a, b)
end
local i = 0
local _original = i
i += 1
for _, v in { 1, _original } do
	print(v)
end
for a, b in loose do
	if a == nil then
		local _original_1 = i
		i += 1
		a = _original_1
	end
	if b == nil then
		local _original_1 = i
		i += 1
		b = _original_1
	end
	print(a, b)
end
for _, _binding in deep do
	local z, s
	local f = _binding.f
	if f == nil then
		f = function()
			return s
		end
	end
	local _binding_1 = _binding.x
	local y = _binding_1.y
	if y == nil then
		y = function()
			return z
		end
	end
	z = _binding_1.z
	s = _binding.s
	print(f(), y(), z, s)
end
for name, _binding in deep do
	local f = _binding.f
	if f == nil then
		f = function()
			return name
		end
	end
	print(f())
end
for _binding in sets do
	local d
	local c = _binding[1]
	if c == nil then
		c = function()
			return d
		end
	end
	d = _binding[2]
	print(c(), d)
end
for _binding in sets do
	local c = _binding[1]
	local d = _binding[2]
	if d == nil then
		d = if c then c() else 1
	end
	print(d)
end
return nil
