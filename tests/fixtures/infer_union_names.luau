-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Of an object that is compared, only the members that decide are looked at: those that tell a union
-- apart, and those up to the first that does not fit. Another member may need the variable whose type
-- is being worked out.
local function dark()
	return {
		size = 2,
		name = "Dark",
	}
end
local function copy(base, change)
	local _object = {}
	if type(base) == "table" then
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
local plain = function()
	return {
		count = 5,
	}
end
local function texts(all)
	return if all.count ~= nil then 1 else "text"
end
local counted = texts(plain())
local plains = {
	counted = counted,
}
local other = function()
	return {
		count = 6,
	}
end
local compare = function(value)
	return 7
end
local compared = compare(other())
local others = {
	compared = compared,
}
local function run()
	print(Themes.Dark.size, Themes.Dark.name, Dark.size + 1)
	print(Shapes.Square + 1, plains.counted + 1, others.compared + 1)
end
return {
	run = run,
}
