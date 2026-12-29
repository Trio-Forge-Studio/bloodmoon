-- What Studio said of every class that `Instance.new` could make: those whose instances have another name than their class,
-- and those it refuses, and how. From `testing/notes/studio/results/more.txt`.

-- By the name of the instance.
local OTHER: { [string]: string } = {
	Bloom = "BloomEffect",
	Blur = "BlurEffect",
	["Body Colors"] = "BodyColors",
	Clothing = "Pants Shirt",
	ColorCorrection = "ColorCorrectionEffect",
	ColorGrading = "ColorGradingEffect",
	CornerWedge = "CornerWedgePart",
	DepthOfField = "DepthOfFieldEffect",
	Event = "BindableEvent",
	Folder = "GeneratedFolder",
	Function = "BindableFunction",
	Instance = "AnimationGraphDefinition AnimationNodeDefinition AnimationValueNodeDefinition"
		.. " AnimationValueOutputDefinition Annotation AudioSearchParams BubbleChatMessageProperties"
		.. " CompositeValueCurve CurveAnimation DataStoreGetOptions DataStoreIncrementOptions DataStoreOptions"
		.. " DataStoreSetOptions EulerRotationCurve ExperienceInviteOptions FloatCurve FunctionalTest"
		.. " GetTextBoundsParams HiddenSurfaceRemovalAsset HumanoidController MarkerCurve PartOperationAsset"
		.. " PluginAction ReflectionMetadata ReflectionMetadataCallbacks ReflectionMetadataClass"
		.. " ReflectionMetadataClasses ReflectionMetadataEnum ReflectionMetadataEnumItem ReflectionMetadataEnums"
		.. " ReflectionMetadataEvents ReflectionMetadataFunctions ReflectionMetadataMember ReflectionMetadataProperties"
		.. " ReflectionMetadataYieldFunctions RotationCurve StateMachineTransitionDefinition TeleportOptions"
		.. " TextChatMessageProperties ValueCurve Vector3Curve VehicleController VisualizationMode"
		.. " VisualizationModeCategory WorkspaceAnnotation",
	Intersection = "IntersectOperation",
	Mesh = "BlockMesh CylinderMesh FileMesh SpecialMesh",
	Message = "Hint",
	NegativePart = "NegateOperation",
	PlaneConstraint = "Plane",
	Pose = "NumberPose",
	["Shirt Graphic"] = "ShirtGraphic",
	SunRays = "SunRaysEffect",
	Truss = "TrussPart",
	Union = "UnionOperation",
	Value = "BinaryStringValue BoolValue BrickColorValue CFrameValue Color3Value DoubleConstrainedValue"
		.. " IntConstrainedValue IntValue NumberValue ObjectValue RayValue StringValue Vector3Value",
	Wedge = "WedgePart",
}

-- By what a script lacks to make one.
local LACKING: { [string]: string } = {
	InternalTest = "CustomLog FollowRotationBoneBehavior FollowTwistBoneBehavior NavigationGenerator NavigationLink"
		.. " NavigationMeshConfiguration NavigationModifier RealtimeMedia",
	RobloxEngine = "CSGDictionaryService FlyweightService NonReplicatedCSGDictionaryService",
	RobloxScript = "AnimationBinding AvatarAbilityRules Breakpoint CustomFaceControls ExplorerFilter Noise RTAnimationTracker"
		.. " RelativeGui StateMachineDefinition StudioAttachment StudioCallout TrackerStreamAnimation VideoDeviceInput",
	WritePlayer = "Player",
}

local names: { [string]: string } = {}
for name, list in OTHER do
	for class in string.gmatch(list, "%S+") do
		names[class] = name
	end
end

local refused: { [string]: string } = {
	AuroraScript = "This type can not be instantiated",
	InternalSyncItem = "Internal Permission is required for this feature.",
	ParabolaAdornment = "ParabolaAdornment may only be instantiated by CoreScripts at this time",
}
for capability, list in LACKING do
	for class in string.gmatch(list, "%S+") do
		refused[class] = `The current thread cannot create '{class}' (lacking capability {capability})`
	end
end

return { names = names, refused = refused }
