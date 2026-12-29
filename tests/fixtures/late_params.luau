-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A function in the default of a parameter finds what the parameters after it hold, also when those are a pattern or a `...`.
local function hit(read, _param)
	local damage
	if read == nil then
		read = function()
			return damage
		end
	end
	if _param == nil then
		_param = {
			damage = 7,
		}
	end
	damage = _param.damage
	return read() + damage
end
local function inside(_param)
	local damage
	local read = _param.read
	if read == nil then
		read = function()
			return damage
		end
	end
	damage = _param.damage
	return read()
end
local function own(_param)
	local size
	if _param == nil then
		_param = {
			size = 3,
			read = function()
				return size * 2
			end,
		}
	end
	size = _param.size
	local read = _param.read
	return read()
end
local function rest(count, ...)
	local all
	if count == nil then
		count = function()
			return #all
		end
	end
	all = { ... }
	return count()
end
local function list(count, _param)
	local a, b
	if count == nil then
		count = function()
			return a + b
		end
	end
	if _param == nil then
		_param = { 1 }
	end
	a = _param[1]
	b = _param[2]
	if b == nil then
		b = 5
	end
	a += 10
	return count()
end
local function nested(count, _param)
	local a
	if count == nil then
		count = function()
			return a
		end
	end
	if _param == nil then
		_param = {
			inner = {
				a = 4,
			},
		}
	end
	local _binding = _param.inner
	a = _binding.a
	return count()
end
local function several(first, _param, _param_1, ...)
	local a, b, more
	if first == nil then
		first = function()
			return a + #more
		end
	end
	if _param == nil then
		_param = {
			a = 1,
		}
	end
	a = _param.a
	local second = _param.second
	if second == nil then
		second = function()
			return b
		end
	end
	if _param_1 == nil then
		_param_1 = { 6 }
	end
	b = _param_1[1]
	more = { ... }
	return first() * 100 + second()
end
local function parts(count, a, _param)
	local b
	if count == nil then
		count = function()
			return a + b
		end
	end
	b = _param.b
	return count()
end
local held = function(read, _param)
	local damage
	if read == nil then
		read = {
			now = function()
				return damage
			end,
			name = "held",
		}
	end
	damage = _param.damage
	return `{read.name} {read.now()}`
end
local Hit
do
	Hit = setmetatable({}, {
		__tostring = function()
			return "Hit"
		end,
	})
	Hit.__index = Hit
	function Hit.new(...)
		local self = setmetatable({}, Hit)
		return self:constructor(...) or self
	end
	function Hit:constructor(read, _param)
		local damage
		if read == nil then
			read = function()
				return damage
			end
		end
		if _param == nil then
			_param = {
				damage = 8,
			}
		end
		damage = _param.damage
		self.read = read
	end
	function Hit:again(read, _param)
		local damage
		if read == nil then
			read = function()
				return damage
			end
		end
		if _param == nil then
			_param = {
				damage = 9,
			}
		end
		damage = _param.damage
		return read()
	end
end
print(hit(), hit(nil, {
	damage = 2,
}), hit(function()
	return 1
end))
print(inside({
	damage = 3,
}), inside({
	read = function()
		return 4
	end,
	damage = 3,
}))
print(own(), own({
	size = 1,
	read = function()
		return 9
	end,
}))
print(rest(), rest(nil, 1, 2))
print(list(), list(nil, { 2, 3 }), nested())
print(several(), several(nil, nil, nil, "x", "y"))
print(parts(nil, 1, {
	b = 2,
}), held(nil, {
	damage = 5,
}))
print(Hit.new().read(), Hit.new():again())
-- None of these reads one that comes after it.
local function before(_param, read, ...)
	local damage = _param.damage
	if read == nil then
		read = function()
			return damage
		end
	end
	local all = { ... }
	return read() + #all
end
local function plain(read, damage)
	if read == nil then
		read = function()
			return damage
		end
	end
	if damage == nil then
		damage = 6
	end
	return read()
end
print(before({
	damage = 1,
}, nil, 1), plain())
return nil
