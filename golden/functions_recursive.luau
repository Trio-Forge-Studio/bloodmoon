-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a function returns comes from its `return`s alone.
local function countdown(n)
	print(n)
	if n > 0 then
		countdown(n - 1)
	end
end
countdown(3)
local function depth(n)
	local below = if n > 0 then depth(n - 1) else ""
	print(below)
	return `{n}`
end
print(#depth(2))
local function gcd(a, b)
	if b == 0 then
		return a
	end
	return gcd(b, a % b)
end
print(gcd(12, 18) + 1)
local odd
local function even(n)
	return n == 0 or odd(n - 1)
end
function odd(n)
	return n ~= 0 and even(n - 1)
end
print(even(4), odd(4))
local walk
walk = function(n)
	return if n > 0 then walk(n - 1) .. "." else ""
end
print(#walk(3))
local machine = {
	run = function(self, n)
		if n > 0 then
			self:stop(n)
		end
		return n
	end,
	stop = function(self, n)
		self:run(n - 1)
	end,
}
print(machine:run(2) + 1)
local function pick(a)
	return a
end
print(pick(1) + 1, #pick("a"))
return nil
