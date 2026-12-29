-- Compiled with roblox-ts v3.0.0-dev-d850993
local plain = {
	on = true,
}
local full = {
	on = true,
	color = "red",
	size = nil,
	nested = {
		deep = "a",
	},
}
local function read(s)
	local color = s.color
	if s.color ~= nil then
		print(#s.color)
	end
	if s.color ~= nil then
		print(s.color)
	end
	s.color = nil
	s.size = nil
	local size = s.size
	local other = s.color
	if other == nil then
		other = "blue"
	end
	local nested = s.nested
	local _result = nested
	if _result ~= nil then
		_result = _result.deep
	end
	return { color, size, other, _result }
end
local _object = table.clone(plain)
setmetatable(_object, nil)
for _k, _v in {
	size = 1,
} do
	_object[_k] = _v
end
local spread = _object
local _object_1 = {
	color = "a",
}
for _k, _v in plain do
	_object_1[_k] = _v
end
local over = _object_1
local inferred = {
	a = plain.color,
	b = plain.size,
	c = plain.nested,
}
local function made(on)
	return if on then {
		x = 1,
	} else {
		y = "a",
	}
end
local color = needed.color
local size = needed.size
local _object_2 = table.clone(({}))
setmetatable(_object_2, nil)
local loose = _object_2
local function pick(from, key)
	return from[key]
end
local picked = pick(plain, "color")
local at = nil
local row = { "a" }
local row2 = { "a", 1, nil }
local row3 = row[2]
local Holder
do
	Holder = setmetatable({}, {
		__tostring = function()
			return "Holder"
		end,
	})
	Holder.__index = Holder
	function Holder.new(...)
		local self = setmetatable({}, Holder)
		return self:constructor(...) or self
	end
	function Holder:constructor(param)
		self.param = param
		if param ~= nil then
			self.field = param
		end
	end
	function Holder:method(arg)
		return arg
	end
end
Holder.new(nil):method(nil)
local anon = function(s)
	return s
end
local anon_out = anon({})
local map = {}
local function same(a, b)
	local _condition = a.v
	if _condition == nil then
		_condition = b.v
	end
	return _condition
end
local got = same({
	v = 1,
}, {})
local back = maps
local m = {}
local shown = {
	maps = maps,
	m = m,
}
local w = plain
print(picked, read, spread, over, inferred, loose, made(true))
return {
	pick = pick,
	same = same,
	plain = plain,
	full = full,
	color = color,
	size = size,
	at = at,
	row = row,
	row2 = row2,
	row3 = row3,
	Holder = Holder,
	anon = anon,
	anon_out = anon_out,
	map = map,
	got = got,
	back = back,
	m = m,
	shown = shown,
	w = w,
}
