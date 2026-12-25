-- Compiled with roblox-ts v3.0.0-dev-d850993
-- An object against a union of objects: only the members that tell the union apart are looked at,
-- so another member may need the variable whose type is being worked out.
local function dark()
	return {
		size = 2,
		name = "Dark",
	}
end
local function copy(base, change)
	local _object = {}
	if base then
		for _k, _v in base do
			_object[_k] = _v
		end
	end
	local draft = _object
	change(draft)
	return draft
end
local Dark = copy(dark(), function(draft)
	draft.size = 3
end)
local Themes = {
	Dark = Dark,
}
local function square()
	return {
		area = 4,
	}
end
local function measure(shape)
	return if shape.kind ~= nil then "known" else 1
end
local Square = measure(square())
local Shapes = {
	Square = Square,
}
local function run()
	print(Themes.Dark.size, Themes.Dark.name, Dark.size + 1)
	print(Shapes.Square + 1)
end
return {
	run = run,
}
