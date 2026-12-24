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
	AddTag ClearAllChildren Clone Destroy FindFirstAncestor FindFirstAncestorOfClass FindFirstAncestorWhichIsA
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

return function(class: string, name: string): Kind?
	local found = names[class]
	return if found then found[name] else nil
end
