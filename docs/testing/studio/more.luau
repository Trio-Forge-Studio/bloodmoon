-- What the first questions left open. Like `questions.luau`: `try.ps1` runs it in edit mode, and it changes nothing. What needs a
-- running game is in `more.rbxlx`.
local function show(name, make)
	print(name, "=>", select(2, pcall(make)))
end
-- Several values of one call.
local function list(name, make)
	local got = table.pack(pcall(make))
	for at = 2, got.n do
		got[at] = if type(got[at]) == "number" then string.format("%.9g", got[at]) else tostring(got[at])
	end
	print(name, "=>", table.concat(got, " ", 2, got.n))
end

-- Every class whose new instance has another name.
for name in string.gmatch([[
Accessory AccessoryDescription Accoutrement Actor AdGui AdPlacement AdPortal AdvancedDragger AirController AlignOrientation AlignPosition
AngularVelocity Animation AnimationBinding AnimationConstraint AnimationController AnimationGraphDefinition AnimationNodeDefinition
AnimationPlayer AnimationRigData AnimationValueNodeDefinition AnimationValueOutputDefinition Animator Annotation ArcHandles Atmosphere
AtmosphereSensor Attachment AudioAnalyzer AudioChannelMixer AudioChannelSplitter AudioChorus AudioCompressor AudioDeviceInput
AudioDeviceOutput AudioDistortion AudioEcho AudioEmitter AudioEqualizer AudioFader AudioFilter AudioFlanger AudioGate AudioLimiter
AudioListener AudioPitchShifter AudioPlayer AudioRecorder AudioReverb AudioSearchParams AudioSpeechToText AudioStreamReader
AudioStreamWriter AudioTextToSpeech AudioTremolo AudioWindSynthesizer AuroraScript AvatarAbilityRules AvatarAccessoryRules
AvatarAnimationRules AvatarBodyRules AvatarClothingRules AvatarCollisionRules AvatarEffectDescription AvatarRules Backpack
BallSocketConstraint Beam BillboardGui BinaryStringValue BindableEvent BindableFunction BlockMesh BloomEffect BlurEffect BodyAngularVelocity
BodyColors BodyForce BodyGyro BodyPartDescription BodyPosition BodyThrust BodyVelocity Bone BoolValue BoxHandleAdornment Breakpoint
BrickColorValue BubbleChatMessageProperties BuoyancySensor CFrameValue CSGDictionaryService Camera CanvasGroup CharacterMesh
ChorusSoundEffect ClickDetector ClimbController Clouds Color3Value ColorCorrectionEffect ColorGradingEffect CompositeValueCurve
CompressorSoundEffect ConeHandleAdornment Configuration ControlState ControllerManager ControllerPartSensor CornerWedgePart CurveAnimation
CustomEvent CustomEventReceiver CustomFaceControls CustomLog CylinderHandleAdornment CylinderMesh CylindricalConstraint DataStoreGetOptions
DataStoreIncrementOptions DataStoreOptions DataStoreSetOptions DebuggerWatch Decal DepthOfFieldEffect Dialog DialogChoice
DigitsRigDescription DistortionSoundEffect DoubleConstrainedValue DragDetector Dragger EchoSoundEffect EqualizerSoundEffect
EulerRotationCurve ExperienceInviteOptions ExplorerFilter Explosion FaceControls FeatureMatchingTable FileMesh Fire Flag FlagStand
FlangeSoundEffect FloatCurve FloorWire FluidForceSensor FlyweightService Folder FollowRotationBoneBehavior FollowTwistBoneBehavior
ForceField Frame FunctionalTest GeneratedFolder GetTextBoundsParams Glue GroundController GuiMain Handles HapticEffect Hat
HeightmapImporterService HiddenSurfaceRemovalAsset Highlight HingeConstraint Hint Hole HopperBin Humanoid HumanoidController
HumanoidDescription HumanoidRigDescription IKControl ImageButton ImageHandleAdornment ImageLabel InputAction InputActionLabel InputBinding
InputContext IntConstrainedValue IntValue InternalSyncItem IntersectOperation Keyframe KeyframeMarker KeyframeSequence LineForce
LineHandleAdornment LinearVelocity LocalScript LocalizationTable MakeupDescription ManualGlue ManualWeld MarkerCurve MaterialVariant
MemoryStoreService MeshPart Message Model ModuleScript Motor Motor6D MotorFeature NavigationGenerator NavigationLink
NavigationMeshConfiguration NavigationModifier NegateOperation NoCollisionConstraint Noise NonReplicatedCSGDictionaryService NumberPose
NumberValue ObjectValue OperationGraph Pants ParabolaAdornment Part PartOperation PartOperationAsset ParticleEmitter ParticleEmitter2D
Path2D Path3D PathfindingLink PathfindingModifier PhysicsActivitySensor PitchShiftSoundEffect Plane PlaneConstraint Player PlayerRole
PluginAction PluginCapabilities PointLight Pose PrismaticConstraint ProceduralModel ProximityPrompt ProximityPromptService
PyramidHandleAdornment RTAnimationTracker RayValue RealtimeMedia ReflectionMetadata ReflectionMetadataCallbacks ReflectionMetadataClass
ReflectionMetadataClasses ReflectionMetadataEnum ReflectionMetadataEnumItem ReflectionMetadataEnums ReflectionMetadataEvents
ReflectionMetadataFunctions ReflectionMetadataMember ReflectionMetadataProperties ReflectionMetadataYieldFunctions RelativeGui RemoteEvent
RemoteFunction RenderingTest ReverbSoundEffect RigidConstraint RocketPropulsion RodConstraint RopeConstraint Rotate RotateP RotateV
RotationCurve ScreenGui Script ScrollingFrame Seat SelectionBox SelectionPartLasso SelectionPointLasso SelectionSphere Shirt ShirtGraphic
SkateboardController SkateboardPlatform Skin Sky Smoke Snap Sound SoundGroup Sparkles SpawnLocation SpecialMesh SphereHandleAdornment
SpotLight SpringConstraint StandalonePluginScripts StarterGear StateMachineDefinition StateMachineTransitionDefinition StringValue
StudioAttachment StudioCallout StyleDerive StyleLink StyleQuery StyleRule StyleSheet SunRaysEffect SurfaceAppearance SurfaceGui SurfaceLight
SurfaceSelection SwimController Team TeleportOptions TerrainDetail TerrainRegion TestService TextBox TextButton TextChannel
TextChannelWindow TextChatCommand TextChatMessageProperties TextDocument TextGenerator TextLabel Texture Tool Torque TorsionSpringConstraint
TrackerStreamAnimation Trail TremoloSoundEffect TrussPart Tween UIAspectRatioConstraint UIBlur UICorner UIDragDetector UIFlexItem UIGradient
UIGridLayout UIListLayout UIPadding UIPageLayout UIScale UIShadow UISizeConstraint UIStroke UITableLayout UITextSizeConstraint
UnionOperation UniversalConstraint UnreliableRemoteEvent ValueCurve Vector3Curve Vector3Value VectorForce VehicleController VehicleSeat
VelocityMotor VideoDeviceInput VideoDisplay VideoFrame VideoPlayer ViewportCamera ViewportFrame VirtualInputManager VisualizationMode
VisualizationModeCategory WedgePart Weld WeldConstraint Wire WireframeHandleAdornment WorkspaceAnnotation WorldModel WrapDeformer WrapLayer
WrapTarget WrapTextureTransfer
]], "%S+") do
	local ok, made = pcall(Instance.new, name)
	if ok and made.Name ~= name then
		print("name of a new", name, "=>", made.Name)
	elseif not ok then
		print("not made", name, "=>", made)
	end
end

-- CFrame.
local a, b = CFrame.Angles(0.1, 0.2, 0.3), CFrame.Angles(-1, 2, 0.5) + Vector3.new(1, 2, 3)
show("lookAt down", function() return CFrame.lookAt(Vector3.zero, -Vector3.yAxis) end)
show("lookAt itself", function() return CFrame.lookAt(Vector3.one, Vector3.one) end)
show("lookAt other up", function() return CFrame.lookAt(Vector3.zero, Vector3.xAxis, Vector3.xAxis) end)
show("lookAt nearly up", function() return CFrame.lookAt(Vector3.zero, Vector3.new(1e-4, 1, 0)) end)
show("Inverse of none", function() return CFrame.new():Inverse() end)
show("Inverse moved", function() return b:Inverse() end)
show("product", function() return a * b end)
show("Lerp of two", function() return a:Lerp(b, 0.3) end)
show("Lerp small", function() return CFrame.new():Lerp(CFrame.Angles(0.001, 0.002, 0), 0.5) end)
show("Lerp half turn", function() return CFrame.new():Lerp(CFrame.Angles(0, math.pi, 0), 0.25) end)
show("Lerp far", function() return CFrame.Angles(0, 3, 0):Lerp(CFrame.Angles(0, -3, 0), 0.25) end)
show("Lerp beyond", function() return CFrame.new():Lerp(a, 1.5) end)
show("fromAxisAngle", function() return CFrame.fromAxisAngle(Vector3.new(1, 2, 3), 0.7) end)
show("fromQuaternion", function() return CFrame.new(0, 0, 0, 0.1, 0.2, 0.3, 0.9) end)
show("fromOrientation", function() return CFrame.fromOrientation(0.1, 0.2, 0.3) end)
list("ToAxisAngle", function() return b:ToAxisAngle() end)
list("ToEulerAnglesXYZ", function() return b:ToEulerAnglesXYZ() end)
list("ToOrientation", function() return b:ToOrientation() end)
list("Orthonormalize", function() return CFrame.new(0, 0, 0, 1, 0.1, 0, 0, 1, 0, 0, 0.2, 1):Orthonormalize() end)

-- Numbers in the other types.
local nan, inf = 0 / 0, math.huge
for name, make in {
	Vector2 = function() return Vector2.new(inf, -inf) end,
	Vector3 = function() return Vector3.new(inf, -inf, nan) end,
	UDim = function() return UDim.new(nan, 1) end,
	UDim2 = function() return UDim2.new(inf, 1, nan, 2) end,
	Color3 = function() return Color3.new(nan, inf, 2) end,
	Rect = function() return Rect.new(nan, 0, inf, 1) end,
	NumberRange = function() return NumberRange.new(-inf, inf) end,
	CFrame = function() return CFrame.new(nan, inf, 0) end,
	small = function() return NumberRange.new(1e-7, 1234567) end,
} do
	show("odd " .. name, make)
end
print("round offsets", UDim2.fromOffset(0, 0):Lerp(UDim2.fromOffset(-1, -3), 0.5), UDim.new(0, 1.7), UDim2.new(0, -1.7, 0, inf))
local label = Instance.new("TextLabel")
for _, given in { 1.5, 2.5, -1.5, 1e10 } do
	show(`ZIndex {given}`, function() label.ZIndex = given return label.ZIndex end)
end

-- Operators and assignments.
show("number first", function() return 1 + (Vector2.zero :: any) end)
show("Vector2 with text", function() return (Vector2.one :: any) * "2" end)
show("UDim with number", function() return (UDim.new() :: any) + 1 end)
show("Vector3 less", function() return (Vector3.zero :: any) < Vector3.one end)
show("Vector2 less number", function() return (Vector2.zero :: any) < 1 end)
show("Vector2 at most", function() return (Vector2.zero :: any) <= Vector2.one end)
for name, made in { UDim = UDim.new(), Color3 = Color3.new(), CFrame = CFrame.new(), Item = Enum.KeyCode.A } :: any do
	show("set known " .. name, function() made[if name == "UDim" then "Scale" elseif name == "Color3" then "R" elseif name == "Item" then "Name" else "X"] = 1 end)
	show("set unknown " .. name, function() made.Foo = 1 end)
	show("get unknown " .. name, function() return made.Foo end)
end
show("unknown item", function() return (Enum.KeyCode :: any).Foo end)
show("unknown enum", function() return (Enum :: any).Foo end)
for name, make in {
	["not from 0"] = function() return NumberSequence.new({ NumberSequenceKeypoint.new(0.5, 1), NumberSequenceKeypoint.new(1, 1) }) end,
	["not to 1"] = function() return NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.5, 1) }) end,
	["not in order"] = function() return NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.6, 1), NumberSequenceKeypoint.new(0.5, 1), NumberSequenceKeypoint.new(1, 1) }) end,
	["too long"] = function() local all = {} for at = 0, 20 do all[at + 1] = NumberSequenceKeypoint.new(at / 20, 1) end return NumberSequence.new(all) end,
} do
	show("sequence " .. name, make)
end
for seed = 1, 6 do
	print("turned interval", seed, Random.new(seed):NextInteger(5, 1), Random.new(seed):NextInteger(1.9, 5.9), Random.new(seed):NextNumber(5, 1))
end

-- What a property takes.
local part = Instance.new("Part")
for _, given in { 0, 1, "x", "false", {}, Vector3.one } :: any do
	show(`boolean from {typeof(given)} {given}`, function() part.Anchored = false part.Anchored = given return part.Anchored end)
end
show("boolean from nil", function() part.Anchored = true (part :: any).Anchored = nil return part.Anchored end)
for name, given in { number = 1, boolean = true, nothing = {}, vector = Vector3.one } :: any do
	show("text from " .. name, function() part.Name = given return part.Name end)
end
show("text from nil", function() (part :: any).Name = nil return part.Name end)
show("number from text", function() (part :: any).Transparency = "0.5" return part.Transparency end)
show("number from bad text", function() (part :: any).Transparency = "x" end)
show("number from boolean", function() (part :: any).Transparency = true return part.Transparency end)
show("enum from number", function() (part :: any).Material = 512 return part.Material end)
show("enum from bad number", function() (part :: any).Material = 1 end)
show("enum from other enum", function() (part :: any).Material = Enum.KeyCode.A end)
show("enum from boolean", function() (part :: any).Material = true end)
show("Ref from text", function() (part :: any).Parent = "x" end)
show("Color3 from vector", function() (part :: any).Color = Vector3.one end)
show("unknown property", function() (part :: any).Foo = 1 end)
show("set a method", function() (part :: any).Destroy = 1 end)
show("set an event", function() (part :: any).Changed = 1 end)

-- Calls that fail.
show("new unknown", function() return Instance.new("Foo" :: any) end)
show("new Workspace", function() return Instance.new("Workspace" :: any) end)
show("new nil", function() return (Instance.new :: any)() end)
show("GetService", function() return game:GetService("Foo" :: any) end)
show("GetPropertyChangedSignal", function() return part:GetPropertyChangedSignal("Foo" :: any) end)
show("FindFirstChild nil", function() return (part :: any):FindFirstChild() end)
show("FindFirstChild table", function() return (part :: any):FindFirstChild({}) end)
show("own parent", function() part.Parent = part end)
show("circle", function() local inner = Instance.new("Part") inner.Parent = part part.Parent = inner end)
show("destroyed", function() local gone = Instance.new("Part") gone:Destroy() gone.Parent = workspace end)
show("dot for colon", function() return (part :: any).GetChildren() end)
show("spawn a dead thread", function() local thread = coroutine.create(function() end) coroutine.resume(thread) task.spawn(thread) end)
show("wait text", function() return (task.wait :: any)("x") end)
show("connection of nil", function() return (game.Changed :: any):Connect(nil).Connected end)
show("old method", function() return type((part :: any).getMass) end)

-- Attributes.
local folder = Instance.new("Folder")
show("attribute dictionary", function() folder:SetAttribute("a", { b = 1 } :: any) end)
show("attribute function", function() folder:SetAttribute("a", print :: any) end)
show("attribute enum", function() folder:SetAttribute("a", Enum.KeyCode.A) return folder:GetAttribute("a") end)
local allowed = ""
for byte = 32, 126 do
	if pcall(folder.SetAttribute, folder, "a" .. string.char(byte), 1) then
		allowed ..= string.char(byte)
	end
end
print("attribute characters", allowed)
print("attribute nan", (function() local count = 0 folder:GetAttributeChangedSignal("n"):Connect(function() count += 1 end) folder:SetAttribute("n", nan) folder:SetAttribute("n", nan) return count end)())

-- Bindables.
local passed = Instance.new("BindableFunction")
passed.OnInvoke = function(value)
	local texts = {}
	for key, held in value do
		table.insert(texts, `{typeof(key)} {key} = {typeof(held)} {held}`)
	end
	table.sort(texts)
	return table.concat(texts, ", ")
end
for name, given in {
	hole = { [1] = 1, [3] = 3 },
	["hole in a list"] = { 1, nil, 3 },
	fraction = { [1.5] = 1 },
	["number and name"] = { [2] = 2, a = 1 },
	instance = { [part] = 1 },
	vector = { [Vector3.one] = 1 },
	item = { [Enum.KeyCode.A] = 1 },
	boolean = { [true] = 1 },
	["inner key"] = { a = { [true] = 1 } },
	["function"] = { f = print },
	empty = {},
} :: any do
	show("bindable with " .. name, function() return passed:Invoke(given) end)
end
show("callback number", function() passed.OnInvoke = 1 :: any return "taken" end)

-- JSON.
local http = game:GetService("HttpService")
for name, value in {
	color = Color3.new(), instance = part, item = Enum.KeyCode.A, ["function"] = print, ["below"] = -math.huge,
	["inner vector"] = { a = Vector3.one }, ["inner infinity"] = { math.huge }, ["from 2"] = { [2] = "x" }, ["boolean key"] = { [true] = 1 },
	tenth = 0.1, third = 1 / 3, large = 1e100, whole = 2 ^ 53, zero = -0, ["not text"] = "\255", controls = "\1\127/<>&é",
} :: any do
	show("JSON " .. name, function() return http:JSONEncode(value) end)
end
show("JSON infinity back", function() return http:JSONDecode('{"m":null,"t":"numeric","v":"inf"}') end)
show("JSON nil", function() return (http :: any):JSONEncode() end)
show("JSON bad comma", function() return http:JSONDecode("[1,]") end)
show("JSON empty text", function() return http:JSONDecode("") end)
show("UrlEncode", function() return http:UrlEncode("a b-_.~*é/") end)

-- Easing of the styles that were not asked, and what it does with other numbers.
local tweens = game:GetService("TweenService")
for _, style in { "Linear", "Sine", "Quad", "Cubic", "Quart", "Quint" } do
	for _, way in { "In", "Out", "InOut" } do
		local line = {}
		for _, alpha in { 0, 0.001, 0.123, 0.25, 0.4, 0.5, 0.6, 0.75, 0.999, 1 } do
			table.insert(line, string.format("%.9g", tweens:GetValue(alpha, (Enum.EasingStyle :: any)[style], (Enum.EasingDirection :: any)[way])))
		end
		print("easing", style, way, table.concat(line, " "))
	end
end
print("easing outside", tweens:GetValue(-1, Enum.EasingStyle.Back, Enum.EasingDirection.In), tweens:GetValue(2, Enum.EasingStyle.Back, Enum.EasingDirection.In))
local second = TweenInfo.new(0.2, Enum.EasingStyle.Linear)
show("tween unknown", function() return tweens:Create(part, second, { Foo = 1 }) end)
show("tween other type", function() return tweens:Create(part, second, { Transparency = Vector3.one }) end)
show("tween text", function() return tweens:Create(part, second, { Name = "x" }) end)
show("tween read only", function() return tweens:Create(part, second, { ClassName = "x" }) end)

-- Do tweens run in edit mode?
local value = Instance.new("NumberValue")
local tween = tweens:Create(value, second, { Value = 1 })
tween.Completed:Connect(function(state) print("tween in edit mode ended", state.Name) end)
local started = os.clock()
tween:Play()
task.wait(1)
print("tween in edit mode", tween.PlaybackState.Name, value.Value)
-- After a second it may not have moved yet.
while tween.PlaybackState ~= Enum.PlaybackState.Completed and os.clock() - started < 15 do
	task.wait(0.1)
end
print("tween in edit mode, later", string.format("%.1f s", os.clock() - started), tween.PlaybackState.Name, value.Value)
task.wait(0.5)
-- In two parts, as the output begins with this source.
print("END OF THE " .. "QUESTIONS")
