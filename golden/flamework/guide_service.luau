-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local Reflect = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Reflect
local Service = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "node_modules", "@flamework", "core", "out").Service
local MoonService
do
	MoonService = setmetatable({}, {
		__tostring = function()
			return "MoonService"
		end,
	})
	MoonService.__index = MoonService
	function MoonService.new(...)
		local self = setmetatable({}, MoonService)
		return self:constructor(...) or self
	end
	function MoonService:constructor()
	end
	function MoonService:onStart()
		print("The moon is up")
	end
	do
		-- (Flamework) MoonService metadata
		Reflect.defineMetadata(MoonService, "identifier", "guide_service@MoonService")
		Reflect.defineMetadata(MoonService, "flamework:implements", { "$:flamework@OnStart" })
	end
end
-- (Flamework) MoonService decorators
Reflect.decorate(MoonService, "$:flamework@Service", Service, {})
return {
	MoonService = MoonService,
}
