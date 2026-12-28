-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The functions that roblox-ts writes out where they are called, seen as another type or called with `?.`. Luau has none by these names.
local said = function(name)
	print("made", name)
	return name
end
local folder = Instance.new("Folder")
local _exp = classIs(folder, "Folder")
local _result = classIs
if _result ~= nil then
	_result = folder.ClassName == "Part"
end
print("classIs:", _exp, _result)
local _result_1 = typeIs
if _result_1 ~= nil then
	_result_1 = typeof(folder) == "Instance"
end
print("typeIs:", typeIs("a", "string"), _result_1)
local _result_2 = typeOf
if _result_2 ~= nil then
	_result_2 = typeof(1)
end
print("typeOf:", typeOf(folder), _result_2)
local _result_3 = identity
if _result_3 ~= nil then
	_result_3 = 1
end
local _result_4 = identity
if _result_4 ~= nil then
	_result_4 = _result_4(2)
end
print("identity:", _result_3, _result_4 + 1)
-- Given less than they take, and more.
print("less:", typeOf(), typeIs(1), (identity()))
print("more:", typeOf(1, said("more")))
print("in order:", typeIs(said("value"), said("string")))
-- `assert` asks what JavaScript takes for true.
local holds = function(f)
	return (pcall(f))
end
print("assert 0:", holds(function()
	return assert(0)
end), holds(function()
	local _result_5 = assert
	if _result_5 ~= nil then
		_result_5 = assert("" ~= "" and "")
	end
	return _result_5
end))
print("assert 1:", holds(function()
	return assert(1, "no")
end), holds(function()
	return assert()
end))
local own = {
	typeOf = function(v)
		return "mine"
	end,
}
print("not these:", own.typeOf(1), own.typeOf(1))
return nil
