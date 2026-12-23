-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local t = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@rbxts", "t", "lib", "ts").t
local _components = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "components", "out")
local BaseComponent = _components.BaseComponent
local Component = _components.Component
local Button
do
	local super = BaseComponent
	Button = setmetatable({}, {
		__tostring = function()
			return "Button"
		end,
		__index = super,
	})
	Button.__index = Button
	function Button.new(...)
		local self = setmetatable({}, Button)
		return self:constructor(...) or self
	end
	function Button:constructor(ui)
		super.constructor(self)
		self.ui = ui
	end
	do
		-- (Flamework) Button metadata
		Reflect.defineMetadata(Button, "identifier", "client/components/button@Button")
		Reflect.defineMetadata(Button, "flamework:parameters", { "client/controllers/ui@UiController" })
	end
end
-- (Flamework) Button decorators
Reflect.decorate(Button, "$c:components@Component", Component, { {
	tag = "Button",
	ancestorWhitelist = { game },
	attributes = {},
	instanceGuard = t.instanceIsA("TextButton"),
} })
return {
	Button = Button,
}
