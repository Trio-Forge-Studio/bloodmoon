-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The functions that roblox-ts writes out where they are called, seen as another type or called with `?.`. Luau has none by these names.
local said = function(name)
	print("made", name)
	return name
end
local folder = Instance.new("Folder")
print("classIs:", folder.ClassName == "Folder", folder.ClassName == "Part")
print("typeIs:", type("a") == "string", typeof(folder) == "Instance")
print("typeOf:", typeof(folder), typeof(1))
print("identity:", 1, 2 + 1)
-- Given less than they take, and more.
print("less:", typeof(nil), typeof(1) == nil, nil)
print("more:", typeof(1, said("more")))
print("in order:", typeof(said("value")) == said("string"))
-- `assert` asks what JavaScript takes for true.
local holds = function(f)
	return (pcall(f))
end
print("assert 0:", holds(function()
	return assert(0 ~= 0 and 0 == 0 and 0)
end), holds(function()
	return assert("" ~= "" and "")
end))
print("assert 1:", holds(function()
	return assert(1, "no")
end), holds(function()
	return assert(nil)
end))
local own = {
	typeOf = function(v)
		return "mine"
	end,
}
print("not these:", own.typeOf(1), own.typeOf(1))
return nil
