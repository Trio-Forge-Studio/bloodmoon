-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local one = TS.import(script, script, "lib").n
local all = TS.import(script, script, "lib")
local function helper(_unused, used)
	return used
end
local Box
do
	Box = setmetatable({}, {
		__tostring = function()
			return "Box"
		end,
	})
	Box.__index = Box
	function Box.new(...)
		local self = setmetatable({}, Box)
		return self:constructor(...) or self
	end
	function Box:constructor()
		self.count = 0
	end
	function Box:grow(to)
		self.count += to
	end
	function Box:put(value)
		self.value = value
		self:grow(1)
		return self.value
	end
end
local function run(k, _param, _param_1)
	local a = _param.a
	local _rest = {}
	for _key, _value in _param do
		if _key ~= "a" then
			_rest[_key] = _value
		end
	end
	local rest = _rest
	local second = _param_1[2]
	local _first, third = 1, 2
	local _binding = {
		b = 1,
		c = 2,
	}
	local _b = _binding.b
	local c = _binding.c
	for _, _ in { 1, 2 } do
		print("again")
	end
	local written = helper(1, 2)
	written += 1
	local Local
	do
		local _inverse = {}
		Local = setmetatable({}, {
			__index = _inverse,
		})
		Local.A = 1
		_inverse[1] = "A"
		Local.B = 1
		_inverse[1] = "B"
	end
	local inner = Local.B
	print(all.n, one, rest, second, third, c, inner, Box.new():put(1))
	return k
end
return {
	run = run,
}
