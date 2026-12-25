-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Attributes whose types are marked by a unique symbol, as the interface `Boolean` is.
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
-- @metadata intrinsic-component-decorator injectable
local Door
do
	local super = BaseComponent
	Door = setmetatable({}, {
		__tostring = function()
			return "Door"
		end,
		__index = super,
	})
	Door.__index = Door
	function Door.new(...)
		local self = setmetatable({}, Door)
		return self:constructor(...) or self
	end
	function Door:constructor(...)
		super.constructor(self, ...)
	end
	do
		-- (Flamework) Door metadata
		Reflect.defineMetadata(Door, "identifier", "attributes_marked@Door")
	end
end
-- (Flamework) Door decorators
Reflect.decorate(Door, "attributes_marked@Component", Component, { {
	tag = "Door",
	defaults = {
		Open = false,
	},
	attributes = {
		Open = t.interface({}),
		Label = t.optional(t.string),
		Locked = t.optional(t.interface({})),
	},
	instanceGuard = t.instanceIsA("BasePart"),
} })
return nil
