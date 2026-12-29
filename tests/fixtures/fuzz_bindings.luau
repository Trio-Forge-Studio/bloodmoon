-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a `$tuple` returns is no list of arguments: nothing is copied for a later call.
local function returned(v)
	use(function()
		v = 1
	end)
	return v, fn()
end
local function returnedAfter(v, x)
	local _exp = v
	local _original = x
	x += 1
	local _original_1 = v
	v += 1
	return _exp, _original, _original_1, fn(x)
end
local function given(v)
	use(function()
		v = 1
	end)
	local _exp = v
	use(_exp, fn())
end
-- What a function in a default declares, and one that is used above its line.
local function defaults(make)
	if make == nil then
		make = function()
			local later
			local function sum(x)
				return x + later
			end
			use(function()
				return later
			end, function()
				return sum(1)
			end)
			later = 1
			return sum
		end
	end
	return make
end
local function summed()
	return defaults()()(1)
end
local outside = function()
	local later
	use(function()
		return later
	end)
	later = 1
	return later
end
-- A key that is not known when it compiles may take any property.
local function byKey(_param, x)
	local key = _param.key
	local _binding = {
		a = 3,
		b = x,
	}
	local _key = key
	local found = _binding[_key]
	return found
end
return {
	returned = returned,
	returnedAfter = returnedAfter,
	given = given,
	defaults = defaults,
	summed = summed,
	byKey = byKey,
	outside = outside,
}
