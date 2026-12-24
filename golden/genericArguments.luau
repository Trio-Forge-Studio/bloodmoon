-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A generic function type as the first type argument: `<<` opens both.
local function pick(value)
	return value
end
local function run()
	local boxed = given
	print(boxed.a)
	local same = pick(function(x)
		return x
	end)
	print(same(3), same("b"))
	local one = 1
	print(bit32.lshift(one, 2), bit32.lshift((bit32.lshift(one, one)), one))
	local bits = 3
	bits = bit32.lshift(bits, 2)
	print(bits, one < 2)
end
return {
	run = run,
}
