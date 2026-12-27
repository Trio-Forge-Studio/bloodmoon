-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What roblox-ts gets wrong: a namespace of types before a value of its name. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_namespaces.json` lets differ.
-- Prints what `f` gives, or that it threw.
local function show(name, f)
	local ok, value = pcall(f)
	print(name, if ok then value else "threw")
end
local Before = {}
do
	local _container = Before
	_container.Class = Class
	local Class
	do
		Class = setmetatable({}, {
			__tostring = function()
				return "Class"
			end,
		})
		Class.__index = Class
		function Class.new(...)
			local self = setmetatable({}, Class)
			return self:constructor(...) or self
		end
		function Class:constructor()
			self.value = 1
		end
	end
	_container.Constant = Constant
	local Constant = 2
	_container.Kind = Kind
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		Kind.Only = 3
		_inverse[3] = "Only"
	end
	local function called()
		return 4
	end
	_container.called = called
	_container.Changes = 5
end
local Behind = {}
do
	local _container = Behind
	local Class
	do
		Class = setmetatable({}, {
			__tostring = function()
				return "Class"
			end,
		})
		Class.__index = Class
		function Class.new(...)
			local self = setmetatable({}, Class)
			return self:constructor(...) or self
		end
		function Class:constructor()
			self.value = 1
		end
	end
	_container.Class = Class
	local Constant = 2
	_container.Constant = Constant
	local Kind
	do
		local _inverse = {}
		Kind = setmetatable({}, {
			__index = _inverse,
		})
		Kind.Only = 3
		_inverse[3] = "Only"
	end
	_container.Kind = Kind
end
show("before a class", function()
	return Before.Class.new().value
end)
show("before a const", function()
	return Before.Constant
end)
show("before an enum", function()
	return Before.Kind.Only
end)
show("before a function", function()
	return Before.called()
end)
show("before a let", function()
	return Before.Changes
end)
show("behind a class", function()
	return Behind.Class.new().value
end)
show("behind a const", function()
	return Behind.Constant
end)
show("behind an enum", function()
	return Behind.Kind.Only
end)
return nil
