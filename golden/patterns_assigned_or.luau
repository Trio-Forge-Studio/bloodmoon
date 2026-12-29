-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What stands right of `??` and `||` has the type of the left there, also where a pattern is assigned the whole.
local function mo(on)
	return if on then {
		n = 7,
		s = "got",
		xs = {},
		m = function(self, x)
			return x
		end,
	} else nil
end
local n
local s
local _binding = mo(false) or {
	n = 1,
	xs = { 1 },
	m = function(self, _k)
		return 5
	end,
}
n = _binding.n
s = _binding.s
print(n, s)
local _binding_1 = mo(true) or {
	n = 1,
	xs = { 1 },
	m = function(self, _k)
		return _k
	end,
}
n = _binding_1.n
s = _binding_1.s
print(n, s)
local a = (mo(true) and (mo(false) or {
	n = 3,
	xs = {},
	m = function(self, k)
		return k
	end,
})).n
print(a)
local _binding_2 = mo(false) or {
	n = 4,
	xs = { 2 },
	m = function(self, k)
		return k + 1
	end,
}
n = _binding_2.n
local taken = _binding_2
print(n, taken:m(1), taken.xs[1])
return nil
