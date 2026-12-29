-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Defaults that see the parameters before them, and patterns that take nothing.
local function follows(first, second, third)
	if second == nil then
		second = first + 1
	end
	if third == nil then
		third = second * 2
	end
	return first + second + third
end
local function later(read, after)
	if read == nil then
		read = function()
			return after
		end
	end
	if after == nil then
		after = 5
	end
	return read() + after
end
local function parts(_param, _param_1)
	local x = _param.x
	local y = _param.y
	if y == nil then
		y = x
	end
	if _param_1 == nil then
		_param_1 = { x }
	end
	local p = _param_1[1]
	local q = _param_1[2]
	if q == nil then
		q = p + y
	end
	return x + y + p + q
end
local function ignores(_param, _param_1, last)
	if last == nil then
		last = 1
	end
	return last
end
local function owned(self_)
	if self_ == nil then
		self_ = typeof(self)
	end
	return self_
end
local function results()
	return { follows(1), follows(1, 5), later(), parts({
		x = 1,
	}), parts({
		x = 1,
		y = 2,
	}, { 3 }), ignores({
		a = 1,
	}, {}) }
end
local function nothing()
	local _ = {
		a = 1,
	}
	local _1 = { 1, 2 }
	local _2 = 1, 2
	local _binding = {}
	local _binding_1 = _binding.inner
	if _binding_1 == nil then
		_binding_1 = {
			a = 1,
		}
	end
	local take = function(_param)
		return 1
	end
	local count = 0
	for _3, _binding_2 in { 1, 2, 3 } do
		count += 1
	end
	local held = {
		a = count,
	}
	local _3 = held
	local _4 = { count }
	return { count, take({}), owned() }
end
local function loops()
	local total = 0
	for next_1 = 0, 1 do
		total += next_1
	end
	for table_1 = 2, 1, -1 do
		total += table_1
	end
	return total
end
local opened = function(_param)
	if _param == nil then
		_param = {
			p = 1,
		}
	end
	local p = _param.p
	local q = _param.q
	if q == nil then
		q = 1
	end
	return p + q
end
local optional = function(_param)
	if _param == nil then
		_param = {}
	end
	local p = _param.p
	if p == nil then
		p = 1
	end
	local q = _param.q
	if q == nil then
		q = 2
	end
	return p + q
end
local function patterns()
	return { opened(), opened({
		p = 2,
	}), opened({
		p = 2,
		q = 3,
	}), optional(), optional({
		q = 5,
	}) }
end
return {
	results = results,
	nothing = nothing,
	loops = loops,
	patterns = patterns,
}
