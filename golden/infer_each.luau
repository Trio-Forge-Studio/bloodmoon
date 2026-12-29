-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Functions with type parameters of their own, given where the call has found what those
-- are bounded by, and types that a mapped type is undone to get.
local function mapValues(from, keys, by)
	local out = {}
	for _, key in keys do
		out[key] = by(from[key], key)
	end
	return out
end
local function values()
	local sizes = mapValues({
		a = 1,
		b = "four",
	}, { "a", "b" }, function(value)
		return if type(value) == "string" then #value else value
	end)
	local points = {
		left = {
			x = 1,
		},
		right = {
			x = 2,
		},
	}
	local xs = mapValues(points, { "left", "right" }, function(point, side)
		return point.x + points[side].x
	end)
	local names = mapValues(points, { "left", "right" }, function(point, side)
		return if side == "left" then `l{point.x}` else `r{point.x}`
	end)
	return { sizes.a, sizes.b, xs.left, xs.right, names.left, names.right }
end
local function merge(base, change)
	local _object = {}
	if type(base) == "table" then
		for _k, _v in base do
			_object[_k] = _v
		end
	end
	if type(change) == "table" then
		for _k, _v in change do
			_object[_k] = _v
		end
	end
	return _object
end
local function complete(part)
	return part
end
local function merged(settings)
	return merge(settings, {
		graphics = {
			shadows = false,
		},
		jump = Enum.KeyCode.A,
	}).graphics.size[1]
end
local function trees()
	local point = merge({
		at = {
			x = 1,
			y = 2,
		},
		name = "a",
	}, {
		at = {
			x = 5,
			y = 3,
		},
		name = "b",
	})
	local whole = complete({
		a = {
			b = {
				c = 1,
			},
		},
		d = "x",
		e = { 1, 2 },
	})
	local branch = {
		value = 1,
		leaves = { {
			value = 2,
			leaves = {},
		} },
	}
	local tree = complete({
		branch = branch,
	}).branch
	return { point.at.x, point.at.y, point.name, whole.a.b.c, whole.d, #whole.e, tree.value, tree.leaves[1].value }
end
local function either(first, second, pick)
	return if pick then first else second
end
local function eithers()
	local some = either({
		x = 1,
		y = 2,
	}, {
		x = 3,
	}, false)
	local other = either({
		x = 1,
	}, {
		x = 4,
		y = 5,
	}, false)
	local _exp = some.x
	local _condition = some.y
	if _condition == nil then
		_condition = "none"
	end
	local _exp_1 = other.x
	local _condition_1 = other.y
	if _condition_1 == nil then
		_condition_1 = "none"
	end
	return { _exp, _condition, _exp_1, _condition_1 }
end
return {
	values = values,
	merged = merged,
	trees = trees,
	eithers = eithers,
}
