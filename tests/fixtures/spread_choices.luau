-- Compiled with roblox-ts v3.0.0-dev-d850993
-- A union that is spread with something empty in it gives properties that may be missing.
local function choose(big, named)
	local _object = table.clone((if big then {
		size = 1,
	} else {}))
	setmetatable(_object, nil)
	local sized = _object
	local _object_1 = {
		base = 1,
	}
	for _k, _v in (if big then {
		size = 2,
	} else {}) do
		_object_1[_k] = _v
	end
	local _spread = (named and {
		name = "a",
	})
	if _spread then
		for _k, _v in _spread do
			_object_1[_k] = _v
		end
	end
	local both = _object_1
	local _object_2 = {
		size = "none",
	}
	for _k, _v in (if big then {
		size = 3,
	} else {}) do
		_object_2[_k] = _v
	end
	local over = _object_2
	print(sized.size, both.base, both.size, both.name, over.size)
	local size = over.size
	return size
end
local function keep(options, big)
	local _object = {
		size = 4,
	}
	if options then
		for _k, _v in options do
			_object[_k] = _v
		end
	end
	for _k, _v in (if big then {
		extra = true,
	} else {}) do
		_object[_k] = _v
	end
	local all = _object
	local _object_1 = table.clone((if big then {
		size = 5,
	} else {}))
	setmetatable(_object_1, nil)
	local some = _object_1
	print(all.size, all.name, all.extra, some.size)
end
local function prefix(name)
	return `on{name}`
end
local function nothing(of)
	print(typeof(of))
	return {}
end
local function run()
	print(choose(true, false), choose(false, true))
	keep(nil, true)
	keep({
		name = "b",
	}, false)
	print(prefix("Click"))
	nothing({})
end
return {
	run = run,
}
