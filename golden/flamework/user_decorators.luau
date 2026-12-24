-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Macros that are decorators, or stand in one, on classes that Flamework describes and others.
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local _components = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out")
local BaseComponent = _components.BaseComponent
local Component = _components.Component
--[[
	Registers an item.
	@metadata reflect identifier flamework:implements flamework:parameters injectable macro
]]
local Sold = function(config, asked)
	return function(target)
		local _fn = Reflect.defineMetadata
		local _result = config
		if _result ~= nil then
			_result = _result.tag
		end
		local _condition = _result
		if _condition == nil then
			_condition = "none"
		end
		return _fn(target, _condition, asked)
	end
end
-- @metadata macro
local function id(meta)
	return meta
end
-- @metadata macro
local function Named(meta, text)
	return function(target)
		return print(target, meta, text)
	end
end
-- @metadata macro
local function Kept(meta)
	return function(target, key)
		return print(target, key, meta)
	end
end
-- Not one, but it may hold some.
local function Tagged(tag)
	return function(target)
		return print(target, tag)
	end
end
local function Marked(tag)
	return function(target, key)
		return print(target, key, tag)
	end
end
local function from(tag)
	print(tag)
	local _class
	do
		_class = setmetatable({}, {
			__tostring = function()
				return "Anonymous"
			end,
		})
		_class.__index = _class
		function _class.new(...)
			local self = setmetatable({}, _class)
			return self:constructor(...) or self
		end
		function _class:constructor()
			self.tag = tag
		end
	end
	return _class
end
local Item
do
	local super = BaseComponent
	Item = setmetatable({}, {
		__tostring = function()
			return "Item"
		end,
		__index = super,
	})
	Item.__index = Item
	function Item:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Item metadata
		Reflect.defineMetadata(Item, "identifier", "user_decorators@Item")
	end
end
-- (Flamework) Item decorators
Reflect.decorate(Item, "$c:components@Component", Component, { {
	attributes = {},
	instanceGuard = t.instanceIsA("Instance"),
} })
local Plain
do
	local super = Item
	Plain = setmetatable({}, {
		__tostring = function()
			return "Plain"
		end,
		__index = super,
	})
	Plain.__index = Plain
	function Plain.new(...)
		local self = setmetatable({}, Plain)
		return self:constructor(...) or self
	end
	function Plain:constructor(...)
		super.constructor(self, ...)
	end
	function Plain:data()
		return {}
	end
	do
		-- (Flamework) Plain metadata
		Reflect.defineMetadata(Plain, "identifier", "user_decorators@Plain")
	end
	Plain = Sold({
		tag = "plain",
	}, {
		attributes = {},
		instance = t.instanceIsA("Instance"),
		data = t.any,
	})(Plain) or Plain
end
local Filled
do
	local super = Item
	Filled = setmetatable({}, {
		__tostring = function()
			return "Filled"
		end,
		__index = super,
	})
	Filled.__index = Filled
	function Filled.new(...)
		local self = setmetatable({}, Filled)
		return self:constructor(...) or self
	end
	function Filled:constructor(...)
		super.constructor(self, ...)
	end
	function Filled:data()
		return {
			gold = 1,
		}
	end
	do
		-- (Flamework) Filled metadata
		Reflect.defineMetadata(Filled, "identifier", "user_decorators@Filled")
	end
	Filled = Sold({
		tag = id("user_decorators@Plain"),
	}, {
		attributes = {
			size = t.number,
			title = t.optional(t.string),
		},
		instance = t.instanceIsA("Part"),
		data = t.interface({
			gold = t.number,
		}),
	})(Filled) or Filled
end
-- Beside one of Flamework's own, before and after it.
local Both
do
	local super = BaseComponent
	Both = setmetatable({}, {
		__tostring = function()
			return "Both"
		end,
		__index = super,
	})
	Both.__index = Both
	function Both.new(...)
		local self = setmetatable({}, Both)
		return self:constructor(...) or self
	end
	function Both:constructor(...)
		super.constructor(self, ...)
		self.first = 1
		self.second = id("user_decorators@Filled")
	end
	function Both:third()
	end
	do
		-- (Flamework) Both metadata
		Reflect.defineMetadata(Both, "identifier", "user_decorators@Both")
	end
	Kept(t.number)(Both, "first")
	Marked(id("user_decorators@Plain"))(Both, "second")
	local _decorator = Kept(t.interface({
		at = t.Vector3,
	}))
	local _descriptor = Marked("third")(Both, "third", {
		value = Both.third,
	})
	if _descriptor then
		Both.third = _descriptor.value
	end
	local _descriptor_1 = _decorator(Both, "third", {
		value = Both.third,
	})
	if _descriptor_1 then
		Both.third = _descriptor_1.value
	end
	local _decorator_1 = Named("user_decorators@Plain", "Plain")
	Both = Tagged(id("user_decorators@Filled"))(Both) or Both
	Both = _decorator_1(Both) or Both
end
-- (Flamework) Both decorators
Reflect.decorate(Both, "$c:components@Component", Component, { {
	tag = "both",
	attributes = {
		count = t.number,
	},
} })
-- One that Flamework says nothing of.
local Bare
do
	Bare = setmetatable({}, {
		__tostring = function()
			return "Bare"
		end,
	})
	Bare.__index = Bare
	function Bare.new(...)
		local self = setmetatable({}, Bare)
		return self:constructor(...) or self
	end
	function Bare:constructor()
		self.first = "a"
	end
	function Bare:second()
	end
	Kept(t.string)(Bare, "first")
	local _descriptor = Marked(id("user_decorators@Plain"))(Bare, "second", {
		value = Bare.second,
	})
	if _descriptor then
		Bare.second = _descriptor.value
	end
	local _decorator = Named("user_decorators@Plain", "Plain")
	Bare = Tagged(id("user_decorators@Filled"))(Bare) or Bare
	Bare = _decorator(Bare) or Bare
end
-- What a class extends is only looked at in one that Flamework says nothing of.
local Near
do
	local super = from(id("user_decorators@Plain"))
	Near = setmetatable({}, {
		__tostring = function()
			return "Near"
		end,
		__index = super,
	})
	Near.__index = Near
	function Near.new(...)
		local self = setmetatable({}, Near)
		return self:constructor(...) or self
	end
	function Near:constructor(...)
		super.constructor(self, ...)
	end
	Near = Tagged("near")(Near) or Near
end
-- @metadata reflect identifier
local Far
do
	local super = from(id())
	Far = setmetatable({}, {
		__tostring = function()
			return "Far"
		end,
		__index = super,
	})
	Far.__index = Far
	function Far.new(...)
		local self = setmetatable({}, Far)
		return self:constructor(...) or self
	end
	function Far:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Far metadata
		Reflect.defineMetadata(Far, "identifier", "user_decorators@Far")
	end
end
return {
	Sold = Sold,
	Item = Item,
	Plain = Plain,
	Filled = Filled,
	Both = Both,
	Bare = Bare,
	Near = Near,
	Far = Far,
}
