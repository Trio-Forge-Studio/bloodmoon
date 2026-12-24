-- Which names of a class are methods, events or callbacks. The class database has no such names: they will come from
-- `@rbxts/types`. A name listed here that no part of the stand-ins answers raises "does not exist in bloodmoon test".

export type Kind = "method" | "event" | "callback"

local names: { [string]: { [string]: Kind } } = {}

local function add(class: string, kind: Kind, list: string)
	names[class] = names[class] or {}
	for name in string.gmatch(list, "%S+") do
		names[class][name] = kind
	end
end

add(
	"Instance",
	"method",
	[[
	AddTag children ClearAllChildren clone Clone destroy Destroy FindFirstAncestor FindFirstAncestorOfClass
	FindFirstAncestorWhichIsA findFirstChild getChildren isA isDescendantOf remove Remove
	FindFirstChild FindFirstChildOfClass FindFirstChildWhichIsA FindFirstDescendant GetActor GetAttribute
	GetAttributeChangedSignal GetAttributes GetChildren GetDebugId GetDescendants GetFullName GetPropertyChangedSignal
	GetStyled GetStyledPropertyChangedSignal GetTags HasTag IsA IsAncestorOf IsDescendantOf IsPropertyModified
	QueryDescendants RemoveTag ResetPropertyToDefault SetAttribute WaitForChild
]]
)
add(
	"Instance",
	"event",
	[[
	AncestryChanged AttributeChanged Changed ChildAdded ChildRemoved DescendantAdded DescendantRemoving Destroying
]]
)
add("ServiceProvider", "method", "FindService GetService")
add("ServiceProvider", "event", "Close ServiceAdded ServiceRemoving")
add("DataModel", "method", "BindToClose GetJobsInfo GetObjects IsLoaded SetPlaceId SetUniverseId")
add("DataModel", "event", "GraphicsQualityChangeRequest Loaded")
add(
	"RunService",
	"method",
	[[
	BindToRenderStep BindToSimulation GetPredictionStatus IsClient IsEdit IsRunMode IsRunning IsServer IsStudio Pause
	Run SetPredictionMode Stop UnbindFromRenderStep
]]
)
add(
	"RunService",
	"event",
	"Heartbeat PostSimulation PreAnimation PreRender PreSimulation RenderStepped Stepped"
)

add("BindableEvent", "method", "Fire")
add("BindableEvent", "event", "Event")
add("BindableFunction", "method", "Invoke")
add("BindableFunction", "callback", "OnInvoke")
for _, class in { "RemoteEvent", "UnreliableRemoteEvent" } do
	add(class, "method", "FireAllClients FireClient FireServer")
	add(class, "event", "OnClientEvent OnServerEvent")
end
add("RemoteFunction", "method", "InvokeClient InvokeServer")
add("RemoteFunction", "callback", "OnClientInvoke OnServerInvoke")
add(
	"CollectionService",
	"method",
	[[
	AddTag CreateCollection GetAllTags GetCollection GetCollections GetInstanceAddedSignal GetInstanceRemovedSignal
	GetTagged GetTags HasTag RemoveTag
]]
)
add("CollectionService", "event", "ItemAdded ItemRemoved TagAdded TagRemoved")
add("PVInstance", "method", "GetPivot PivotTo")
add(
	"BasePart",
	"method",
	[[
	ApplyAngularImpulse ApplyImpulse ApplyImpulseAtPosition CanCollideWith CanSetNetworkOwnership GetClosestPointOnSurface
	GetConnectedParts GetJoints GetMass GetNetworkOwner GetNetworkOwnershipAuto GetNoCollisionConstraints
	GetPartsObscuringTarget GetRenderCFrame GetTouchingParts GetVelocityAtPosition IntersectAsync IsGrounded MakeJoints
	BreakJoints Resize SetNetworkOwner SetNetworkOwnershipAuto SubtractAsync TorqueToAngularAcceleration UnionAsync
]]
)
add("BasePart", "event", "Touched TouchEnded")
add(
	"Model",
	"method",
	[[
	AddPersistentPlayer BreakJoints GetBoundingBox GetExtentsSize GetModelCFrame GetModelSize GetPersistentPlayers
	GetPrimaryPartCFrame GetScale MakeJoints MoveTo RemovePersistentPlayer ScaleTo SetPrimaryPartCFrame TranslateBy
]]
)

return function(class: string, name: string): Kind?
	local found = names[class]
	return if found then found[name] else nil
end
