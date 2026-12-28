-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A variable of a loop, which functions inside read and change: the loop has given it a value.
for _, x in xs do
	run(function()
		return take(x)
	end)
end
for _, x in xs do
	run(function()
		x += 1
	end)
end
for _, x in xs do
	run(function()
		local _original = x
		x += 1
		return _original
	end)
end
for _, x in xs do
	x += 1
	local twice = function()
		x *= 2
		return x
	end
	take(twice())
end
for key, value in pairs do
	run(function()
		key ..= "!"
		value -= 1
		take(key)
		take(value)
	end)
end
for _, _binding in rows do
	local size = _binding.size
	local name = _binding.name
	run(function()
		size += 1
		take(name)
		take(size)
	end)
end
for _, _binding in grid do
	local a = _binding[1]
	local b = _binding[2]
	run(function()
		a += b
		take(a)
	end)
end
for _, row in grid do
	for _1, x in row do
		run(function()
			local _readable = x
			x = _readable + #row
			take(x)
		end)
		run(function()
			return take(x)
		end)
	end
end
for _, x in xs do
	task.defer(function()
		return print(x)
	end)
end
local function last()
	for _, x in xs do
		local function read()
			return x
		end
		take(read())
	end
end
return {
	last = last,
}
