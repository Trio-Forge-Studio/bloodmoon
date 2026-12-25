-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What `@Component` is given, declared here as its library does.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata macro
-- @metadata intrinsic-component-decorator injectable
local tag = "Tag"
local Enemy
do
	local super = BaseComponent
	Enemy = setmetatable({}, {
		__tostring = function()
			return "Enemy"
		end,
		__index = super,
	})
	Enemy.__index = Enemy
	function Enemy.new(...)
		local self = setmetatable({}, Enemy)
		return self:constructor(...) or self
	end
	function Enemy:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Enemy metadata
		Reflect.defineMetadata(Enemy, "identifier", "component_config@Enemy")
	end
end
-- (Flamework) Enemy decorators
Reflect.decorate(Enemy, "component_config@Component", Component, { {
	tag = "Enemy",
	defaults = {
		health = 100,
	},
	attributes = {
		health = t.number,
		team = t.optional(t.literal("blue", "red")),
		["with space"] = t.string,
	},
} })
local Boss
do
	local super = Enemy
	Boss = setmetatable({}, {
		__tostring = function()
			return "Boss"
		end,
		__index = super,
	})
	Boss.__index = Boss
	function Boss.new(...)
		local self = setmetatable({}, Boss)
		return self:constructor(...) or self
	end
	function Boss:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Boss metadata
		Reflect.defineMetadata(Boss, "identifier", "component_config@Boss")
	end
end
-- (Flamework) Boss decorators
Reflect.decorate(Boss, "component_config@Component", Component, { {
	attributes = {},
} })
local Checked
do
	local super = BaseComponent
	Checked = setmetatable({}, {
		__tostring = function()
			return "Checked"
		end,
		__index = super,
	})
	Checked.__index = Checked
	function Checked.new(...)
		local self = setmetatable({}, Checked)
		return self:constructor(...) or self
	end
	function Checked:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Checked metadata
		Reflect.defineMetadata(Checked, "identifier", "component_config@Checked")
	end
end
-- (Flamework) Checked decorators
Reflect.decorate(Checked, "component_config@Component", Component, { {
	tag = tag,
	attributes = {
		health = check,
		speed = check,
		extra = t.union(t.any, t.none),
		team = t.optional(t.literal("blue", "red")),
		["with space"] = t.string,
	},
} })
local Quoted
do
	local super = BaseComponent
	Quoted = setmetatable({}, {
		__tostring = function()
			return "Quoted"
		end,
		__index = super,
	})
	Quoted.__index = Quoted
	function Quoted.new(...)
		local self = setmetatable({}, Quoted)
		return self:constructor(...) or self
	end
	function Quoted:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Quoted metadata
		Reflect.defineMetadata(Quoted, "identifier", "component_config@Quoted")
	end
end
-- (Flamework) Quoted decorators
local _fn = Reflect.decorate
local _object = table.clone({
	tag = id("component_config@Enemy"),
})
setmetatable(_object, nil)
_object.attributes = {}
_fn(Quoted, "component_config@Component", Component, { _object })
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
		Reflect.defineMetadata(Leaf, "identifier", "component_config@Leaf")
	end
end
-- (Flamework) Leaf decorators
Reflect.decorate(Leaf, "component_config@Component", Component, { {
	attributes = {
		speed = t.number,
		extra = t.union(t.any, t.none),
	},
} })
local Alone
do
	Alone = setmetatable({}, {
		__tostring = function()
			return "Alone"
		end,
	})
	Alone.__index = Alone
	function Alone.new(...)
		local self = setmetatable({}, Alone)
		return self:constructor(...) or self
	end
	function Alone:constructor()
	end
	do
		-- (Flamework) Alone metadata
		Reflect.defineMetadata(Alone, "identifier", "component_config@Alone")
	end
end
-- (Flamework) Alone decorators
Reflect.decorate(Alone, "component_config@Component", Component, { {} })
local Own
do
	Own = setmetatable({}, {
		__tostring = function()
			return "Own"
		end,
	})
	Own.__index = Own
	function Own.new(...)
		local self = setmetatable({}, Own)
		return self:constructor(...) or self
	end
	function Own:constructor()
		self.attributes = {
			size = 1,
		}
		self.instance = 1
	end
	do
		-- (Flamework) Own metadata
		Reflect.defineMetadata(Own, "identifier", "component_config@Own")
	end
end
-- (Flamework) Own decorators
Reflect.decorate(Own, "component_config@Component", Component, { {
	tag = "x",
	attributes = {
		size = t.number,
	},
} })
local Shaped
do
	local super = BaseComponent
	Shaped = setmetatable({}, {
		__tostring = function()
			return "Shaped"
		end,
		__index = super,
	})
	Shaped.__index = Shaped
	function Shaped.new(...)
		local self = setmetatable({}, Shaped)
		return self:constructor(...) or self
	end
	function Shaped:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Shaped metadata
		Reflect.defineMetadata(Shaped, "identifier", "component_config@Shaped")
	end
end
-- (Flamework) Shaped decorators
Reflect.decorate(Shaped, "component_config@Component", Component, { {
	attributes = {},
	instanceGuard = t.interface({
		head = t.string,
	}),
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
		Reflect.defineMetadata(Guarded, "identifier", "component_config@Guarded")
	end
end
-- (Flamework) Guarded decorators
Reflect.decorate(Guarded, "component_config@Component", Component, { {
	instanceGuard = check,
	attributes = {},
} })
local Below
do
	local super = Shaped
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
		Reflect.defineMetadata(Below, "identifier", "component_config@Below")
	end
end
-- (Flamework) Below decorators
Reflect.decorate(Below, "component_config@Component", Component, { {
	attributes = {},
} })
return nil
