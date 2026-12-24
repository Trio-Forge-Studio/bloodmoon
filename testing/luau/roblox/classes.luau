-- The classes we know, by hand. A database of all of Roblox's classes takes this file's place later: nothing else
-- may know how the table looks, only `class(name)`.

type Property = { type: string, default: any?, read_only: boolean? }
export type Class = {
	name: string,
	superclass: string?,
	creatable: boolean,
	service: boolean,
	properties: { [string]: Property },
	-- Only some of its properties are listed: a name we do not find may still be Roblox's.
	partial: boolean,
}

local classes: { [string]: Class } = {}

local function add(name: string, superclass: string?, what: string, properties: { [string]: Property }?)
	classes[name] = {
		name = name,
		superclass = superclass,
		creatable = what == "creatable",
		service = what == "service",
		properties = properties or {},
		partial = true,
	}
end

add("Instance", nil, "abstract", {
	Archivable = { type = "boolean", default = true },
	ClassName = { type = "string", read_only = true },
	Name = { type = "string" },
	Parent = { type = "Instance" },
})

add("ServiceProvider", "Instance", "abstract")
add("DataModel", "ServiceProvider", "abstract", {
	GameId = { type = "number", default = 0, read_only = true },
	JobId = { type = "string", default = "", read_only = true },
	PlaceId = { type = "number", default = 0, read_only = true },
	PlaceVersion = { type = "number", default = 0, read_only = true },
	PrivateServerId = { type = "string", default = "", read_only = true },
	Workspace = { type = "Instance", read_only = true },
})

add("PVInstance", "Instance", "abstract")
add("BasePart", "PVInstance", "abstract")
add("FormFactorPart", "BasePart", "abstract")
add("TriangleMeshPart", "BasePart", "abstract")
add("Part", "FormFactorPart", "creatable")
add("WedgePart", "FormFactorPart", "creatable")
add("MeshPart", "TriangleMeshPart", "creatable")
add("Model", "PVInstance", "creatable")
add("Actor", "Model", "creatable")
add("WorldRoot", "Model", "abstract")
add("Folder", "Instance", "creatable")
add("Configuration", "Instance", "creatable")
add("Tool", "BackpackItem", "creatable")
add("BackpackItem", "Model", "abstract")

add("LuaSourceContainer", "Instance", "abstract")
add("BaseScript", "LuaSourceContainer", "abstract")
add("Script", "BaseScript", "creatable")
add("LocalScript", "Script", "creatable")
add("ModuleScript", "LuaSourceContainer", "creatable")

add("Workspace", "WorldRoot", "service")
add("StarterGui", "BasePlayerGui", "service")
add("BasePlayerGui", "Instance", "abstract")
add("StarterPlayer", "Instance", "service")
add("StarterPlayerScripts", "Instance", "abstract")
add("StarterCharacterScripts", "StarterPlayerScripts", "abstract")

for _, name in
	{
		"AnalyticsService",
		"AssetService",
		"AvatarEditorService",
		"BadgeService",
		"Chat",
		"CollectionService",
		"ContentProvider",
		"ContextActionService",
		"CoreGui",
		"DataStoreService",
		"Debris",
		"GamepadService",
		"GroupService",
		"GuiService",
		"HapticService",
		"HttpService",
		"InsertService",
		"KeyframeSequenceProvider",
		"Lighting",
		"LocalizationService",
		"LogService",
		"MarketplaceService",
		"MaterialService",
		"MemoryStoreService",
		"MessagingService",
		"PathfindingService",
		"PhysicsService",
		"Players",
		"PolicyService",
		"ProximityPromptService",
		"ReflectionService",
		"ReplicatedFirst",
		"ReplicatedStorage",
		"RunService",
		"ScriptContext",
		"ServerScriptService",
		"ServerStorage",
		"SocialService",
		"SoundService",
		"StarterPack",
		"Stats",
		"Teams",
		"TeleportService",
		"TestService",
		"TextChatService",
		"TextService",
		"TweenService",
		"UserInputService",
		"UserService",
		"VRService",
	}
do
	add(name, "Instance", "service")
end

return function(name: string): Class?
	return classes[name]
end
