-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Parameters that are patterns, with no type but what their defaults say.
local function point(_param)
	local x = _param.x
	if x == nil then
		x = 1
	end
	local y = _param.y
	if y == nil then
		y = 2
	end
	return x + y
end
local function first(_param)
	local a = _param[1]
	if a == nil then
		a = "a"
	end
	local _binding = _param[2]
	local b = _binding[1]
	if b == nil then
		b = 3
	end
	return #a + b
end
local function others(_param)
	local name = _param.name
	if name == nil then
		name = "x"
	end
	local _rest = {}
	for _key, _value in _param do
		if _key ~= "name" then
			_rest[_key] = _value
		end
	end
	local rest = _rest
	print(rest)
	return string.upper(name)
end
local function rest(_param)
	local _rest = {}
	for _key, _value in _param do
		_rest[_key] = _value
	end
	local all = _rest
	return all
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
	function Box:constructor(_param)
		local size = _param.size
		if size == nil then
			size = 1
		end
		local _binding = _param.tags
		local list = _binding.list
		if list == nil then
			list = { "a" }
		end
		self.size = size + #list
	end
	function Box:grow(_param, _param_1)
		local by = _param.by
		if by == nil then
			by = 1
		end
		if _param_1 == nil then
			_param_1 = { 1, 5, 6 }
		end
		local times = _param_1[1]
		if times == nil then
			times = 2
		end
		local more = table.move(_param_1, 2, #_param_1, 1, {})
		return self.size + by * times + #more
	end
end
local shown = { point({}), point({
	x = 5,
}), first({ "bc", { 4 } }), others({
	name = "a",
	size = 2,
}), Box.new({
	tags = {},
}):grow({
	by = 3,
}) }
local later = function(_param)
	local x = _param.x
	if x == nil then
		x = 1
	end
	local y = _param.y
	if y == nil then
		y = "b"
	end
	return `{x + 1}{#y}`
end
print(later({
	y = "cd",
}), shown)
return {
	point = point,
	first = first,
	others = others,
	rest = rest,
	Box = Box,
	shown = shown,
}
