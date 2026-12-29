-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The guards of instances that `@Component` adds.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata intrinsic-component-decorator
local Any
do
	local super = BaseComponent
	Any = setmetatable({}, {
		__tostring = function()
			return "Any"
		end,
		__index = super,
	})
	Any.__index = Any
	function Any.new(...)
		local self = setmetatable({}, Any)
		return self:constructor(...) or self
	end
	function Any:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Any metadata
		Reflect.defineMetadata(Any, "identifier", "component_instances@Any")
	end
end
-- (Flamework) Any decorators
Reflect.decorate(Any, "component_instances@Component", Component, { {
	attributes = {},
} })
local Middle
do
	local super = BaseComponent
	Middle = setmetatable({}, {
		__tostring = function()
			return "Middle"
		end,
		__index = super,
	})
	Middle.__index = Middle
	function Middle.new(...)
		local self = setmetatable({}, Middle)
		return self:constructor(...) or self
	end
	function Middle:constructor(...)
		super.constructor(self, ...)
	end
end
local Leaf
do
	local super = Middle
	Leaf = setmetatable({}, {
		__tostring = function()
			return "Leaf"
		end,
		__index = super,
	})
	Leaf.__index = Leaf
	function Leaf.new(...)
		local self = setmetatable({}, Leaf)
		return self:constructor(...) or self
	end
	function Leaf:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Leaf metadata
		Reflect.defineMetadata(Leaf, "identifier", "component_instances@Leaf")
	end
end
-- (Flamework) Leaf decorators
Reflect.decorate(Leaf, "component_instances@Component", Component, { {
	attributes = {},
} })
local PartOnly
do
	local super = BaseComponent
	PartOnly = setmetatable({}, {
		__tostring = function()
			return "PartOnly"
		end,
		__index = super,
	})
	PartOnly.__index = PartOnly
	function PartOnly.new(...)
		local self = setmetatable({}, PartOnly)
		return self:constructor(...) or self
	end
	function PartOnly:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) PartOnly metadata
		Reflect.defineMetadata(PartOnly, "identifier", "component_instances@PartOnly")
	end
end
-- (Flamework) PartOnly decorators
Reflect.decorate(PartOnly, "component_instances@Component", Component, { {
	attributes = {},
	instanceGuard = t.instanceIsA("Part"),
} })
local Guarded
do
	local super = BaseComponent
	Guarded = setmetatable({}, {
		__tostring = function()
			return "Guarded"
		end,
		__index = super,
	})
	Guarded.__index = Guarded
	function Guarded.new(...)
		local self = setmetatable({}, Guarded)
		return self:constructor(...) or self
	end
	function Guarded:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Guarded metadata
		Reflect.defineMetadata(Guarded, "identifier", "component_instances@Guarded")
	end
end
-- (Flamework) Guarded decorators
Reflect.decorate(Guarded, "component_instances@Component", Component, { {
	instanceGuard = 1,
	attributes = {},
} })
local WithChild
do
	local super = BaseComponent
	WithChild = setmetatable({}, {
		__tostring = function()
			return "WithChild"
		end,
		__index = super,
	})
	WithChild.__index = WithChild
	function WithChild.new(...)
		local self = setmetatable({}, WithChild)
		return self:constructor(...) or self
	end
	function WithChild:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) WithChild metadata
		Reflect.defineMetadata(WithChild, "identifier", "component_instances@WithChild")
	end
end
-- (Flamework) WithChild decorators
Reflect.decorate(WithChild, "component_instances@Component", Component, { {
	attributes = {},
	instanceGuard = t.intersection(t.instanceIsA("Part"), t.children({
		Head = t.instanceIsA("Part"),
	})),
} })
local Below
do
	local super = PartOnly
	Below = setmetatable({}, {
		__tostring = function()
			return "Below"
		end,
		__index = super,
	})
	Below.__index = Below
	function Below.new(...)
		local self = setmetatable({}, Below)
		return self:constructor(...) or self
	end
	function Below:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Below metadata
		Reflect.defineMetadata(Below, "identifier", "component_instances@Below")
	end
end
-- (Flamework) Below decorators
Reflect.decorate(Below, "component_instances@Component", Component, { {
	attributes = {},
} })
return nil
