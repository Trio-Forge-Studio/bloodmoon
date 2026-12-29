-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `in` as a value, as a test, and as what narrows a type.
local function tests(name, map)
	local all = { plain.a ~= nil, plain.b ~= nil, map[name] ~= nil, not (map[name] ~= nil) }
	local later = map[key()] ~= nil
	if either.one ~= nil then
		print(either.one)
	else
		print(either.two)
	end
	local which = name
	local _exp = which
	local _object = {}
	which = "b"
	local _left = which
	_object[_left] = 1
	local moved = _object[_exp] ~= nil
	while not (map[name] ~= nil) and plain.a ~= nil do
		map[name] = plain.a
	end
	return if plain.a ~= nil then all else { later, moved }
end
return {
	tests = tests,
}
