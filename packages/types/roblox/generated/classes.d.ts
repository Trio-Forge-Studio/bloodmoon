// Written by packages/types/write.mjs: do not edit it. What the reference leaves open is said in packages/types/known/.
// From the engine reference of Roblox (https://github.com/Roblox/creator-docs, 544668251d73, Studio 0.751.0.7511605), (c) Roblox Corporation,
// under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changed by us: turned into TypeScript, descriptions cut
// short, types made more exact. Roblox has no part in this file.
/** An item that a Character can wear. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Accessory) */
interface Accessory extends Accoutrement {
	readonly _nominal_Accessory: unique symbol;
	/** Specifies the AccessoryType of the Accessory (eg. Hat, Tshirt, Waist). */
	AccessoryType: Enum.AccessoryType;
}
/** Describes the appearance of an `Accessory` for the `HumanoidDescription`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AccessoryDescription) */
interface AccessoryDescription extends Instance {
	readonly _nominal_AccessoryDescription: unique symbol;
	/** The `AccessoryType` of the `Accessory` referred to by this description. */
	AccessoryType: Enum.AccessoryType;
	/** The asset ID that should be applied when applying this `AccessoryDescription`. */
	AssetId: number;
	/** A reference to the `Instance` that should be applied when applying this `AccessoryDescription`. */
	Instance: Instance | undefined;
	/** Whether the `Accessory` is layered or rigid. */
	IsLayered: boolean;
	/** The layered clothing sort order, if the `Accessory` is layered. */
	Order: number;
	/** The accessory adjustment position offset, if the `Accessory` is rigid. */
	Position: Vector3;
	/** The layered clothing puffiness, if the `Accessory` is layered. @deprecated */
	Puffiness: number;
	/** The accessory adjustment rotation offset, if the `Accessory` is rigid. */
	Rotation: Vector3;
	/** The accessory adjustment scale, if the `Accessory` is rigid. */
	Scale: Vector3;
	/** Returns the applied `Accessory`. */
	GetAppliedInstance(): Accessory | undefined;
}
/** An object that can attach to a player's character. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Accoutrement) */
interface Accoutrement extends Instance {
	readonly _nominal_Accoutrement: unique symbol;
	/** Sets the offset position of the object on the Player. */
	AttachmentForward: Vector3;
	/** The exact CFrame of the Accoutrement. */
	AttachmentPoint: CFrame;
	/** Sets the position of the object on the Player. */
	AttachmentPos: Vector3;
	/** Sets the offset position of the object on the Player. */
	AttachmentRight: Vector3;
	/** Sets the offset position of the object on the Player. */
	AttachmentUp: Vector3;
}
/** An `Actor` is a container for code that can be safely split into its own thread. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Actor) */
interface Actor extends Model {
	readonly _nominal_Actor: unique symbol;
	/** Binds a Luau callback to a message with the specified topic. */
	BindToMessage<T extends unknown[]>(topic: string, listener: (...message: T) => void): RBXScriptConnection;
	/** Binds a Luau callback to a message with the specified topic. */
	BindToMessageParallel<T extends unknown[]>(topic: string, listener: (...message: T) => void): RBXScriptConnection;
	/** Sends a message to an Actor. */
	SendMessage(topic: string, ...message: unknown[]): void;
}
/** A surface-based GUI that displays immersive ads on a face of a `Part` in the 3D world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AdGui) */
interface AdGui extends SurfaceGuiBase {
	readonly _nominal_AdGui: unique symbol;
	/** Determines the shape of the ad displayed by the `AdGui`. */
	AdShape: Enum.AdShape;
	/** Enables the AdGui to serve video ads. */
	EnableVideoAds: boolean;
	/** The image the `AdGui` displays when no ad is available to serve. */
	FallbackImage: string;
	/** The `Content` equivalent of `AdGui.FallbackImage` that supports asset URIs and `EditableImage` objects. */
	FallbackImageContent: Content;
	/** Indicates whether the `AdGui` is currently displaying a served ad. */
	readonly Status: Enum.AdUnitStatus;
	/** Used to react to the AdGui events. @deprecated This callback has been deprecated and will never be called. */
	OnAdEvent: ((eventInfo: AdEventInfo) => boolean) | undefined;
}
/** A portal that teleports players to a sponsored experience as part of immersive ads. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AdPortal) */
interface AdPortal extends Instance {
	readonly _nominal_AdPortal: unique symbol;
	/** Indicates whether the portal is currently active and able to teleport players. */
	readonly Status: Enum.AdUnitStatus;
}
/** The service responsible for in-experience advertising. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AdService) */
interface AdService extends Instance {
	readonly _nominal_AdService: unique symbol;
	/** Creates an `AdReward` to give users who watch a video ad. */
	CreateAdRewardFromDevProductId(devProductId: number): AdReward;
	/** Checks if an ad with the specified format is available to be shown to the `LocalPlayer`. @yields */
	GetAdAvailabilityNowAsync(adFormat: EnumInput<Enum.AdFormat>): GetAdAvailabilityNowResult;
	/** Checks a `Player`'s eligibility to be shown an ad integration campaign. @yields */
	GetCampaignEligibilityAsync(campaignId: string, player?: Player): GetCampaignEligibilityResult;
	/** Tracks how many times a user had the chance to watch a video ad and the rate at which they actually watched the ad. @yields */
	RegisterAdOpportunityAsync(instance: Instance, placementId?: number): void;
	/** Registers an ad disclosure button for an ad integration. */
	RegisterDisclosureButton(disclosureButton: GuiButton, adIntegrationPlacementId: string): void;
	/** Registers a part as an impression source so that viewable impressions can be measured for an ad integration placement. */
	RegisterImpressionSource(instance: Instance, adIntegrationPlacementId: string): void;
	/** Plays the video ad to the current user inside the experience. @yields */
	ShowRewardedVideoAdAsync(player: Player, reward: AdReward, placementId?: number): Enum.ShowAdResult;
	/** Show mobile video advertisements. @deprecated `ShowVideoAd` has been decommissioned and is no longer operational. */
	ShowVideoAd(): void;
	/** Stops tracking an instance that was previously registered with `RegisterAdOpportunityAsync`. */
	UnregisterAdOpportunity(instance: Instance): void;
	/** Fires when an `AdService` video closes. @deprecated `VideoAdClosed` has been decommissioned and is no longer operational. */
	readonly VideoAdClosed: RBXScriptSignal<(adShown: boolean) => void>;
}
/** An unfinished advanced variant of the `Dragger` class. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AdvancedDragger) */
interface AdvancedDragger extends Instance {
	readonly _nominal_AdvancedDragger: unique symbol;
}
/** A physics character controller that governs movement while a character is airborne. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AirController) */
interface AirController extends ControllerBase {
	readonly _nominal_AirController: unique symbol;
	/** The maximum torque the character can use to remain balanced upright. */
	BalanceMaxTorque: number;
	/** The maximum angular speed used to align the character upright. */
	BalanceSpeed: number;
	/** Determines whether angular momentum is preserved when input has stopped. */
	MaintainAngularMomentum: boolean;
	/** Determines whether linear momentum is preserved when input has stopped. */
	MaintainLinearMomentum: boolean;
	/** The maximum force that can be applied on the `ControllerManager.RootPart` for moving in the `ControllerManager.MovingDirection`. */
	MoveMaxForce: number;
	/** The maximum torque that can be applied on the `ControllerManager.RootPart` for turning towards the `ControllerManager.FacingDirection`. */
	TurnMaxTorque: number;
	/** The value multiplied by the `ControllerManager.BaseTurnSpeed`. */
	TurnSpeedFactor: number;
}
/** Constraint which applies torque to align two attachments, or to align one attachment with a goal orientation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AlignOrientation) */
interface AlignOrientation extends Constraint {
	readonly _nominal_AlignOrientation: unique symbol;
	/** The constraint's axis alignment type. */
	AlignType: Enum.AlignType;
	/** The `CFrame` orientation with which the constraint will attempt to match the orientation of `Attachment0`. */
	CFrame: CFrame;
	/** A `Vector3` world space location toward which the primary axis will attempt to align. */
	LookAtPosition: Vector3;
	/** Maximum angular velocity the constraint can use to reach its goal. */
	MaxAngularVelocity: number;
	/** Maximum torque the constraint can use to reach its goal. */
	MaxTorque: number;
	/** Whether the constraint uses one or two attachments in calculating its goal. */
	Mode: Enum.OrientationAlignmentMode;
	/** The direction of the goal's X axis, represented as a unit `Vector3`. */
	PrimaryAxis: Vector3;
	/** Determines how the constraint's axes are affected by torque. @deprecated This property is deprecated. Depending on your usage case, set `AlignType` directly to `PrimaryAxisParallel`, `PrimaryAxisPerpendicular` or `PrimaryAxisLookAt` instead. */
	PrimaryAxisOnly: boolean;
	/** Whether the constraint applies torque only to `Attachment0`, or to both attachments in equal and opposite directions. */
	ReactionTorqueEnabled: boolean;
	/** Controls how quickly the constraint reaches its goal. Higher values cause the attachment(s) to align more rapidly. */
	Responsiveness: number;
	/** Whether torque is dependent on other properties, or if the physics solver reacts as quickly as possible to complete the alignment. */
	RigidityEnabled: boolean;
	/** The direction of the goal's Y axis, represented as a unit `Vector3`. */
	SecondaryAxis: Vector3;
}
/** Constraint which applies force to move two attachments together, or to move one attachment to a goal position. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AlignPosition) */
interface AlignPosition extends Constraint {
	readonly _nominal_AlignPosition: unique symbol;
	/** Whether force is applied to the parent of `Attachment0` at that attachment's location, or at the parents' center of mass. */
	ApplyAtCenterOfMass: boolean;
	/** Determines how the constraint force will be limited. Only used if `RigidityEnabled` is `false`. */
	ForceLimitMode: Enum.ForceLimitMode;
	/** Determines the axes that the constraint uses to limit the force. Only applies when `RigidityEnabled` is `false` and `AlignPosition.ForceLimitMode` is `PerAxis`. . */
	ForceRelativeTo: Enum.ActuatorRelativeTo;
	/** Maximum force along each axis that the constraint can apply to achieve its goal. */
	MaxAxesForce: Vector3;
	/** Maximum force magnitude the constraint can apply to achieve its goal. */
	MaxForce: number;
	/** Maximum speed the attachments can move when converging. */
	MaxVelocity: number;
	/** Whether the constraint uses one or two attachments in calculating its goal. */
	Mode: Enum.PositionAlignmentMode;
	/** The position to which the constraint should move its `Attachment0`. */
	Position: Vector3;
	/** Whether the constraint applies force only to `Attachment0`, or to both attachments in equal and opposite directions. */
	ReactionForceEnabled: boolean;
	/** Controls how quickly the constraint reaches its goal. Higher values cause the attachment(s) to align more rapidly. */
	Responsiveness: number;
	/** Whether force is dependent on other properties, or if the physics solver reacts as quickly as possible to complete the alignment. */
	RigidityEnabled: boolean;
}
/** Collection of methods that allows you to track how users interact with your experiences. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnalyticsService) */
interface AnalyticsService extends Instance {
	readonly _nominal_AnalyticsService: unique symbol;
	/** Fires a custom event with a custom event name and data. @deprecated This deprecated function is a variant of `AnalyticsService:LogCustomEvent()` which should be used instead. */
	FireCustomEvent(player: Player | undefined, eventCategory: string, customData?: string | number | object): void;
	/** Report a custom event to PlayFab. @deprecated This function has been deprecated in favor of more descriptive methods, including `AnalyticsService:LogCustomEvent()`, `AnalyticsService:LogEconomyEvent()`, and `AnalyticsService:LogProgressionEvent()`. */
	FireEvent(category: string, value: string | object): void;
	/** Fire an event used to track player actions pertaining to the in-game @deprecated This deprecated function is a variant of `AnalyticsService:LogEconomyEvent()` which should be used instead. */
	FireInGameEconomyEvent(player: Player, itemName: string, economyAction: EnumInput<Enum.AnalyticsEconomyAction>, itemCategory: string, amount: number, currency: string, location: ReadonlyMap<string, string> | Record<string, string>, customData?: string | number | object): void;
	/** Fire a log event used to track errors and warnings experienced by players. @deprecated This method is deprecated. Do not use it for new work. */
	FireLogEvent(player: Player | undefined, logLevel: EnumInput<Enum.AnalyticsLogLevel>, message: string, debugInfo?: AnalyticsDebugInfo, customData?: string | number | object): void;
	/** Fire an event used to track player progression through the game. @deprecated This deprecated function is a variant of `AnalyticsService:LogProgressionEvent()` which should be used instead. */
	FirePlayerProgressionEvent(player: Player, category: string, progressionStatus: EnumInput<Enum.AnalyticsProgressionStatus>, location: ReadonlyMap<string, string> | Record<string, string>, statistics?: ReadonlyMap<string, number> | Record<string, number>, customData?: string | number | object): void;
	/** Returns coarse player segment buckets for the current experience. @yields */
	GetPlayerSegmentsAsync(player: Player): PlayerSegments;
	/** Logs an event used to track custom metrics of a user in experience. */
	LogCustomEvent(player: Player, eventName: string, value?: number, customFields?: AnalyticsCustomFields): void;
	/** Logs an event used to track player actions related in experience. */
	LogEconomyEvent(player: Player, flowType: EnumInput<Enum.AnalyticsEconomyFlowType>, currencyType: string, amount: number, endingBalance: number, transactionType: string, itemSku?: string, customFields?: AnalyticsCustomFields): void;
	/** Logs an event used to track user actions stepping through a pre-planned funnel. */
	LogFunnelStepEvent(player: Player, funnelName: string, funnelSessionId?: string, step?: number, stepName?: string, customFields?: AnalyticsCustomFields): void;
	/** Logs a journey event used to track non-linear player paths through an experience. */
	LogJourneyEvent(player: Player, journeyName: string, nodeName: string, journeySessionId?: string, customFields?: AnalyticsCustomFields): void;
	/** Logs an event used to track user actions stepping through an onboarding funnel. */
	LogOnboardingFunnelStepEvent(player: Player, step: number, stepName?: string, customFields?: AnalyticsCustomFields): void;
	/** Logs an event for when a user has completed a level attempt. */
	LogProgressionCompleteEvent(player: Player, progressionPathName: string, level: number, levelName: string, customFields?: AnalyticsCustomFields): void;
	/** Logs an event for when a user has started, completed, or failed a level attempt. */
	LogProgressionEvent(player: Player, progressionPathName: string, status: EnumInput<Enum.AnalyticsProgressionType>, level: number, levelName: string, customFields?: AnalyticsCustomFields): void;
	/** Logs an event for when a user has failed a level attempt. */
	LogProgressionFailEvent(player: Player, progressionPathName: string, level: number, levelName: string, customFields?: AnalyticsCustomFields): void;
	/** Logs an event for when a user has started a level attempt. */
	LogProgressionStartEvent(player: Player, progressionPathName: string, level: number, levelName: string, customFields?: AnalyticsCustomFields): void;
}
/** Applies torque on an assembly to maintain a constant angular velocity. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AngularVelocity) */
interface AngularVelocity extends Constraint {
	readonly _nominal_AngularVelocity: unique symbol;
	/** A `Vector3` that gives the desired or target angular velocity. */
	AngularVelocity: Vector3;
	/** Magnitude of the maximum torque the constraint can apply. */
	MaxTorque: number;
	/** Causes the constraint to apply equal and opposite reaction forces. */
	ReactionTorqueEnabled: boolean;
	/** The `ActuatorRelativeTo` value specifying the coordinate frame in which the `AngularVelocity` vector is expressed; defaults to `World`. */
	RelativeTo: Enum.ActuatorRelativeTo;
}
/** References an animation asset which can be loaded by an `AnimationController`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Animation) */
interface Animation extends Instance {
	readonly _nominal_Animation: unique symbol;
	/** A reference to the animation asset associated with this `Animation`. */
	AnimationContent: Content;
	/** Asset ID of the animation an `Animation` object is referencing. */
	AnimationId: string;
}
/** Represents all types of animation data that the Roblox animation system can consume. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationClip) */
interface AnimationClip extends Instance {
	readonly _nominal_AnimationClip: unique symbol;
	/** The length in seconds of this clip. Returns `0` until the animation has fully loaded. */
	readonly Length: number;
	/** Determines whether the animation stored in this `AnimationClip` is intended to loop. */
	Loop: boolean;
	/** Determines which clip takes priority when multiple animations are playing simultaneously. */
	Priority: Enum.AnimationPriority;
}
/** Provides functions to load and preview `AnimationClips`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationClipProvider) */
interface AnimationClipProvider extends Instance {
	readonly _nominal_AnimationClipProvider: unique symbol;
	/** @yields */
	AddAnimatedImageClipAsync(content: Content, clipName: string, frames: readonly { FrameName: string; Duration: number }[]): void;
	/** @yields */
	GetAnimatedImageClipFramesAsync(content: Content, clipName: string): { FrameName: string; Duration: number }[];
	/** @yields */
	GetAnimatedImageClipsAsync(content: Content): string[];
	GetAnimatedImageClipsChangedSignal(content: Content): RBXScriptSignal<(names: string[]) => void>;
	/** @yields */
	GetAnimatedImageFrameIndexAtTimeAsync(content: Content, clipName: string, timePosition: number): number;
	/** Returns a `AnimationClip` based on the specified assetId asynchronously. @yields */
	GetAnimationClipAsync(assetId: string): AnimationClip;
	/** This function returns an `InventoryPages` object which can be used to iterate over animations owned by a specific user. @yields @deprecated */
	GetAnimations(userId: User | number): InventoryPages;
	/** This function returns an `InventoryPages` object which can be used to iterate over animations owned by a specific user. @yields */
	GetAnimationsAsync(userId: User | number): InventoryPages;
	/** Returns a `ClipEvaluator` for the `AnimationClip` at the given content ID, loaded asynchronously. @yields */
	GetClipEvaluatorAsync(assetId: string): ClipEvaluator;
	/** Generates a temporary asset ID from a `AnimationClip` that can be used for localized testing of an animation. */
	RegisterActiveAnimationClip(animationClip: AnimationClip): string;
	/** Generates a temporary asset ID from a `AnimationClip` that can be used for localized testing of an animation. Generates a hash. */
	RegisterAnimationClip(animationClip: AnimationClip): string;
}
/** Aligns two `BaseParts` with an animate-able kinematic or force-based joint that supports physical simulation (ragdoll, arm strength). The default joint type for R15 avatar rigs. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationConstraint) */
interface AnimationConstraint extends Constraint {
	readonly _nominal_AnimationConstraint: unique symbol;
	/** Damping ratio for the rotational part of the constraint. Higher values reduce oscillation around the target orientation. */
	AngularDamping: number;
	/** Controls how rigidly the constraint enforces the rotational part of its target `Transform`. Higher values track the target orientation more stiffly. */
	AngularStrength: number;
	/** Toggles whether the constraint is kinematic or physically simulated. */
	IsKinematic: boolean;
	/** Damping ratio for the translational part of the constraint. Higher values reduce oscillation around the target position. */
	LinearDamping: number;
	/** Controls how rigidly the constraint enforces the translational part of its target `Transform`. Higher values track the target position more stiffly. */
	LinearStrength: number;
	/** Maximum force magnitude the constraint can apply to achieve its goal. */
	MaxForce: number;
	/** Maximum torque the constraint can apply to reach its goal. */
	MaxTorque: number;
	/** Describes the current animation offset of the constraint joint. */
	Transform: CFrame;
}
/** Allows animations to be loaded and applied to a character or model in place of a `Humanoid`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationController) */
interface AnimationController extends Instance {
	readonly _nominal_AnimationController: unique symbol;
	/** Returns an array of all `AnimationTracks` that are currently being played by the `AnimationController`. @deprecated */
	GetPlayingAnimationTracks(): AnimationTrack[];
	/** Loads an `Animation` onto an `AnimationController`, returning an `AnimationTrack` that can be used for playback. @deprecated This function is deprecated in favor of using `Animator:LoadAnimation()` directly (the `Animator` may be created while editing or at runtime). */
	LoadAnimation(animation: Animation): AnimationTrack;
	/** Fires whenever the `AnimationController` begins playing an animation. It returns the `AnimationTrack` playing. @deprecated */
	readonly AnimationPlayed: RBXScriptSignal<(animationTrack: AnimationTrack) => void>;
}
/** A single node within an animation graph that outputs an animation pose, connected to other nodes through named input pins. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationNodeDefinition) */
interface AnimationNodeDefinition extends Instance {
	readonly _nominal_AnimationNodeDefinition: unique symbol;
	/** A string that uniquely identifies this node within its animation graph. */
	NodeId: string;
	/** The kind of node this definition represents within its animation graph. */
	NodeType: Enum.AnimationNodeType;
	/** Appends a named input pin to the end of the ordered input pin list. */
	AddInputPin(pin: string): void;
	/** Returns the current ordered list of input pin names. */
	GetOrderedInputPinNames(): string[];
	/** Removes the first input pin matching the given name from the ordered pin list. */
	RemoveInputPin(pin: string): void;
	/** Bulk-replaces the entire ordered input pin list. */
	SetOrderedInputPinNames(pins: readonly string[]): void;
	/** Fires whenever the ordered input pin list is modified. */
	readonly InputPinsChanged: RBXScriptSignal<() => void>;
}
/** Plays back `Content` such as an `AnimatedImage`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationPlayer) */
interface AnimationPlayer extends Instance {
	readonly _nominal_AnimationPlayer: unique symbol;
	/** The animation content to play. */
	AnimationContent: Content;
	/** Whether the animation starts playing automatically when `AnimationContent` loads. */
	AutoPlay: boolean;
	/** Whether the `AnimationPlayer` is active. */
	Enabled: boolean;
	/** Whether the animation is currently playing. */
	readonly IsPlaying: boolean;
	/** Whether the animation loops. */
	Loop: boolean;
	/** A multiplier applied to the animation's playback rate. */
	Speed: number;
	/** The current playback position, in seconds. */
	TimePosition: number;
	GetParameter(name: string): unknown;
	Pause(): void;
	Play(): void;
	SetParameter(name: string, value?: unknown): void;
	Stop(): void;
	/** Fires when the animation finishes playing. */
	readonly Ended: RBXScriptSignal<() => void>;
	/** Fires when `Stop()` is called. */
	readonly Stopped: RBXScriptSignal<() => void>;
}
/** Used to store information regarding the model an animation was authored for. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationRigData) */
interface AnimationRigData extends Instance {
	readonly _nominal_AnimationRigData: unique symbol;
}
/** Controls the playback of an animation on an `Animator`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationTrack) */
interface AnimationTrack extends Instance {
	readonly _nominal_AnimationTrack: unique symbol;
	/** The `Animation` object that was used to create this `AnimationTrack`. */
	readonly Animation: Animation | undefined;
	/** A read-only property that returns true when the `AnimationTrack` is playing. */
	readonly IsPlaying: boolean;
	/** A read-only property that returns the length (in seconds) of an `AnimationTrack`. This will return `0` until the animation has fully loaded and thus may not be immediately available. */
	readonly Length: number;
	/** Sets whether the animation will repeat after finishing. If it is changed while playing the result will take effect after the animation finishes. */
	Looped: boolean;
	/** Sets the priority of an `AnimationTrack`. Depending on what this is set to, playing multiple animations at once will look to this property to figure out which `Keyframe` `Poses` should be played over one another. */
	Priority: Enum.AnimationPriority;
	/** Read-only property that gives the current playback speed of the `AnimationTrack`. */
	readonly Speed: number;
	/** Returns the position in time in seconds that an `AnimationTrack` is through playing its source animation. Can be set to make the track jump to a specific moment in the animation. */
	TimePosition: number;
	/** Read-only property that gives the current weight of the `AnimationTrack`. */
	readonly WeightCurrent: number;
	/** Read-only property that gives the current weight of the `AnimationTrack`. */
	readonly WeightTarget: number;
	/** Changes the `AnimationTrack.Speed` of an animation. A positive value for speed plays the animation forward, a negative one plays it backwards, and `0` pauses it. */
	AdjustSpeed(speed?: number): void;
	/** Changes the weight of an animation, with the optional `fadeTime` parameter determining how long it takes for `AnimationTrack.WeightCurrent` to reach `AnimationTrack.WeightTarget`. */
	AdjustWeight(weight?: number, fadeTime?: number): void;
	/** Returns an `RBXScriptSignal` (event) that fires when a specified `KeyframeMarker` has been hit in an `animation`. */
	GetMarkerReachedSignal(name: string): RBXScriptSignal<(value: string) => void>;
	/** Returns the value of a parameter on the animation graph by key. Returns nil if the parameter has not been set. */
	GetParameter(key: string): unknown;
	/** Returns a dictionary of parameter values initially set as instance attributes on the `AnimationGraphDefinition` instance used to build the animation graph inside this track. */
	GetParameterDefaults(): Map<string, unknown>;
	/** Returns the time position of the first `Keyframe` of the given name in an `AnimationTrack`. */
	GetTimeOfKeyframe(keyframeName: string): number;
	/** Plays the `AnimationTrack`. Once called an `AnimationTrack` will play with the specified `fadeTime`, weight and speed. */
	Play(fadeTime?: number, weight?: number, speed?: number): void;
	/** Sets a parameter value on the animation graph, driving animation graph node inputs. */
	SetParameter(key: string, value: unknown): void;
	/** Stops the `AnimationTrack`. */
	Stop(fadeTime?: number): void;
	/** Fires when an `AnimationTrack` loops on the next update following the end of the previous animation loop. */
	readonly DidLoop: RBXScriptSignal<() => void>;
	/** Fires when the `AnimationTrack` is completely done moving anything in the world. */
	readonly Ended: RBXScriptSignal<() => void>;
	/** Fires every time playback of an `AnimationTrack` reaches a `Keyframe` that does not have the default name of `Keyframe`. @deprecated This event has been superseded by the `AnimationTrack:GetMarkerReachedSignal()` method. */
	readonly KeyframeReached: RBXScriptSignal<(keyframeName: string) => void>;
	/** Fires when the `AnimationTrack` finishes playing. The AnimationTrack might still animate the subject while the animation "fades out". To catch when the AnimationTrack is completely done moving anything in the world, use the `AnimationTrack.Ended` event. */
	readonly Stopped: RBXScriptSignal<() => void>;
}
/** A node within an animation graph that outputs one or more values instead of an animation pose. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationValueNodeDefinition) */
interface AnimationValueNodeDefinition extends Instance {
	readonly _nominal_AnimationValueNodeDefinition: unique symbol;
	/** A string that uniquely identifies this node within its animation graph. */
	NodeId: string;
	/** The kind of node this definition represents within its animation graph. */
	NodeType: Enum.AnimationValueNodeType;
}
/** A single output endpoint produced by an `AnimationValueNodeDefinition`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AnimationValueOutputDefinition) */
interface AnimationValueOutputDefinition extends Instance {
	readonly _nominal_AnimationValueOutputDefinition: unique symbol;
}
/** Responsible for the playback and replication of `Animations`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Animator) */
interface Animator extends Instance {
	readonly _nominal_Animator: unique symbol;
	/** Indicates whether animation evaluation was throttled (skipped) this frame for this `Animator`. */
	readonly EvaluationThrottled: boolean;
	/** Controls whether animation LOD throttling is allowed for this `Animator`. When set to `false`, animations always evaluate at full fidelity. */
	PreferLodEnabled: boolean;
	/** Computes relative velocities between parts and applies them to `Motor6D.Part1`. */
	ApplyJointVelocities(motors: readonly Motor6D[]): void;
	/** Returns the list of currently active `AnimationTracks`. */
	GetPlayingAnimationTracks(): AnimationTrack[];
	/** Returns an existing `AnimationTrack` on this `Animator` that was loaded from an `Animation` with the given animation ID. Unlike `LoadAnimation()`, this method does not create a new `AnimationTrack` instance. */
	GetTrackByAnimationId(animationId: string): AnimationTrack | undefined;
	/** Loads an `Animation` onto an `Animator`, returning an `AnimationTrack`. */
	LoadAnimation(animation: Animation): AnimationTrack;
	/** Increments the `AnimationTrack.TimePosition` of all playing `AnimationTracks` that are loaded onto the `Animator`, applying the offsets to the model associated with the `Animator`. For use in the command bar or by plugins only. */
	StepAnimations(deltaTime: number): void;
	/** Fires when the `Animator` starts playing an `AnimationTrack`. */
	readonly AnimationPlayed: RBXScriptSignal<(animationTrack: AnimationTrack) => void>;
}
/** The `ArcHandles` object places 3D arc handles around any 3D object that its `Adornee` is set to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ArcHandles) */
interface ArcHandles extends HandlesBase {
	readonly _nominal_ArcHandles: unique symbol;
	/** Sets the current Axes ArcHandles will show. */
	Axes: Axes;
	/** Fired when the left mouse button goes down on one of the GUI handles. */
	readonly MouseButton1Down: RBXScriptSignal<(axis: Enum.Axis) => void>;
	/** Fired when the left mouse button is released on one of the GUI handles. */
	readonly MouseButton1Up: RBXScriptSignal<(axis: Enum.Axis) => void>;
	/** Fired when the mouse moves while the MouseButton1Down event has fired, but the left mouse button has not been released yet. */
	readonly MouseDrag: RBXScriptSignal<(axis: Enum.Axis, relativeAngle: number, deltaRadius: number) => void>;
	/** Fired when a mouse "enters" the GUI handle. */
	readonly MouseEnter: RBXScriptSignal<(axis: Enum.Axis) => void>;
	/** Fired when the mouse leaves the GUI handle. */
	readonly MouseLeave: RBXScriptSignal<(axis: Enum.Axis) => void>;
}
/** Runs a local HTTP server that serves assets to real devices. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AssetDeliveryProxy) */
interface AssetDeliveryProxy extends Instance {
	readonly _nominal_AssetDeliveryProxy: unique symbol;
	/** The network interface address that the asset-delivery HTTP server binds to. */
	Interface: string;
	/** The TCP port that the asset-delivery HTTP server listens on. */
	Port: number;
	/** Controls whether the asset-delivery HTTP server is running. */
	StartServer: boolean;
}
/** Configures a single patch asset built by `IncrementalPatchBuilder` and served through `AssetDeliveryProxy`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AssetPatchSettings) */
interface AssetPatchSettings extends Instance {
	readonly _nominal_AssetPatchSettings: unique symbol;
	/** The content ID used to override this patch asset when it is served by `AssetDeliveryProxy`. */
	ContentId: string;
	/** The filesystem path where the built patch asset is cached; when empty, an in-memory cache is used instead. */
	OutputPath: string;
	/** An identifier for distinguishing patches under a single `IncrementalPatchBuilder`. Has no effect. */
	PatchId: string;
}
/** A non-replicated service that handles asset-related queries to the Roblox web API. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AssetService) */
interface AssetService extends Instance {
	readonly _nominal_AssetService: unique symbol;
	/** Modifies an existing `Decal` to contain a composite PBR textures created by layering the provided textures in the order they are provided in the `layers` array. Textures layer based on the alpha value of the color map. @yields */
	ComposeDecalAsync(decal: Decal, layers: readonly DecalLayer[]): void;
	/** Uploads a new asset to Roblox from the given object. @yields */
	CreateAssetAsync(object: RBXObject, assetType: EnumInput<Enum.AssetType>, requestParameters?: CreateAssetOptions): LuaTuple<[result: Enum.CreateAssetResult, idOrError: number | string]>;
	/** Uploads a new version for an existing asset from the given object. @yields */
	CreateAssetVersionAsync(object: RBXObject, assetType: EnumInput<Enum.AssetType>, assetId: number, requestParameters?: CreateAssetOptions): LuaTuple<[result: Enum.CreateAssetResult, versionOrError: number | string]>;
	/** Creates ephemeral, `DataModel`-scoped content from the provided content input. @yields */
	CreateDataModelContentAsync(content: Content, options?: object): LuaTuple<[result: Enum.CreateContentResult, content: Content]>;
	/** Creates a new `Decal` object using the provided `EditableImage` content maps. @yields */
	CreateDecalAsync(content: DecalContentMaps): Decal;
	/** Creates a new `EditableImage`. */
	CreateEditableImage(editableImageOptions?: EditableImageOptions): EditableImage | undefined;
	/** Creates a new `EditableImage` object populated with the given image. @yields */
	CreateEditableImageAsync(content: Content, editableImageOptions?: object): EditableImage | undefined;
	/** Creates a new, empty `EditableMesh`. */
	CreateEditableMesh(editableMeshOptions?: object): EditableMesh | undefined;
	/** Returns a new `EditableMesh` object created from an existing mesh content ID. @yields */
	CreateEditableMeshAsync(content: Content, editableMeshOptions?: EditableMeshOptions): EditableMesh | undefined;
	/** Creates a new `MeshPart` with a specified mesh ID and an optional table of fidelity values. @yields */
	CreateMeshPartAsync(meshContent: Content, options?: CreateMeshPartAsyncOptions): MeshPart;
	/** Clones a place through the given `templatePlaceID`. @yields */
	CreatePlaceAsync(placeName: string, templatePlaceID: number, description: string): number;
	/** Clones a place through the given `templatePlaceID` and puts it into the inventory of the given player. @yields @deprecated This method has been removed and is no longer functional. */
	CreatePlaceInPlayerInventoryAsync(player: Player, placeName: string, templatePlaceID: number, description: string): number;
	/** Publishes an object as a new Roblox asset, or as a new version of an existing asset, and returns `Content` pinned to the created version. @yields */
	CreatePlatformContentAsync(object: RBXObject, assetType: EnumInput<Enum.AssetType>, options?: CreatePlatformContentOptions): Content;
	/** Creates a new `SurfaceAppearance` object using the provided content maps. @yields */
	CreateSurfaceAppearanceAsync(content: SurfaceAppearanceMaps): SurfaceAppearance;
	/** Returns an array of asset IDs that are contained in a specified package. @yields @deprecated Use `GetAssetIdsForPackageAsync()` instead. */
	GetAssetIdsForPackage(packageAssetId: number): number[];
	/** Returns an array of asset IDs that are contained in a specified package. @yields */
	GetAssetIdsForPackageAsync(packageAssetId: number): number[];
	/** Provides relevant metadata about a specific audio source. @yields */
	GetAudioMetadataAsync(idList: readonly (number | string)[]): AudioMetadata[];
	/** Returns details of the contents of specified bundle. @yields */
	GetBundleDetailsAsync(bundleId: number): BundleInfo;
	/** Returns the layers that `AssetService:ComposeDecalAsync()` composed onto a `Decal`. */
	GetComposedDecalLayers(decal: Decal): (Map<string, Content | Vector2>)[];
	/** Returns the UserId of the account who created the creationID asset. @yields @deprecated This item is deprecated and no longer functions correctly. Do not use it for new work. */
	GetCreatorAssetID(creationID: number): number;
	/** Returns a `StandardPages` object which contains the name and `PlaceId` of places within the current experience. @yields */
	GetGamePlacesAsync(): StandardPages<GamePlaceInfo>;
	/** Loads a `Model` instance given its asset ID. This is the modern replacement for `InsertService:LoadAsset()` and supports loading third-party assets. @yields */
	LoadAssetAsync(assetId: number): Model;
	/** Allows in-experience asset creation for users by prompting a publish dialog. @yields */
	PromptCreatePlatformContentAsync(player: Player, object: RBXObject, assetType: EnumInput<Enum.AssetType>): LuaTuple<[result: EnumItem, assetId: number | string | undefined]>;
	/** Prompts the specified player to select and upload a video, which is then converted into an `AnimationClip`. @yields */
	PromptImportAnimationClipFromVideoAsync(player: Player, progressCallback: (status: Enum.AnimationClipFromVideoStatus) => void): LuaTuple<[status: Enum.AnimationClipFromVideoStatus, clip: AnimationClip | undefined]>;
	/** Saves the state of the current place. @yields */
	SavePlaceAsync(requestParameters?: SavePlaceOptions): void;
	/** Finds audio assets matching a variety of search criteria. @yields @deprecated Use `SearchAudioAsync()` instead. */
	SearchAudio(searchParameters: AudioSearchParams): AudioPages;
	/** Finds audio assets matching a variety of search criteria. @yields */
	SearchAudioAsync(searchParameters: AudioSearchParams): AudioPages;
}
/** The `Atmosphere` object pushes Roblox closer toward realistic environments where sunlight scatters in different ways depending on density and other air particle properties. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Atmosphere) */
interface Atmosphere extends Instance {
	readonly _nominal_Atmosphere: unique symbol;
	/** Changes the `Atmosphere` hue for subtle environmental moods. */
	Color: Color3;
	/** When used with increased `Atmosphere.Haze` and `Atmosphere.Glare`, defines the hue of the `Atmosphere` away from the sun, gradually falling off from `Atmosphere.Color` towards this value. */
	Decay: Color3;
	/** Defines the amount of particles in the `Atmosphere` and essentially controls how much in-game objects/terrain will be obscured by them. */
	Density: number;
	/** When used with increased `Atmosphere.Haze`, specifies the glow/glare of the `Atmosphere` around the sun. More glare results in an increased effect of sunlight cast onto the sky and world. */
	Glare: number;
	/** Defines the haziness of the `Atmosphere` with a visible effect both above the horizon and into the distance. */
	Haze: number;
	/** Controls how light transmits between the camera and the sky background. */
	Offset: number;
	/** Sets how far from the camera, in studs, the `Atmosphere` fog begins. */
	StartDistance: number;
}
/** A `SensorBase` that outputs data about the `AirDensity` and `RelativeWindVelocity` at the sensor's position. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AtmosphereSensor) */
interface AtmosphereSensor extends SensorBase {
	readonly _nominal_AtmosphereSensor: unique symbol;
	/** Measures the density of the air where the sensor is positioned. */
	readonly AirDensity: number;
	/** Reports the wind velocity relative to the sensor. */
	readonly RelativeWindVelocity: Vector3;
}
/** Defines a point and orientation relative to an ancestor `PVInstance`, `Bone`, or another `Attachment`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Attachment) */
interface Attachment extends Instance {
	readonly _nominal_Attachment: unique symbol;
	/** Direction of the X axis of the attachment, represented as a unit `Vector3`. */
	Axis: Vector3;
	/** `CFrame` offset of the attachment. */
	CFrame: CFrame;
	/** Orientation of the attachment relative to the orientation of its parent. */
	Orientation: Vector3;
	/** Positional offset of the attachment, relative to the position and orientation of its parent. */
	Position: Vector3;
	/** Rotation of the attachment relative to the rotation of its parent. @deprecated This property is deprecated and should not be used in new work. See `Orientation` instead. */
	Rotation: Vector3;
	/** Direction of the Y axis of the attachment, represented as a unit `Vector3`. */
	SecondaryAxis: Vector3;
	/** Toggles the in-experience visibility of the attachment. */
	Visible: boolean;
	/** Direction of the X axis of the attachment relative to the world, represented as a unit `Vector3` with a length of 1. */
	WorldAxis: Vector3;
	/** The exact `CFrame` of the attachment in world space coordinates. */
	WorldCFrame: CFrame;
	/** Orientation of the attachment relative to the world rather than its own parent. */
	WorldOrientation: Vector3;
	/** Position of the attachment relative to the world rather than its own parent. */
	WorldPosition: Vector3;
	/** Rotation of the attachment relative to the world rather than its own parent. @deprecated This item has been superseded by `WorldOrientation` which should be used in new work. */
	readonly WorldRotation: Vector3;
	/** Direction of the Y axis of the attachment relative to the world, represented as a unit `Vector3` with a length of 1. */
	WorldSecondaryAxis: Vector3;
	/** Returns the value of the attachment's `Axis`. @deprecated This method is deprecated and should not be used in new work. */
	GetAxis(): Vector3;
	/** Returns a list of `Constraints` connected to the attachment. */
	GetConstraints(): Constraint[];
	/** Returns the value of the attachment's `SecondaryAxis`. @deprecated This method is deprecated and should not be used in new work. */
	GetSecondaryAxis(): Vector3;
	/** Sets the value of the attachment's `Axis`. @deprecated This method is deprecated and should not be used in new work. */
	SetAxis(axis: Vector3): void;
	/** Sets the value of the attachment's `SecondaryAxis`. @deprecated This method is deprecated and should not be used in new work. */
	SetSecondaryAxis(axis: Vector3): void;
}
/** Takes measurements from audio streams that are connected to it via one or more `Wires`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioAnalyzer) */
interface AudioAnalyzer extends Instance {
	readonly _nominal_AudioAnalyzer: unique symbol;
	/** The loudest volume observed during the last audio buffer. */
	readonly PeakLevel: number;
	/** The root-mean-square average volume observed during the last audio buffer. */
	readonly RmsLevel: number;
	/** Enables usage of `GetSpectrum`. */
	SpectrumEnabled: boolean;
	/** Controls the resolution and timeliness of `GetSpectrum`. */
	WindowSize: Enum.AudioWindowSize;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Returns the frequency spectrum of the last audio buffer. */
	GetSpectrum(): number[];
	/** Fires when another instance is connected to or disconnected from the `AudioAnalyzer` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Combines multiple audio streams into a single, multichannel audio stream. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioChannelMixer) */
interface AudioChannelMixer extends Instance {
	readonly _nominal_AudioChannelMixer: unique symbol;
	/** Controls the output channel layout to be mixed to. */
	Layout: Enum.AudioChannelLayout;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioChannelMixer` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Splits an audio stream into component channels so that each can be processed independently. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioChannelSplitter) */
interface AudioChannelSplitter extends Instance {
	readonly _nominal_AudioChannelSplitter: unique symbol;
	/** Controls the input channel layout to be split from. */
	Layout: Enum.AudioChannelLayout;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioChannelSplitter` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Makes an audio stream sound more voluminous. If applied to a single voice, it may sound like multiple voices. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioChorus) */
interface AudioChorus extends Instance {
	readonly _nominal_AudioChorus: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Controls the maximum delay time of the copied streams in the chorus effect. */
	Depth: number;
	/** Controls the balance of plain input stream to modified output stream. */
	Mix: number;
	/** Controls the rate of pitch modulations. */
	Rate: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioChorus` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Adjusts the dynamic range of input streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioCompressor) */
interface AudioCompressor extends Instance {
	readonly _nominal_AudioCompressor: unique symbol;
	/** Controls how quickly the compressor will clamp down on volume after it surpasses `Threshold`. */
	Attack: number;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** A gain value to be applied after compression. */
	MakeupGain: number;
	/** Ratio of input volume to output volume, to be applied when surpassing `Threshold`. */
	Ratio: number;
	/** Controls how quickly the compressor will unclamp after the stream volume dips back below `Threshold`. */
	Release: number;
	/** Gain value at which the compressor will start to modify the input stream. */
	Threshold: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioCompressor` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Produces audio streams from physical devices, such as microphones. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioDeviceInput) */
interface AudioDeviceInput extends Instance {
	readonly _nominal_AudioDeviceInput: unique symbol;
	/** Determines whether the list of user IDs provided to `SetUserIdAccessList` is treated as an allow-list or deny-list. */
	AccessType: Enum.AccessModifierType;
	/** Controls whether the physical device is actively recording. */
	readonly Active: boolean;
	/** Controls whether this `AudioDeviceInput` is muted. */
	Muted: boolean;
	/** Determines whose device is producing sound. */
	Player: Player | undefined;
	/** Volume level which is multiplied onto the output audio stream. */
	Volume: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Returns a list of user IDs that are either permitted to hear or blocked from hearing this `AudioDeviceInput`. */
	GetUserIdAccessList(): number[];
	/** Sets a list of user IDs that are either permitted to hear or blocked from hearing this `AudioDeviceInput`. */
	SetUserIdAccessList(userIds: readonly number[]): void;
	/** Fires when another instance is connected to or disconnected from the `AudioDeviceInput` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Accepts audio streams to be rendered out to physical hardware devices such as speakers or headphones. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioDeviceOutput) */
interface AudioDeviceOutput extends Instance {
	readonly _nominal_AudioDeviceOutput: unique symbol;
	/** A `Player` who is intended to hear the connected audio streams. */
	Player: Player | undefined;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioDeviceOutput` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Distorts audio streams, making them sound fuzzier, grittier, and louder. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioDistortion) */
interface AudioDistortion extends Instance {
	readonly _nominal_AudioDistortion: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Controls how distorted the input stream will become. */
	Level: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioDistortion` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Overlays delayed copies of audio streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioEcho) */
interface AudioEcho extends Instance {
	readonly _nominal_AudioEcho: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** The amount of time between echoes. */
	DelayTime: number;
	/** Gain level determining how loud the original, unaltered audio stream will be. */
	DryLevel: number;
	/** How slowly echoes fade away. */
	Feedback: number;
	/** The time taken to interpolate between `DelayTime` values. */
	RampTime: number;
	/** Gain level determining how loud the echoed stream will be. */
	WetLevel: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioEcho` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Emits audio streams into the world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioEmitter) */
interface AudioEmitter extends Instance {
	readonly _nominal_AudioEmitter: unique symbol;
	/** Determines whether acoustic simulation should be used for this `AudioEmitter`. */
	AcousticSimulationEnabled: boolean;
	/** Controls which `AudioListeners` are capable of hearing this `AudioEmitter`. */
	AudioInteractionGroup: string;
	/** The minimum and maximum distance range used by the selected `DistanceAttenuationMode` preset. */
	DistanceAttenuationBounds: NumberRange;
	/** Determines how the volume of this `AudioEmitter` attenuates over distance. */
	DistanceAttenuationMode: Enum.DistanceAttenuationMode;
	/** The `Instance` whose position and orientation is used as the emitter's position if `PositionType` is set to `EmitterPositionType.Instance`. */
	PositionInstance: Instance | undefined;
	/** Determines how the `AudioEmitter` determines its 3D location. */
	PositionType: Enum.EmitterPositionType;
	/** Controls how detailed the audio simulation should be for this `AudioEmitter`. @deprecated */
	SimulationFidelity: Enum.AudioSimulationFidelity;
	/** Gets the angle attenuation curve that the `AudioEmitter` is using, or an empty table if it's using the default curve. */
	GetAngleAttenuation(): AngleAttenuationCurve;
	/** Calculates how audible this emitter is for a particular `AudioListener`. */
	GetAudibilityFor(listener: AudioListener): number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the distance attenuation curve that the `AudioEmitter` is using, or an empty table if it's using the default curve. */
	GetDistanceAttenuation(): DistanceAttenuationCurve;
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Lists all `AudioListeners` that are capable of hearing this emitter. */
	GetInteractingListeners(): AudioListener[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Sets the angle attenuation curve that the `AudioEmitter` should use, or uses a constant curve of volume `1` if none is provided. */
	SetAngleAttenuation(curve?: ReadonlyMap<number, number>): void;
	/** Sets the distance attenuation curve that the `AudioEmitter` should use, or uses an inverse rolloff curve if none is provided. */
	SetDistanceAttenuation(curve?: ReadonlyMap<number, number>): void;
	/** Fires when another instance is connected to or disconnected from the `AudioEmitter` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Adjusts the frequency content of audio streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioEqualizer) */
interface AudioEqualizer extends Instance {
	readonly _nominal_AudioEqualizer: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Gain value to be applied to the frequency content of the highest band in the equalizer. */
	HighGain: number;
	/** Gain value to be applied to the frequency content of the lowest band in the equalizer. */
	LowGain: number;
	/** Gain value to be applied to the frequency content of the middle band in the equalizer. */
	MidGain: number;
	/** The frequency range of the band influenced by `MidGain`. */
	MidRange: NumberRange;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioEqualizer` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Adjusts the volume of audio streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioFader) */
interface AudioFader extends Instance {
	readonly _nominal_AudioFader: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Volume level which is multiplied onto the input stream. */
	Volume: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioFader` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Adjusts the frequency content of audio streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioFilter) */
interface AudioFilter extends Instance {
	readonly _nominal_AudioFilter: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** The curve type of the band represented by the filter. */
	FilterType: Enum.AudioFilterType;
	/** The central frequency that the filter acts around. */
	Frequency: number;
	/** For peaking and shelving filters, controls volume increase or reduction. */
	Gain: number;
	/** For peaking, lowpass, highpass, bandpass, and notch filters, controls the selectiveness or resonance. */
	Q: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Returns the magnitude response of the filter at the given frequency. */
	GetGainAt(frequency: number): number;
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioFilter` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Imparts a whooshing or sweeping sound on audio streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioFlanger) */
interface AudioFlanger extends Instance {
	readonly _nominal_AudioFlanger: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Controls how strong the pitch modulation of the flanger is. */
	Depth: number;
	/** Controls the balance of plain input stream to modified output stream. */
	Mix: number;
	/** Controls the rate of pitch modulations. */
	Rate: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioFlanger` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Mutes audio streams that fall below a certain volume threshold. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioGate) */
interface AudioGate extends Instance {
	readonly _nominal_AudioGate: unique symbol;
	/** Controls how long it takes for the gate to open when the signal level rises above the `Threshold`. */
	Attack: number;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Controls how long it takes for the gate to close when the signal level drops below the `Threshold`. */
	Release: number;
	/** The gain value(s) around which the gate opens and closes. */
	Threshold: NumberRange;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioGate` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Limits how loud audio streams are allowed to be. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioLimiter) */
interface AudioLimiter extends Instance {
	readonly _nominal_AudioLimiter: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** The maximum volume tolerated. */
	MaxLevel: number;
	/** The amount of time it takes for previously limited streams to return to their normal volume. */
	Release: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioLimiter` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Records an audio stream from its surrounding `AudioEmitters` in the 3D world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioListener) */
interface AudioListener extends Instance {
	readonly _nominal_AudioListener: unique symbol;
	/** Determines whether acoustic simulation should be used for this `AudioListener`. */
	AcousticSimulationEnabled: boolean;
	/** Controls which `AudioEmitters` are audible to this `AudioListener`. */
	AudioInteractionGroup: string;
	/** The `Instance` whose position and orientation is used as the listener's position if `PositionType` is set to `ListenerPositionType.Instance`. */
	PositionInstance: Instance | undefined;
	/** Determines how the `AudioListener` determines its 3D location. */
	PositionType: Enum.ListenerPositionType;
	/** Controls how detailed the audio simulation should be for this `AudioListener`. @deprecated */
	SimulationFidelity: Enum.AudioSimulationFidelity;
	/** Gets the angle attenuation curve that the `AudioListener` is using, or an empty table if it's using the default curve. */
	GetAngleAttenuation(): AngleAttenuationCurve;
	/** Calculates how audible an `AudioEmitter` is for this listener */
	GetAudibilityFor(emitter: AudioEmitter): number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the distance attenuation curve that the `AudioListener` is using, or an empty table if it's using the default curve. */
	GetDistanceAttenuation(): DistanceAttenuationCurve;
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Lists all `AudioEmitters` that this listener is capable of hearing. */
	GetInteractingEmitters(): AudioEmitter[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Sets the angle attenuation curve that the `AudioListener` should use, or uses a constant curve of volume `1` if none is provided. */
	SetAngleAttenuation(curve?: ReadonlyMap<number, number>): void;
	/** Sets the distance attenuation curve that the `AudioListener` should use, or uses an inverse rolloff curve if none is provided. */
	SetDistanceAttenuation(curve?: ReadonlyMap<number, number>): void;
	/** Fires when another instance is connected to or disconnected from the `AudioListener` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** A special version of the `Pages` class returned by `AssetService:SearchAudioAsync()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioPages) */
interface AudioPages extends Pages<AudioListing> {
	readonly _nominal_AudioPages: unique symbol;
}
/** Adjusts the perceived pitch of audio streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioPitchShifter) */
interface AudioPitchShifter extends Instance {
	readonly _nominal_AudioPitchShifter: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Pitch modification to be multiplied by the pitch of the input stream. */
	Pitch: number;
	/** Controls how much audio will be buffered and shifted at once. */
	WindowSize: Enum.AudioWindowSize;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioPitchShifter` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Used to play audio assets. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioPlayer) */
interface AudioPlayer extends Instance {
	readonly _nominal_AudioPlayer: unique symbol;
	/** The asset to be loaded into the `AudioPlayer`. */
	Asset: string;
	/** The asset to be loaded into the `AudioPlayer`. @deprecated This property is deprecated; use `Asset` instead. */
	AssetId: string;
	/** The audio content to be loaded into the `AudioPlayer`. */
	AudioContent: Content;
	/** Controls whether `Asset` loads automatically once assigned. */
	AutoLoad: boolean;
	/** Denotes whether this `AudioPlayer` starts playing as soon as it spawns in for the first time. */
	AutoPlay: boolean;
	/** Denotes whether this `AudioPlayer` is currently playing or planning to play. */
	readonly IsPlaying: boolean;
	/** Denotes whether this `AudioPlayer` is loaded, buffered, and ready to play. */
	readonly IsReady: boolean;
	/** A range, in seconds, denoting a desired loop start and loop end within the `PlaybackRegion` of this `AudioPlayer`. */
	LoopRegion: NumberRange;
	/** Controls whether this `AudioPlayer` loops. */
	Looping: boolean;
	/** Range in seconds denoting a desired start time (minimum) and stop time (maximum) within the `TimeLength`. */
	PlaybackRegion: NumberRange;
	/** Controls how quickly the asset will be played, which controls its pitch. */
	PlaybackSpeed: number;
	/** Denotes the length of the loaded asset. */
	readonly TimeLength: number;
	/** Tracks the current position of the playhead within the asset. */
	TimePosition: number;
	/** Controls how loudly the asset will be played. */
	Volume: number;
	/** Attempts to cancel a pre-planned future `Play` or `Stop` command. */
	Cancel(actionId?: number): boolean;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Returns a sampling of the waveform data for the loaded `Asset`. @yields */
	GetWaveformAsync(timeRange: NumberRange, samples: number): number[];
	/** Plays the `AudioPlayer` from wherever its `TimePosition` is. */
	Play(atTime?: number): number | undefined;
	/** Stops the `AudioPlayer` wherever its `TimePosition` is. */
	Stop(atTime?: number): number | undefined;
	/** Fires when the `AudioPlayer` has completed playback and stopped. */
	readonly Ended: RBXScriptSignal<() => void>;
	/** Fires when the `AudioPlayer` loops. */
	readonly Looped: RBXScriptSignal<() => void>;
	/** Fires when another instance is connected to or disconnected from the `AudioPlayer` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Records audio streams in-experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioRecorder) */
interface AudioRecorder extends Instance {
	readonly _nominal_AudioRecorder: unique symbol;
	/** Whether the `AudioRecorder` is currently recording. */
	readonly IsRecording: boolean;
	/** Controls the channel layout of the recorded audio. */
	Layout: Enum.AudioChannelLayout;
	/** The current length of the recording in seconds. */
	readonly TimeLength: number;
	/** Returns whether the `AudioRecorder` can currently record. @yields */
	CanRecordAsync(): boolean;
	/** Clears out the recording from the `AudioRecorder`. */
	Clear(): void;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Returns a `Content` object representing the current audio recording. */
	GetTemporaryContent(): Content;
	/** Returns any instances which cannot be recorded. @yields */
	GetUnrecordableInstancesAsync(): Instance[];
	/** Starts recording audio. @yields */
	RecordAsync(): void;
	/** Stops recording audio. */
	Stop(): void;
	/** Fires when another instance is connected to or disconnected from the `AudioRecorder` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Reverberates audio streams. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioReverb) */
interface AudioReverb extends Instance {
	readonly _nominal_AudioReverb: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Controls how quickly high frequency sound decays compared to the overall reverb. */
	DecayRatio: number;
	/** Controls how long it takes for the reverb to dissipate. */
	DecayTime: number;
	/** Controls how many reflections are generated. */
	Density: number;
	/** Controls how smooth and reflective the simulated surfaces are. */
	Diffusion: number;
	/** Gain level determining how loud the original, unaltered audio stream will be. */
	DryLevel: number;
	/** Controls the amount of time before reverberation begins . */
	EarlyDelayTime: number;
	/** Frequency above which sound is filtered out of the reverb. */
	HighCutFrequency: number;
	/** Time, following early delays, before diffuse reverberations begin. */
	LateDelayTime: number;
	/** Frequency below which audio can be boosted or reduced in the reverb. */
	LowShelfFrequency: number;
	/** Controls the presence of low frequency content in the reverb. */
	LowShelfGain: number;
	/** Frequency that separates low frequency decay speeds from high frequency decay speeds. */
	ReferenceFrequency: number;
	/** Gain level determining how loud the reverberated stream will be. */
	WetLevel: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioReverb` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Instance to be passed to `AssetService:SearchAudioAsync()` to search for audio assets. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioSearchParams) */
interface AudioSearchParams extends Instance {
	readonly _nominal_AudioSearchParams: unique symbol;
	/** The album the audio asset belongs to. */
	Album: string;
	/** The artist that created the audio asset. */
	Artist: string;
	/** The subtype of the audio asset. */
	AudioSubType: Enum.AudioSubType;
	/** The subtype of the audio asset. @deprecated Use `AudioSubType` instead. */
	AudioSubtype: Enum.AudioSubType;
	/** The maximum duration of the audio asset. */
	MaxDuration: number;
	/** The maximum number of results to return per page. */
	MaxPageSize: number;
	/** The minimum duration of the audio asset. */
	MinDuration: number;
	/** The keyword to search for. */
	SearchKeyword: string;
	/** How results are ordered. */
	SortType: Enum.AudioSortType;
	/** The tag of the audio asset. */
	Tag: string;
	/** The title of the audio asset. */
	Title: string;
}
/** Converts spoken audio into text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioSpeechToText) */
interface AudioSpeechToText extends Instance {
	readonly _nominal_AudioSpeechToText: unique symbol;
	/** Whether the `AudioSpeechToText` object is enabled for processing input audio into text. */
	Enabled: boolean;
	/** The text resulting from the conversion of speech audio. */
	Text: string;
	/** Whether the `AudioSpeechToText` object is detecting speech in the incoming audio signal. */
	readonly VoiceDetected: boolean;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that a `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that a `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioSpeechToText` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Reads audio samples from a connected audio stream into Luau buffers for custom analysis. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioStreamReader) */
interface AudioStreamReader extends Instance {
	readonly _nominal_AudioStreamReader: unique symbol;
	/** The channel layout of the audio stream that the reader expects. */
	Layout: Enum.AudioChannelLayout;
	/** The sample format of the audio data stored in the internal buffer. */
	readonly SampleFormat: Enum.AudioSampleFormat;
	/** The sample rate of the audio data, in Hertz. */
	readonly SampleRate: number;
	/** Controls the size of the internal ring buffer that accumulates audio samples. */
	WindowSize: Enum.AudioWindowSize;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Reads audio samples from the internal buffer without consuming them. */
	Peek(into: readonly buffer[]): number;
	/** Reads and consumes audio samples from the internal buffer. */
	Read(into: readonly buffer[]): number;
	/** Fires when another instance is connected to or disconnected from the `AudioStreamReader` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Writes audio samples from Luau buffers into an audio stream for custom synthesis. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioStreamWriter) */
interface AudioStreamWriter extends Instance {
	readonly _nominal_AudioStreamWriter: unique symbol;
	/** The channel layout of the audio stream that the writer produces. */
	Layout: Enum.AudioChannelLayout;
	/** The sample format of the audio data stored in the internal buffer. */
	readonly SampleFormat: Enum.AudioSampleFormat;
	/** The sample rate of the audio data, in Hertz. */
	readonly SampleRate: number;
	/** Controls the size of the internal ring buffer that stores audio samples before they are consumed by the audio engine. */
	WindowSize: Enum.AudioWindowSize;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Returns the number of frames that can be written without dropping samples. */
	Space(): number;
	/** Writes audio samples into the internal buffer for playback. */
	Write(audioBuffer: readonly buffer[]): number;
	/** Fires when another instance is connected to or disconnected from the `AudioStreamWriter` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Plays text as speech audio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioTextToSpeech) */
interface AudioTextToSpeech extends Instance {
	readonly _nominal_AudioTextToSpeech: unique symbol;
	/** Controls whether `AudioTextToSpeech.Text` is automatically translated into the player's language and routed to an appropriate voice. */
	AutoLocalize: boolean;
	/** Denotes whether the `AudioTextToSpeech` object is loaded, buffered, and ready to play. */
	readonly IsLoaded: boolean;
	/** Denotes whether the `AudioTextToSpeech` object is currently playing. */
	readonly IsPlaying: boolean;
	/** Controls whether the `AudioTextToSpeech` object loops. */
	Looping: boolean;
	/** Controls the pitch of the generated speech audio, which will be independent of its speed. */
	Pitch: number;
	/** Controls how quickly the speech audio will be played, which controls its pitch. */
	PlaybackSpeed: number;
	/** Controls the speed of the generated speech audio, which will be independent of its pitch. */
	Speed: number;
	/** The text to be converted into speech audio by `AudioTextToSpeech`. */
	Text: string;
	/** Denotes the length of the generated speech audio. */
	readonly TimeLength: number;
	/** Tracks the current position of the playhead within the generated speech audio. */
	TimePosition: number;
	/** The voice style to be used by `AudioTextToSpeech`. */
	VoiceId: string;
	/** Controls how loudly the generated speech audio will be played. */
	Volume: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that a `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that a `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Returns a sampling of the waveform data for the generated audio. @yields */
	GetWaveformAsync(timeRange: NumberRange, samples: number): number[];
	/** Generates speech audio. @yields */
	LoadAsync(): Enum.AssetFetchStatus;
	/** Pauses the `AudioTextToSpeech` object wherever its `TimePosition` is. */
	Pause(): void;
	/** Plays the `AudioTextToSpeech` from wherever its `TimePosition` is. */
	Play(): void;
	/** Unload the generated speech audio. */
	Unload(): void;
	/** Fires when the `AudioTextToSpeech` object has completed playback and paused. */
	readonly Ended: RBXScriptSignal<() => void>;
	/** Fires when the `AudioTextToSpeech` object loops. */
	readonly Looped: RBXScriptSignal<() => void>;
	/** Fires when another instance is connected to or disconnected from the `AudioTextToSpeech` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Creates a trembling effect on a sound by varying the volume of the sound up and down. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AudioTremolo) */
interface AudioTremolo extends Instance {
	readonly _nominal_AudioTremolo: unique symbol;
	/** Whether audio streams are passed-through unaffected by this effect. */
	Bypass: boolean;
	/** Controls how much the volume will raise and lower. */
	Depth: number;
	/** Controls how long the effect will be active during one volume oscillation. */
	Duty: number;
	/** Sets how often the effect will oscillate the volume. */
	Frequency: number;
	/** Controls the shape of the low frequency oscillations. */
	Shape: number;
	/** Time-skews the low frequency oscillations cycle. */
	Skew: number;
	/** Flatness of the low frequency oscillations shape. */
	Square: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `AudioTremolo` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** Avatar rules that turn off accessory effects and limit the size of rigid accessories. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarAccessoryRules) */
interface AvatarAccessoryRules extends Instance {
	readonly _nominal_AvatarAccessoryRules: unique symbol;
	/** Whether rigid accessories are limited to `LimitBounds`. */
	AccessoryMode: Enum.AvatarSettingsAccessoryMode;
	/** The asset ID override applied to the character's back accessory slot. */
	BackAccessoryOverride: number;
	/** Whether `SurfaceAppearance` emissive textures on the character glow. */
	EnableEmissives: boolean;
	/** Whether accessories keep their sounds and scripts. */
	EnableSound: boolean;
	/** Whether `AssetType.SpawnEffect` accessories play when the character spawns. */
	EnableSpawnEffects: boolean;
	/** Whether accessories keep their particle, light, and other visual effects. */
	EnableVFX: boolean;
	/** The asset ID override applied to the character's face accessory slot. */
	FaceAccessoryOverride: number;
	/** The asset ID override applied to the character's front accessory slot. */
	FrontAccessoryOverride: number;
	/** The asset ID override applied to the character's hair accessory slot. */
	HairAccessoryOverride: number;
	/** The asset ID override applied to the character's head accessory (hat) slot. */
	HeadAccessoryOverride: number;
	/** How far, as a percentage of the body's size, rigid accessories can extend beyond the body on each axis. */
	LimitBounds: Vector3;
	/** What happens to a rigid accessory that extends outside `LimitBounds`. */
	LimitMethod: Enum.AvatarSettingsAccessoryLimitMethod;
	/** The asset ID override applied to the character's neck accessory slot. */
	NeckAccessoryOverride: number;
	/** The asset ID override applied to the character's shoulder accessory slot. */
	ShoulderAccessoryOverride: number;
	/** The asset ID override applied to the character's waist accessory slot. */
	WaistAccessoryOverride: number;
}
/** Avatar rules that choose which animation pack characters use. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarAnimationRules) */
interface AvatarAnimationRules extends Instance {
	readonly _nominal_AvatarAnimationRules: unique symbol;
	/** Whether characters play the player's own animation packs, the standard R15 animations, or R6-style animations. */
	AnimationPacksMode: Enum.AvatarSettingsAnimationPacksMode;
	/** The asset ID override applied to the character's climbing animation. */
	ClimbAnimationOverride: number;
	/** The asset ID override applied to the character's falling animation. */
	FallAnimationOverride: number;
	/** The asset ID override applied to the character's alternate idle animation. */
	IdleAltAnimationOverride: number;
	/** The asset ID override applied to the character's idle animation. */
	IdleAnimationOverride: number;
	/** The asset ID override applied to the character's jumping animation. */
	JumpAnimationOverride: number;
	/** The asset ID override applied to the character's mood animation. */
	MoodAnimationOverride: number;
	/** The asset ID override applied to the character's running animation. */
	RunAnimationOverride: number;
	/** The asset ID override applied to the character's swimming animation. */
	SwimAnimationOverride: number;
	/** The asset ID override applied to the character's idle-while-swimming animation. */
	SwimIdleAnimationOverride: number;
	/** The asset ID override applied to the character's walking animation. */
	WalkAnimationOverride: number;
}
/** Avatar rules that limit a character's height and body scales. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarBodyRules) */
interface AvatarBodyRules extends Instance {
	readonly _nominal_AvatarBodyRules: unique symbol;
	/** The rig type a new character spawns with under these rules. */
	AvatarType: Enum.GameAvatarType;
	/** Whether the character's body scales are clamped into the `CustomBuild` ranges. */
	BuildMode: Enum.AvatarSettingsBuildMode;
	/** The allowed range of the body type scale when `BuildMode` is `AvatarSettingsBuildMode.CustomBuild`. */
	CustomBuildBodyType: NumberRange;
	/** The allowed range of the head scale when `BuildMode` is `AvatarSettingsBuildMode.CustomBuild`. */
	CustomBuildHead: NumberRange;
	/** The allowed range of the height scale when `BuildMode` is `AvatarSettingsBuildMode.CustomBuild`. */
	CustomBuildHeight: NumberRange;
	/** The allowed range of the body proportion scale when `BuildMode` is `AvatarSettingsBuildMode.CustomBuild`. */
	CustomBuildProportions: NumberRange;
	/** The allowed range of the width scale when `BuildMode` is `AvatarSettingsBuildMode.CustomBuild`. */
	CustomBuildWidth: NumberRange;
	/** The allowed range of the character's height, in studs, when `ScaleMode` is `AvatarSettingsScaleMode.CustomScale`. */
	CustomWorldHeight: NumberRange;
	/** The asset ID override applied to the character's `Head`. */
	HeadOverride: number;
	/** The asset ID override applied to the character's `LeftArm`. */
	LeftArmOverride: number;
	/** The asset ID override applied to the character's `LeftLeg`. */
	LeftLegOverride: number;
	/** The asset ID override applied to the character's `RightArm`. */
	RightArmOverride: number;
	/** The asset ID override applied to the character's `RightLeg`. */
	RightLegOverride: number;
	/** Whether the character is scaled to fit `CustomWorldHeight`. */
	ScaleMode: Enum.AvatarSettingsScaleMode;
	/** The asset ID override applied to the character's `Torso`. */
	TorsoOverride: number;
}
/** Avatar rules that limit how far layered clothing can extend from the body. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarClothingRules) */
interface AvatarClothingRules extends Instance {
	readonly _nominal_AvatarClothingRules: unique symbol;
	/** The asset ID override applied to the character's classic `Pants`. */
	ClassicPantsOverride: number;
	/** The asset ID override applied to the character's classic `Shirt`. */
	ClassicShirtOverride: number;
	/** The asset ID override applied to the character's classic `GraphicTShirt`. */
	ClassicTShirtOverride: number;
	/** Whether layered clothing is limited to `LimitBounds`. */
	ClothingMode: Enum.AvatarSettingsClothingMode;
	/** The asset ID override applied to the character's dress/skirt layered clothing slot. */
	DressSkirtAccessoryOverride: number;
	/** The asset ID override applied to the character's jacket layered clothing slot. */
	JacketAccessoryOverride: number;
	/** The asset ID override applied to the character's left shoe layered clothing slot. */
	LeftShoeAccessoryOverride: number;
	/** How far, as a percentage of the body's size, layered clothing can extend beyond the body on each axis. */
	LimitBounds: Vector3;
	/** The asset ID override applied to the character's pants layered clothing slot. */
	PantsAccessoryOverride: number;
	/** The asset ID override applied to the character's right shoe layered clothing slot. */
	RightShoeAccessoryOverride: number;
	/** The asset ID override applied to the character's layered shirt clothing slot. */
	ShirtAccessoryOverride: number;
	/** The asset ID override applied to the character's shorts layered clothing slot. */
	ShortsAccessoryOverride: number;
	/** The asset ID override applied to the character's sweater layered clothing slot. */
	SweaterAccessoryOverride: number;
	/** The asset ID override applied to the character's layered T-shirt clothing slot. */
	TShirtAccessoryOverride: number;
}
/** Avatar rules that control how a character collides with the world and detects touches. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarCollisionRules) */
interface AvatarCollisionRules extends Instance {
	readonly _nominal_AvatarCollisionRules: unique symbol;
	/** Whether a character's body parts can collide with each other and the world after the character dies. */
	BodyPartsCollidableOnDeath: boolean;
	/** Whether the character collides through its body parts, through inner boxes, or through a single box collider. */
	CollisionMode: Enum.AvatarSettingsCollisionMode;
	/** The size, in studs, of the hitbox used when `TouchAndQueryDetectionMode` is `AvatarSettingsTouchAndQueryDetectionMode.UseHitbox`. */
	HitboxSize: Vector3;
	/** The size, in studs, of the box collider used when `CollisionMode` is `AvatarSettingsCollisionMode.SingleCollider`. */
	SingleColliderSize: Vector3;
	/** Whether the body parts, the single collider, or a separate hitbox detect touches and spatial queries when `CollisionMode` is `AvatarSettingsCollisionMode.SingleCollider`. */
	TouchAndQueryDetectionMode: Enum.AvatarSettingsTouchAndQueryDetectionMode;
}
/** A service to support developer avatar creators. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarCreationService) */
interface AvatarCreationService extends Instance {
	readonly _nominal_AvatarCreationService: unique symbol;
	/** Automatically sets up a custom `Model` and/or avatar accessories. @yields */
	AutoSetupAvatarAsync(player: Player, autoSetupParams: AutoSetupParams, progressCallback?: (progressInfo: GenerationProgress) => void): string;
	/** Creates a 2D avatar preview and returns a `previewId`. @yields */
	GenerateAvatar2DPreviewAsync(avatarGeneration2dPreviewParams: AvatarPreviewParams, progressCallback?: (progressInfo: GenerationProgress) => void): string;
	/** Generates an avatar and returns a generationId. @yields */
	GenerateAvatarAsync(avatarGenerationParams: AvatarGenerationParams, progressCallback?: (progressInfo: GenerationProgress) => void): string;
	/** Gets the avatar creation token details for a list of avatar creation tokens at once. @yields */
	GetBatchTokenDetailsAsync(tokenIds: readonly string[]): AvatarCreationTokenDetails[];
	/** Gets data regarding rules that assets must abide by to pass UGC validation. */
	GetValidationRules(): ValidationRules;
	/** Load an AvatarGeneration 2D preview on the client from a previewId. @yields */
	LoadAvatar2DPreviewAsync(previewId: string): EditableImage | undefined;
	/** Loads a generated avatar using an avatar generation ID. @yields */
	LoadGeneratedAvatarAsync(generationId: string): HumanoidDescription;
	/** Prepares in-experience avatar for preview. @yields */
	PrepareAvatarForPreviewAsync(humanoidModel: Model): void;
	/** Prompts a `Player` to purchase and create an avatar asset from an `Instance`. @yields */
	PromptCreateAvatarAssetAsync(tokenId: string, player: Player, assetInstance: Instance, assetType: EnumInput<Enum.AvatarAssetType>): LuaTuple<[result: Enum.PromptCreateAssetResult, assetIdOrError: string]>;
	/** Prompts a `Player` to purchase and create an avatar from a `HumanoidDescription`. @yields */
	PromptCreateAvatarAsync(tokenId: string, player: Player, humanoidDescription: HumanoidDescription): LuaTuple<[result: Enum.PromptCreateAvatarResult, bundleIdOrError: string, outfitId: string | undefined]>;
	/** Prompts a `Player` to create and publish a makeup look from multiple makeup assets. @yields */
	PromptCreateMakeupAsync(player: Player, makeupAssetEntries: readonly MakeupAssetEntry[], thumbnailHeadColor?: Color3): LuaTuple<[result: Enum.PromptCreateOutfitResult, outfitIdOrError: string | undefined, assets: MakeupAssetResult[] | undefined]>;
	/** Prompt the `Player` to take a selfie and return the FileId. @yields */
	PromptSelectAvatarGenerationImageAsync(player: Player): string;
	/** Request an AvatarGeneration session for a `Player`. @yields */
	RequestAvatarGenerationSessionAsync(player: Player, callback: (sessionInfo: AvatarGenerationSession) => void): LuaTuple<[connection: RBXScriptConnection, waitTime: number]>;
	/** Studio only. Runs UGC validation for an `AccessoryType`. @yields */
	ValidateUGCAccessoryAsync(player?: Player, accessory?: Instance, accessoryType?: EnumInput<Enum.AccessoryType>): LuaTuple<[success: boolean, reasons: string[] | undefined]>;
	/** Studio only. Runs UGC validation for an `BodyPart`. @yields */
	ValidateUGCBodyPartAsync(player?: Player, instance?: Instance, bodyPart?: EnumInput<Enum.BodyPart>): LuaTuple<[success: boolean, reasons: string[] | undefined]>;
	/** Studio only. Runs UGC validation for a whole body. @yields */
	ValidateUGCFullBodyAsync(player?: Player, humanoidDescription?: HumanoidDescription): LuaTuple<[success: boolean, reasons: string[] | undefined]>;
	/** Fires when an in-experience-created avatar asset's moderation status has been updated from pending. */
	readonly AvatarAssetModerationCompleted: RBXScriptSignal<(assetId: number, moderationStatus: Enum.ModerationStatus) => void>;
	/** Fires when an in-experience-created avatar's moderation status has been updated from pending. @deprecated This event is deprecated. Use `AvatarCreationService.AvatarOutfitModerationCompleted` instead; the replacement event supports avatar outfits and other in-experience-created outfit types. */
	readonly AvatarModerationCompleted: RBXScriptSignal<(outfitId: number, moderationStatus: Enum.ModerationStatus) => void>;
	/** Fires on the client when moderation completes for an in-experience-created outfit. */
	readonly AvatarOutfitModerationCompleted: RBXScriptSignal<(outfitId: number, moderationStatus: Enum.ModerationStatus, outfitType: Enum.OutfitType) => void>;
}
/** A service to support developer Avatar Editors. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarEditorService) */
interface AvatarEditorService extends Instance {
	readonly _nominal_AvatarEditorService: unique symbol;
	/** Used to apply default clothing to the `HumanoidDescription` if necessary. @yields @deprecated */
	CheckApplyDefaultClothing(humanoidDescription: HumanoidDescription): HumanoidDescription | undefined;
	/** Used to apply default clothing to the `HumanoidDescription` if necessary. @yields */
	CheckApplyDefaultClothingAsync(humanoidDescription: HumanoidDescription): HumanoidDescription | undefined;
	/** Deprecated. Returns a copy of the given `HumanoidDescription` that conforms to the platform Avatar rules. @yields @deprecated */
	ConformToAvatarRules(humanoidDescription: HumanoidDescription): HumanoidDescription;
	/** Returns a copy of the given `HumanoidDescription` that conforms to the platform Avatar rules. @yields */
	ConformToAvatarRulesAsync(humanoidDescription: HumanoidDescription): HumanoidDescription;
	/** Returns the `AccessoryType` that corresponds to the given `AvatarAssetType`. */
	GetAccessoryType(avatarAssetType: EnumInput<Enum.AvatarAssetType>): Enum.AccessoryType;
	/** Returns the platform Avatar rules for things such as scaling, default shirts and pants, number of wearable assets. @yields @deprecated */
	GetAvatarRules(): PlatformAvatarRules;
	/** Returns the platform Avatar rules for things such as scaling, default shirts and pants, number of wearable assets. @yields */
	GetAvatarRulesAsync(): PlatformAvatarRules;
	/** Gets the item details for a list of items at once. @yields @deprecated */
	GetBatchItemDetails(itemIds: readonly number[], itemType: EnumInput<Enum.AvatarItemType>): ItemDetails[];
	/** Gets the item details for a list of items at once. @yields */
	GetBatchItemDetailsAsync(itemIds: readonly number[], itemType: EnumInput<Enum.AvatarItemType>): ItemDetails[];
	/** Returns a `CatalogPages` object containing bundles that include the given asset. @yields */
	GetBundlesByAssetIdAsync(assetId: number, limit?: number): CatalogPages;
	/** Returns if the `Players.LocalPlayer` has favorited the given bundle or asset. @yields @deprecated */
	GetFavorite(itemId: number, itemType: EnumInput<Enum.AvatarItemType>): boolean;
	/** Returns if the `Players.LocalPlayer` has favorited the given bundle or asset. @yields */
	GetFavoriteAsync(itemId: number, itemType: EnumInput<Enum.AvatarItemType>): boolean;
	/** Returns an array of head shape names that the `Players.LocalPlayer` owns. @yields */
	GetHeadShapesAsync(): string[];
	/** Returns an `InventoryPages` object with information about owned items in the users inventory with the given AvatarAssetTypes. @yields @deprecated */
	GetInventory(assetTypes: readonly Enum.AvatarAssetType[]): InventoryPages<AvatarInventoryItem>;
	/** Returns an `InventoryPages` object with information about owned items in the users inventory with the given AvatarAssetTypes. @yields */
	GetInventoryAsync(assetTypes: readonly Enum.AvatarAssetType[]): InventoryPages<AvatarInventoryItem>;
	/** Returns the item details for the given item. @yields @deprecated */
	GetItemDetails(itemId: number, itemType: EnumInput<Enum.AvatarItemType>): ItemDetails & ItemOwnership;
	/** Returns the item details for the given item. @yields */
	GetItemDetailsAsync(itemId: number, itemType: EnumInput<Enum.AvatarItemType>): ItemDetails & ItemOwnership;
	/** Returns the outfit details for the given outfit. @yields @deprecated */
	GetOutfitDetails(outfitId: number): OutfitDetails;
	/** Returns the outfit details for the given outfit. @yields */
	GetOutfitDetailsAsync(outfitId: number): OutfitDetails;
	/** Returns outfit data for the `Players.LocalPlayer`. @yields @deprecated */
	GetOutfits(outfitSource?: EnumInput<Enum.OutfitSource>, outfitType?: EnumInput<Enum.OutfitType>): OutfitPages;
	/** Returns outfit data for the `Players.LocalPlayer`. @yields */
	GetOutfitsAsync(outfitSource?: EnumInput<Enum.OutfitSource>, outfitType?: EnumInput<Enum.OutfitType>): OutfitPages;
	/** Returns a list of recommended assets based on a given `AssetType` and asset ID. @yields @deprecated */
	GetRecommendedAssets(assetType: EnumInput<Enum.AvatarAssetType>, contextAssetId?: number): RecommendedAsset[];
	/** Returns a list of recommended assets based on a given `AssetType` and asset ID. @yields */
	GetRecommendedAssetsAsync(assetType: EnumInput<Enum.AvatarAssetType>, contextAssetId?: number): RecommendedAsset[];
	/** Returns a list of recommended bundles for a given bundle id. @yields @deprecated */
	GetRecommendedBundles(bundleId: number): RecommendedBundle[];
	/** Returns a list of recommended bundles for a given bundle id. @yields */
	GetRecommendedBundlesAsync(bundleId: number): RecommendedBundle[];
	/** Prompts the `Players.LocalPlayer` to allow the developer to read what items the user has in their inventory and other avatar editor related information. */
	PromptAllowInventoryReadAccess(): void;
	/** Prompts the `Players.LocalPlayer` to save the given `HumanoidDescription` as an outfit. */
	PromptCreateOutfit(outfit: HumanoidDescription, rigType: EnumInput<Enum.HumanoidRigType>, outfitOptions?: Record<string, never>, outfitType?: Enum.OutfitType): void;
	/** Prompts the `Players.LocalPlayer` to delete the given outfit. */
	PromptDeleteOutfit(outfitId: number): void;
	/** Prompts the `Players.LocalPlayer` to rename the given outfit. */
	PromptRenameOutfit(outfitId: number): void;
	/** Prompts the `Players.LocalPlayer` to update their avatar based on the given `HumanoidDescription` and `HumanoidRigType` of R6 or R15. */
	PromptSaveAvatar(humanoidDescription: HumanoidDescription, rigType: EnumInput<Enum.HumanoidRigType>): void;
	/** Prompts the `Players.LocalPlayer` to favorite or unfavorite the given asset or bundle. */
	PromptSetFavorite(itemId: number, itemType: EnumInput<Enum.AvatarItemType>, shouldFavorite: boolean): void;
	/** Prompts the `Players.LocalPlayer` to update the given outfit. */
	PromptUpdateOutfit(outfitId: number, updatedOutfit: HumanoidDescription, rigType: EnumInput<Enum.HumanoidRigType>): void;
	/** Returns a `CatalogPages` object containing the result of the given search. @yields @deprecated */
	SearchCatalog(searchParameters: CatalogSearchParams): CatalogPages;
	/** Returns a `CatalogPages` object containing the result of the given search. @yields */
	SearchCatalogAsync(searchParameters: CatalogSearchParams): CatalogPages;
	/** Fires when the `AvatarEditorService:PromptAllowInventoryReadAccess()` prompt is responded to by the user. */
	readonly PromptAllowInventoryReadAccessCompleted: RBXScriptSignal<(result: Enum.AvatarPromptResult) => void>;
	/** Fires when the PromptSaveOutfit operation is completed. */
	readonly PromptCreateOutfitCompleted: RBXScriptSignal<(result: Enum.AvatarPromptResult, failureType: Enum.CreateOutfitFailure | undefined) => void>;
	/** Fires when the PromptDeleteOutfit operation is completed. */
	readonly PromptDeleteOutfitCompleted: RBXScriptSignal<(result: Enum.AvatarPromptResult) => void>;
	/** Fires when the PromptRenameOutfit operation is completed. */
	readonly PromptRenameOutfitCompleted: RBXScriptSignal<(result: Enum.AvatarPromptResult) => void>;
	/** Fires when the `AvatarEditorService:PromptSaveAvatar()` operation is completed. */
	readonly PromptSaveAvatarCompleted: RBXScriptSignal<(result: Enum.AvatarPromptResult, humanoidDescription: HumanoidDescription) => void>;
	/** Fires when the `AvatarEditorService:PromptSetFavorite()` operation is completed. */
	readonly PromptSetFavoriteCompleted: RBXScriptSignal<(result: Enum.AvatarPromptResult) => void>;
	/** Fires when the `AvatarEditorService:PromptUpdateOutfit()` operation is completed. */
	readonly PromptUpdateOutfitCompleted: RBXScriptSignal<(result: Enum.AvatarPromptResult) => void>;
}
/** A container of avatar rules objects that can be applied to a character in place of the experience's Avatar Settings. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/AvatarRules) */
interface AvatarRules extends Instance {
	readonly _nominal_AvatarRules: unique symbol;
}
/** A container object that holds a player's inventory. Any `Tool` in a player's `Backpack` will be displayed in their inventory at the bottom of the screen. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Backpack) */
interface Backpack extends Instance {
	readonly _nominal_Backpack: unique symbol;
}
/** BackpackItem is an abstract class for backpack items such as HopperBins and Tools. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BackpackItem) */
interface BackpackItem extends Model {
	readonly _nominal_BackpackItem: unique symbol;
	/** The texture icon that is displayed for a tool in the player's backpack. Only supports asset URIs. */
	TextureContent: Content;
	/** The texture icon that is displayed for a tool in the player's backpack. */
	TextureId: string;
}
/** Provides information on badges and awards them. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BadgeService) */
interface BadgeService extends Instance {
	readonly _nominal_BadgeService: unique symbol;
	/** Award a badge to a player given the ID of each. @yields @deprecated Use `AwardBadgeAsync()` instead. */
	AwardBadge(userId: User | number, badgeId: number): boolean;
	/** Award a badge to a player given the ID of each. @yields */
	AwardBadgeAsync(userId: User | number, badgeId: number): boolean;
	/** Checks a list of badge IDs against a `UserId` and returns a list of badge IDs that the player owns. @yields @deprecated Use `GetUserBadgesAsync()` instead, which also returns the date each badge was awarded. */
	CheckUserBadgesAsync(userId: User | number, badgeIds: readonly number[]): number[];
	/** Fetch information about a badge given its ID. @yields */
	GetBadgeInfoAsync(badgeId: number): BadgeInfo;
	/** Checks a list of badge IDs against a `User` and returns, for each badge the player owns, its ID and the date it was awarded. @yields */
	GetUserBadgesAsync(userId: User | number, badgeIds: readonly number[]): UserBadge[];
	/** Returns whether a given badge is disabled. @yields @deprecated This function is deprecated. Do not use it for new work. Instead, it can be checked by calling BadgeService:GetBadgeInfoAsync() and checking the IsEnabled field. */
	IsDisabled(badgeId: number): boolean;
	/** Determines if a given badge is associated with the current game. @yields @deprecated This function is deprecated and will always return true. Do not use it for new work. */
	IsLegal(badgeId: number): boolean;
	/** Checks whether a user has the badge given the `Player.UserId` and the badge ID. @yields @deprecated This method has been superseded by `BadgeService:UserHasBadgeAsync()` which should be used for new work instead. */
	UserHasBadge(userId: User | number, badgeId: number): boolean;
	/** Checks whether a player has the badge given the `Player.UserId` and the badge ID. @yields */
	UserHasBadgeAsync(userId: User | number, badgeId: number): boolean;
}
/** Forces its two attachments into the same position and allows them to freely rotate about all three axes, with optional limits to restrict both tilt and twist. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BallSocketConstraint) */
interface BallSocketConstraint extends Constraint {
	readonly _nominal_BallSocketConstraint: unique symbol;
	/** Sets whether the `BallSocketConstraint` sets a limit on rotation based on `UpperAngle`. */
	LimitsEnabled: boolean;
	/** Sets the maximum frictional torque applied to keep its `Attachments` aligned. */
	MaxFrictionTorque: number;
	/** The visualized radius of the `BallSocketConstraint`. */
	Radius: number;
	/** How elastic `Attachments` connected by a `BallSocketConstraint` will be when they reach the end of the range specified by `UpperAngle` when `LimitsEnabled` is `true`. */
	Restitution: number;
	/** Sets whether the `BallSocketConstraint` sets a limit on twist rotation based on `TwistUpperAngle` and `TwistLowerAngle`. */
	TwistLimitsEnabled: boolean;
	/** Sets the lower twist rotation limit of the `BallSocketConstraint`, as long as `TwistLimitsEnabled` is `true`. */
	TwistLowerAngle: number;
	/** Sets the upper twist rotation limit of the `BallSocketConstraint`, as long as `TwistLimitsEnabled` is `true`. */
	TwistUpperAngle: number;
	/** Sets the upper rotation limit of the `BallSocketConstraint`, as long as `LimitsEnabled` is `true`. */
	UpperAngle: number;
}
/** Returned by `Players:GetBanHistoryAsync` to view the entire ban and unban history of any UserId. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BanHistoryPages) */
interface BanHistoryPages extends Pages<BanHistoryEntry> {
	readonly _nominal_BanHistoryPages: unique symbol;
}
/** Base class for the configuration objects that control individual built-in `CoreGui` elements. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BaseCoreGuiConfiguration) */
interface BaseCoreGuiConfiguration extends Instance {
	readonly _nominal_BaseCoreGuiConfiguration: unique symbol;
	/** Determines whether the built-in `CoreGui` element controlled by this configuration object is enabled. */
	Enabled: boolean;
}
/** The abstract base class for in-world objects that physically interact. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BasePart) */
interface BasePart extends PVInstance {
	readonly _nominal_BasePart: unique symbol;
	/** Determines whether a part is immovable by physics. */
	Anchored: boolean;
	/** The angular velocity of the part's assembly. */
	AssemblyAngularVelocity: Vector3;
	/** The center of mass of the part's assembly in world space. */
	readonly AssemblyCenterOfMass: Vector3;
	/** The linear velocity of the part's assembly. */
	AssemblyLinearVelocity: Vector3;
	/** The total mass of the part's assembly. */
	readonly AssemblyMass: number;
	/** A reference to the root part of the assembly. */
	readonly AssemblyRootPart: BasePart | undefined;
	/** Determines whether the part will physically interact with audio simulation, similar to `CastShadow` for lighting. */
	AudioCanCollide: boolean;
	/** Determines the first parameter for the SurfaceType on the Back face of a part. @deprecated */
	BackParamA: number;
	/** Determines the second parameter for the SurfaceType on the Back face of a part. @deprecated */
	BackParamB: number;
	/** Determines the type of surface for the back face of a part. */
	BackSurface: Enum.SurfaceType;
	/** Determines the kind of input for the Back face of a part. @deprecated */
	BackSurfaceInput: Enum.InputType;
	/** Determines the first parameter for the SurfaceType on the Bottom face of a part. @deprecated */
	BottomParamA: number;
	/** Determines the second parameter for the SurfaceType on the Bottom face of a part. @deprecated */
	BottomParamB: number;
	/** Determines the type of surface for the bottom face of a part. */
	BottomSurface: Enum.SurfaceType;
	/** Determines the kind of input for the Bottom face of a part. @deprecated */
	BottomSurfaceInput: Enum.InputType;
	/** Determines the color of a part. */
	BrickColor: BrickColor;
	/** Determines the position and orientation of the `BasePart` in the world. */
	CFrame: CFrame;
	/** Determines whether a part may collide with other parts. */
	CanCollide: boolean;
	/** Determines whether the part is considered during spatial query operations. */
	CanQuery: boolean;
	/** Determines if `Touched` and `TouchEnded` events fire on the part. */
	CanTouch: boolean;
	/** Determines whether or not a part casts a shadow. */
	CastShadow: boolean;
	/** Describes the local position of a part's center of mass, relative to its `CFrame`. */
	readonly CenterOfMass: Vector3;
	/** Describes the name of a part's collision group. */
	CollisionGroup: string;
	/** Describes the automatically set ID number of a part's collision group. @deprecated */
	CollisionGroupId: number;
	/** Determines the color of a part. */
	Color: Color3;
	/** Indicates the current physical properties of the part. */
	readonly CurrentPhysicalProperties: PhysicalProperties;
	/** Determines several physical properties of a part. */
	CustomPhysicalProperties: PhysicalProperties | undefined;
	/** Used to control the Elasticity of the part, but it no longer does anything. @deprecated This is only one of multiple physics-related properties. It has been deprecated in favor of `BasePart.CustomPhysicalProperties`, which combines these properties into one. */
	Elasticity: number;
	/** Used to enable or disable aerodynamic forces on parts and assemblies. */
	EnableFluidForces: boolean;
	/** The `CFrame` of the physical extents of the `BasePart`. */
	readonly ExtentsCFrame: CFrame;
	/** The actual physical size of the `BasePart` as regarded by the physics engine. */
	readonly ExtentsSize: Vector3;
	/** Used to control the Friction of the part, but now it no longer does anything. @deprecated This is only one of multiple physics-related properties. It has been deprecated in favor of `BasePart.CustomPhysicalProperties`, which combines these properties into one. */
	Friction: number;
	/** Determines the first parameter for the SurfaceType on the Front face of a part. @deprecated */
	FrontParamA: number;
	/** Determines the second parameter for the SurfaceType on the Front face of a part. @deprecated */
	FrontParamB: number;
	/** Determines the type of surface for the front face of a part. */
	FrontSurface: Enum.SurfaceType;
	/** Determines the kind of input for the Front face of a part (-Z direction). @deprecated */
	FrontSurfaceInput: Enum.InputType;
	/** Determines the first parameter for the SurfaceType on the Left face of a part. @deprecated */
	LeftParamA: number;
	/** Determines the second parameter for the SurfaceType on the Left face of a part. @deprecated */
	LeftParamB: number;
	/** Determines the type of surface for the left face of a part. */
	LeftSurface: Enum.SurfaceType;
	/** Determines the kind of input for the Left face of a part. @deprecated */
	LeftSurfaceInput: Enum.InputType;
	/** Determines a multiplier for `BasePart.Transparency` that is only visible to the local client. */
	LocalTransparencyModifier: number;
	/** Determines whether a part is selectable in Studio. */
	Locked: boolean;
	/** Describes the mass of the part, the product of its density and volume. */
	readonly Mass: number;
	/** Determines whether the part contributes to the total mass or inertia of its rigid body. */
	Massless: boolean;
	/** Determines the texture and default physical properties of a part. */
	Material: Enum.Material;
	/** The name of `MaterialVariant`. */
	MaterialVariant: string;
	/** Describes the rotation of the part in the world. */
	Orientation: Vector3;
	/** Specifies the offset of the part's pivot from its `CFrame`. */
	PivotOffset: CFrame;
	/** Describes the position of the part in the world. */
	Position: Vector3;
	/** Time since last recorded physics update. */
	readonly ReceiveAge: number;
	/** Determines how much a part reflects the skybox. */
	Reflectance: number;
	/** Describes the smallest change in size allowable by the `Resize()` method. */
	readonly ResizeIncrement: number;
	/** Describes the faces on which a part may be resized. */
	readonly ResizeableFaces: Faces;
	/** Determines the first parameter for the SurfaceType on the Right face of a part. @deprecated */
	RightParamA: number;
	/** Determines the second parameter for the SurfaceType on the Right face of a part. @deprecated */
	RightParamB: number;
	/** Determines the type of surface for the right face of a part. */
	RightSurface: Enum.SurfaceType;
	/** Determines the kind of input for the Right face of a part (-X direction). @deprecated */
	RightSurfaceInput: Enum.InputType;
	/** The main rule in determining the root part of an assembly. */
	RootPriority: number;
	/** Determines a part's change in orientation over time. @deprecated This property is deprecated. Use `AssemblyAngularVelocity` instead. */
	RotVelocity: Vector3;
	/** The rotation of the part in degrees for the three axes. */
	Rotation: Vector3;
	/** Determines the dimensions of a part (length, height, width). */
	Size: Vector3;
	/** The ratio of the part's density to the density of water determined by the `BasePart.Material`. @deprecated This item is deprecated. See `BasePart.CustomPhysicalProperties` to see how to configure the physical properties of BaseParts. Do not use it for new work. */
	readonly SpecificGravity: number;
	/** Determines the first parameter for the SurfaceType on the Top face of a part. @deprecated */
	TopParamA: number;
	/** Determines the second parameter for the SurfaceType on the Top face of a part. @deprecated */
	TopParamB: number;
	/** Determines the type of surface for the top face of a part. */
	TopSurface: Enum.SurfaceType;
	/** Determines the kind of input for the Top face of a part (+Y direction). @deprecated */
	TopSurfaceInput: Enum.InputType;
	/** Determines how much a part can be seen through (the inverse of part opacity). */
	Transparency: number;
	/** Determines a part's change in position over time. @deprecated This property is deprecated. Use `AssemblyLinearVelocity` instead. */
	Velocity: Vector3;
	/** @deprecated This deprecated property is an old Camel Case variant of the Pascal Case `BasePart.BrickColor`, which should be used instead. */
	brickColor: BrickColor;
	/** Returns the torque needed to achieve a given angular acceleration on this part's assembly, optionally accounting for gyroscopic effects. */
	AngularAccelerationToTorque(angAcceleration: Vector3, angVelocity?: Vector3): Vector3;
	/** Apply an angular impulse to the assembly. */
	ApplyAngularImpulse(impulse: Vector3): void;
	/** Apply an impulse to the assembly at the assembly's `center of mass`. */
	ApplyImpulse(impulse: Vector3): void;
	/** Apply an impulse to the assembly at specified position. */
	ApplyImpulseAtPosition(impulse: Vector3, position: Vector3): void;
	/** Subscribes to detailed per-frame contact data for the collisions this part is involved in. */
	BindToCollisionSummaries(callback: (summaries: CollisionSummary[]) => void): RBXScriptConnection;
	/** Breaks any surface connection with any adjacent part, including `Weld` and other `JointInstance`. @deprecated This method is deprecated. To break specific joints, iterate over the part's connections using `BasePart:GetJoints()` and call `Instance:Destroy()` on the joints you want to remove. */
	BreakJoints(): void;
	/** Returns whether the parts can collide with each other. */
	CanCollideWith(part: BasePart): boolean;
	/** Checks whether you can set a part's network ownership. */
	CanSetNetworkOwnership(): LuaTuple<[canSet: boolean, reason: string | undefined]>;
	/** Returns the closest point on the part's surface to the given point. */
	GetClosestPointOnSurface(position: Vector3): Vector3;
	/** Returns a table of parts connected to the object by any kind of rigid joint. */
	GetConnectedParts(recursive?: boolean): BasePart[];
	/** Returns all Joints or Constraints connected to this part that are active in the simulation. */
	GetJoints(): (JointInstance | Constraint)[];
	/** Returns the value of the `Mass` property. */
	GetMass(): number;
	/** Returns the current player who is the network owner of this part, or `nil` in case of the server. */
	GetNetworkOwner(): Player | undefined;
	/** Returns true if the game engine automatically decides the network owner for this part. */
	GetNetworkOwnershipAuto(): boolean;
	/** Returns the enabled `NoCollisionConstraint` objects currently registered for this part in its physics world. */
	GetNoCollisionConstraints(): NoCollisionConstraint[];
	/** OBSOLETE. Returns a CFrame describing where the part is being rendered at. @deprecated This item is been deprecated since interpolation is now applied to the `CFrame` directly. Do not use it for new work. */
	GetRenderCFrame(): CFrame;
	/** Returns the base part of an assembly of parts. @deprecated */
	GetRootPart(): BasePart;
	/** Returns a table of all `BasePart.CanCollide` true parts that intersect with this part. */
	GetTouchingParts(): BasePart[];
	/** Returns the linear velocity of the part's assembly at the given position relative to this part. */
	GetVelocityAtPosition(position: Vector3): Vector3;
	/** Creates a new `IntersectOperation` from the overlapping geometry of the part and the other parts in the given array. @yields */
	IntersectAsync(parts: readonly Instance[], collisionfidelity?: EnumInput<Enum.CollisionFidelity>, renderFidelity?: EnumInput<Enum.RenderFidelity>): IntersectOperation;
	/** Returns true if the object is connected to a part that will hold it in place (eg an `Anchored` part), otherwise returns false. */
	IsGrounded(): boolean;
	/** Creates a joint on any side of the object that has a surface ID that can make a joint. @deprecated SurfaceType based joining is deprecated, do not use MakeJoints for new projects. `WeldConstraints` and `HingeConstraints` should be used instead. */
	MakeJoints(): void;
	/** Changes the size of an object just like using the Studio resize tool. */
	Resize(normalId: EnumInput<Enum.NormalId>, deltaAmount: number): boolean;
	/** Sets the given player as network owner for this and all connected parts. */
	SetNetworkOwner(playerInstance?: Player): void;
	/** Lets the game engine dynamically decide who will handle the part's physics (one of the clients or the server). */
	SetNetworkOwnershipAuto(): void;
	/** Creates a new `UnionOperation` from the part, minus the geometry occupied by the parts in the given array. @yields */
	SubtractAsync(parts: readonly Instance[], collisionfidelity?: EnumInput<Enum.CollisionFidelity>, renderFidelity?: EnumInput<Enum.RenderFidelity>): UnionOperation;
	/** Returns the angular acceleration that would result from applying a given torque to this part's assembly, optionally accounting for gyroscopic effects. */
	TorqueToAngularAcceleration(torque: Vector3, angVelocity?: Vector3): Vector3;
	/** Creates a new `UnionOperation` from the part, plus the geometry occupied by the parts in the given array. @yields */
	UnionAsync(parts: readonly Instance[], collisionfidelity?: EnumInput<Enum.CollisionFidelity>, renderFidelity?: EnumInput<Enum.RenderFidelity>): UnionOperation;
	/** @deprecated This deprecated function is a variant of `BasePart:BreakJoints()` which should be used instead. */
	breakJoints(): void;
	/** @deprecated This Camel Case property has been deprecated in favor of its Pascal Case variant, `BasePart:GetMass()`. */
	getMass(): number;
	/** @deprecated This deprecated function is a variant of `BasePart:MakeJoints()` which should be used instead. */
	makeJoints(): void;
	/** @deprecated This deprecated function is a variant of `BasePart:Resize()` which should be used instead. */
	resize(normalId: EnumInput<Enum.NormalId>, deltaAmount: number): boolean;
	/** Fires on the local client when another part comes in contact with this part. @deprecated This event is deprecated in favor of `BasePart.Touched`. */
	readonly LocalSimulationTouched: RBXScriptSignal<(part: BasePart) => void>;
	/** Fires when the part's appearance changes due to a `Shirt`. @deprecated This event is deprecated. Do not use it for new work. */
	readonly OutfitChanged: RBXScriptSignal<() => void>;
	/** Fires on the local client when a part stops touching another part. @deprecated This event is deprecated in favor of `BasePart.TouchEnded`, which should be used instead. */
	readonly StoppedTouching: RBXScriptSignal<(otherPart: BasePart) => void>;
	/** Fires when a part stops touching another part as a result of physical movement. */
	readonly TouchEnded: RBXScriptSignal<(otherPart: BasePart) => void>;
	/** Fires when a part touches another part as a result of physical movement. */
	readonly Touched: RBXScriptSignal<(otherPart: BasePart) => void>;
}
/** `BasePlayerGui` is an abstract class which the GUI drawing storage classes inherit from. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BasePlayerGui) */
interface BasePlayerGui extends Instance {
	readonly _nominal_BasePlayerGui: unique symbol;
	/** Returns a list of all `GuiObject` instances occupying the given */
	GetGuiObjectsAtPosition(x: number, y: number): GuiObject[];
}
/** Abstract base class inherited by `RemoteEvent` and `UnreliableRemoteEvent` for asynchronous, one-way communication across the client-server boundary. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BaseRemoteEvent) */
interface BaseRemoteEvent extends Instance {
	readonly _nominal_BaseRemoteEvent: unique symbol;
}
/** The base class for all script objects which run automatically. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BaseScript) */
interface BaseScript extends LuaSourceContainer {
	readonly _nominal_BaseScript: unique symbol;
	/** Determines whether a `BaseScript` runs or not. */
	Disabled: boolean;
	/** Determines whether a `BaseScript` runs or not. */
	Enabled: boolean;
	/** The content ID of an uploaded script. When set binds the uploaded code to the script's `Script.Source`. @deprecated This property is now replaced by packages which has greater functionality. */
	LinkedSource: string;
	/** Determines the context under which the script runs. */
	RunContext: Enum.RunContext;
}
/** Abstract base class for `WrapTarget` and `WrapLayer` that stores cage mesh data for layered clothing deformation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BaseWrap) */
interface BaseWrap extends Instance {
	readonly _nominal_BaseWrap: unique symbol;
	/** The cage mesh this wrap uses to deform geometry, stored as a `Content` value. */
	CageMeshContent: Content;
	/** Asset ID for cage mesh. */
	CageMeshId: string;
	/** Cage mesh offset relative to parent `MeshPart`. */
	CageOrigin: CFrame;
	/** Cage mesh offset in world space. */
	readonly CageOriginWorld: CFrame;
	/** Describes where a global zero was while authoring the cage mesh in an asset creation tool. */
	ImportOrigin: CFrame;
	/** Describes where the origin (in world space) was while authoring the cage mesh in an asset creation tool. */
	readonly ImportOriginWorld: CFrame;
}
/** Connects two `Attachments` by drawing a texture between them. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Beam) */
interface Beam extends Instance {
	readonly _nominal_Beam: unique symbol;
	/** The `Attachment` the beam originates from. */
	Attachment0: Attachment | undefined;
	/** The `Attachment` the beam ends at. */
	Attachment1: Attachment | undefined;
	/** Scales the light emitted from the beam when `LightInfluence` is less than 1. */
	Brightness: number;
	/** Determines the color of the beam across its `Segments`. */
	Color: ColorSequence;
	/** Determines, along with `Attachment0`, the position of the second control point in the beam's Bézier curve. */
	CurveSize0: number;
	/** Determines, along with `Attachment1`, the position of the third control point in the beam's Bézier curve. */
	CurveSize1: number;
	/** Determines whether the beam is visible or not. */
	Enabled: boolean;
	/** Determines whether the `Segments` of the beam will always face the camera, regardless of its orientation. */
	FaceCamera: boolean;
	/** Determines to what degree the colors of the beam are blended with the colors behind it. */
	LightEmission: number;
	/** Determines the degree to which the beam is influenced by the environment's lighting. */
	LightInfluence: number;
	/** Determines a multiplier for `Beam.Transparency` that is only visible to the local client. */
	LocalTransparencyModifier: number;
	/** Sets how many straight segments the beam is made up of. */
	Segments: number;
	/** The content ID of the texture to be displayed on the beam. */
	Texture: string;
	/** The texture displayed on the beam. Supports asset URIs. */
	TextureContent: Content;
	/** Sets the length of the beam's texture, dependent on `TextureMode`. */
	TextureLength: number;
	/** Determines the manner in which the `Texture` scales and repeats. */
	TextureMode: Enum.TextureMode;
	/** Determines the speed at which the `Texture` image moves along the beam. */
	TextureSpeed: number;
	/** Determines the transparency of the beam across its segments. */
	Transparency: NumberSequence;
	/** The width of the beam at its origin (`Attachment0`), in studs. */
	Width0: number;
	/** The width of the beam at its end (`Attachment1`), in studs. */
	Width1: number;
	/** The distance, in studs, the beam display is offset relative to the `CurrentCamera`. */
	ZOffset: number;
	/** Sets the current offset of the beam's texture cycle. */
	SetTextureOffset(offset?: number): void;
}
/** An abstract class that `BlockMesh` and `CylinderMesh` inherit from. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BevelMesh) @deprecated This object serves no purpose other than being an abstract class that `BlockMesh` and `CylinderMesh` inherit from. Note non-character beveled parts were removed in 2013. Developers looking for beveled edges are required to use either `UnionOperations` or `MeshParts`. */
interface BevelMesh extends DataModelMesh {
	readonly _nominal_BevelMesh: unique symbol;
}
/** A container for `GuiObjects` that renders in 3D space facing the camera. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BillboardGui) */
interface BillboardGui extends LayerCollector {
	readonly _nominal_BillboardGui: unique symbol;
	/** Controls whether the descendants will receive input events. */
	Active: boolean;
	/** Sets the target part or attachment that the `BillboardGui` is positioned relative to. */
	Adornee: Instance | undefined;
	/** Determines whether the `BillboardGui` will always be rendered on top of other 3D objects. */
	AlwaysOnTop: boolean;
	/** Determines the factor by which the `BillboardGui` container's light is scaled when `LightInfluence` is `0`. */
	Brightness: number;
	/** Whether portions of `GuiObjects` that fall outside of the `BillboardGui` canvas borders will be drawn. */
	ClipsDescendants: boolean;
	/** The current distance in studs that the `BillboardGui` is from the player's camera. */
	readonly CurrentDistance: number;
	/** Determines the distance in studs at which the `BillboardGui` will stop scaling larger in size. @deprecated */
	DistanceLowerLimit: number;
	/** Determines the size `CurrentDistance` increments and decrements in studs as the player's camera moves closer and further from the `BillboardGui`. */
	DistanceStep: number;
	/** Determines the distance in studs at which the `BillboardGui` will stop scaling smaller in size. @deprecated */
	DistanceUpperLimit: number;
	/** Determines how the `BillboardGui` is offset from its `Adornee`, relative to the `Camera` orientation, in units half the dimensions of the model's `Camera`-aligned bounding box. */
	ExtentsOffset: Vector3;
	/** Determines how the `BillboardGui` is offset from its `Adornee`, relative to the global axes, in units half the dimensions of the model's axis-aligned bounding box. */
	ExtentsOffsetWorldSpace: Vector3;
	/** Controls how much the `BillboardGui` is influenced by environmental lighting. */
	LightInfluence: number;
	/** Controls how far away the `BillboardGui` can be displayed before it stops rendering. */
	MaxDistance: number;
	/** Used by scripts to hide the `BillboardGui` from a specific player. */
	PlayerToHideFrom: Instance | undefined;
	/** Controls the size that the `BillboardGui` will have on screen. */
	Size: UDim2;
	/** A 2D offset in size-relative units that acts like an anchor point. */
	SizeOffset: Vector2;
	/** Determines how the `BillboardGui` is offset from its `Adornee` in studs, relative to the `Camera` orientation. */
	StudsOffset: Vector3;
	/** Determines how the `BillboardGui` is offset from its `Adornee` in studs, relative to the global axes. */
	StudsOffsetWorldSpace: Vector3;
}
/** An internal type of `StringValue` object, that stores a `BinaryString` value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BinaryStringValue) */
interface BinaryStringValue extends ValueBase {
	readonly _nominal_BinaryStringValue: unique symbol;
	/** Fires if the BinaryStringValue's value is changed. */
	readonly Changed: RBXScriptSignal<(value: string) => void>;
}
/** An object which enables custom events through asynchronous one-way communication between scripts on the same side of the client-server boundary. Scripts firing a `BindableEvent` do not yield. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BindableEvent) */
interface BindableEvent<T extends Callback = Callback> extends Instance {
	readonly _nominal_BindableEvent: unique symbol;
	/** Fires the `BindableEvent` which in turn fires the `Event` event. */
	Fire(...values: Parameters<T>): void;
	/** Fires when any script calls the `Fire()` method on the same `BindableEvent` instance. */
	readonly Event: RBXScriptSignal<T>;
}
/** An object which allows for synchronous two-way communication between scripts on the same side of the client-server boundary. Scripts invoking a `BindableFunction` yield until the corresponding callback is found. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BindableFunction) */
interface BindableFunction<T extends Callback = Callback> extends Instance {
	readonly _nominal_BindableFunction: unique symbol;
	/** Invokes the `BindableFunction` which in turn calls the `OnInvoke` callback, returning any values returned by the callback. @yields */
	Invoke(...values: Parameters<T>): ReturnType<T>;
	/** Callback for when the `BindableFunction` is invoked with `Invoke()`. */
	OnInvoke: T | undefined;
}
/** The BlockMesh object applies a 'brick' mesh to the `BasePart` it is parented to. It behaves identically to a `SpecialMesh` with `SpecialMesh.MeshType` set to 'Brick'. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BlockMesh) */
interface BlockMesh extends BevelMesh {
	readonly _nominal_BlockMesh: unique symbol;
}
/** Simulates the camera viewing a very bright light. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BloomEffect) */
interface BloomEffect extends PostEffect {
	readonly _nominal_BloomEffect: unique symbol;
	/** Determines the additive blending intensity. */
	Intensity: number;
	/** Determines the radius of the bloom in pixels. */
	Size: number;
	/** Determines how bright a color must be before it blooms. */
	Threshold: number;
}
/** Applies a blur to the entire game world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BlurEffect) */
interface BlurEffect extends PostEffect {
	readonly _nominal_BlurEffect: unique symbol;
	/** Determines the blur radius. */
	Size: number;
}
/** Applies a torque to maintain a constant angular velocity. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyAngularVelocity) @deprecated This object is deprecated and should not be used for new work. Use `AngularVelocity` instead, and see the legacy conversion notes. */
interface BodyAngularVelocity extends BodyMover {
	readonly _nominal_BodyAngularVelocity: unique symbol;
	/** Determines the axis of rotation (direction) and the rotational velocity (magnitude) in radians/s. */
	AngularVelocity: Vector3;
	/** Determines the limit of torque that may be exerted on each world axis. */
	MaxTorque: Vector3;
	/** Determines how aggressive of a torque is applied in reaching the goal angular velocity. */
	P: number;
	/** @deprecated This deprecated property is a variant of `BodyAngularVelocity.AngularVelocity` which should be used instead. */
	angularvelocity: Vector3;
	/** Determines how much force can be applied to each axis. @deprecated This deprecated property is a variant of `BodyAngularVelocity.MaxTorque` which should be used instead. */
	maxTorque: Vector3;
}
/** For a Humanoid character, the BodyColors will specify the colors for the different body parts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyColors) */
interface BodyColors extends CharacterAppearance {
	readonly _nominal_BodyColors: unique symbol;
	/** Sets the color of the head, as a `BrickColor`. */
	HeadColor: BrickColor;
	/** Sets the color of the head, as a `Color3`. */
	HeadColor3: Color3;
	/** Sets the color of the left arm, as a `BrickColor`. */
	LeftArmColor: BrickColor;
	/** Sets the color of the left arm, as a `Color3`. */
	LeftArmColor3: Color3;
	/** Sets the color of the left leg, as a `BrickColor`. */
	LeftLegColor: BrickColor;
	/** Sets the color of the left leg, as a `Color3`. */
	LeftLegColor3: Color3;
	/** Sets the color of the right arm, as a `BrickColor`. */
	RightArmColor: BrickColor;
	/** Sets the color of the right arm, as a `Color3`. */
	RightArmColor3: Color3;
	/** Sets the color of the right leg, as a `BrickColor`. */
	RightLegColor: BrickColor;
	/** Sets the color of the right leg, as a `Color3`. */
	RightLegColor3: Color3;
	/** Sets the color of the torso, as a `BrickColor`. */
	TorsoColor: BrickColor;
	/** Sets the color of the torso, as a `Color3`. */
	TorsoColor3: Color3;
}
/** Applies a constant force to an object. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyForce) @deprecated This object is deprecated and should not be used for new work. Use `VectorForce` instead, and see the legacy conversion notes. */
interface BodyForce extends BodyMover {
	readonly _nominal_BodyForce: unique symbol;
	/** Determines the force exerted on each axis. */
	Force: Vector3;
	/** Determines the amount of force applied on each axis. @deprecated This deprecated property is a variant of `BodyForce.Force` which should be used instead. */
	force: Vector3;
}
/** Applies a torque to maintain a constant orientation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyGyro) @deprecated This object is deprecated and should not be used for new work. Use `AlignOrientation` instead, and see the legacy conversion notes. */
interface BodyGyro extends BodyMover {
	readonly _nominal_BodyGyro: unique symbol;
	/** Determines the target orientation (translational component ignored). */
	CFrame: CFrame;
	/** Determines the amount of dampening to use in reaching the goal `CFrame`. */
	D: number;
	/** Determines the limit on how much torque that may be applied to each axis. */
	MaxTorque: Vector3;
	/** Determines how aggressive of a torque is applied in reaching the goal orientation. */
	P: number;
	/** @deprecated This property is a deprecated variant of `BodyGyro.CFrame` which should be used instead. */
	cframe: CFrame;
	/** @deprecated This property is a deprecated variant of `BodyGyro.MaxTorque` which should be used instead. */
	maxTorque: Vector3;
}
/** Base class for objects that continually exert forces to assemblies. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyMover) @deprecated This class has been deprecated. See the mover constraints article for an overview of `BodyMover` replacements, as well as the legacy conversion notes. */
interface BodyMover extends Instance {
	readonly _nominal_BodyMover: unique symbol;
}
/** Describes the appearance of an avatar body part for the `HumanoidDescription`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyPartDescription) */
interface BodyPartDescription extends Instance {
	readonly _nominal_BodyPartDescription: unique symbol;
	/** The asset ID that should be applied when applying this `BodyPartDescription`. */
	AssetId: number;
	/** The type of body part. */
	BodyPart: Enum.BodyPart;
	/** The `Color3` for this body part. */
	Color: Color3;
	/** Specifies the head shape identifier to apply to a Dynamic Head when this `BodyPartDescription` is applied. */
	HeadShape: string;
	/** A reference to the `Instance` that should be applied when applying this `BodyPartDescription`. */
	Instance: Instance | undefined;
}
/** Applies a force to maintain a constant position. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyPosition) @deprecated This object is deprecated and should not be used for new work. Use `AlignPosition` instead, and see the legacy conversion notes. */
interface BodyPosition extends BodyMover {
	readonly _nominal_BodyPosition: unique symbol;
	/** Determines the amount of dampening to use in reaching the goal `Position`. */
	D: number;
	/** Determines the limit on how much force that may be applied to each axis. */
	MaxForce: Vector3;
	/** Determines how aggressive of a force is applied in reaching the goal position. */
	P: number;
	/** Determines the goal position towards which force will be applied. */
	Position: Vector3;
	/** @deprecated This property is a deprecated variant of `BodyPosition.MaxForce` which should be used instead. */
	maxForce: Vector3;
	/** @deprecated This is a deprecated variant of `BodyPosition.Position` which should be used instead. */
	position: Vector3;
	/** Returns the last force in the object. */
	GetLastForce(): Vector3;
	/** Returns the last force in the object. @deprecated This property has been superseded by `BodyPosition:GetLastForce()` which should be used in new work instead, */
	lastForce(): Vector3;
	/** Fired when the Parent of the BodyPosition reaches the desired `BodyPosition.Position` (within .1 studs). Once this event fires it will not fire again until `BodyPosition.Position` is updated. */
	readonly ReachedTarget: RBXScriptSignal<() => void>;
}
/** Applies a constant force to an object at a specific point. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyThrust) @deprecated This object is deprecated and should not be used for new work. Use `VectorForce` instead, and see the legacy conversion notes. */
interface BodyThrust extends BodyMover {
	readonly _nominal_BodyThrust: unique symbol;
	/** Determines the amount of force exerted on each axis relative to the assembly. */
	Force: Vector3;
	/** Determines the relative position where the `Force` is exerted. */
	Location: Vector3;
	/** @deprecated This property is a deprecated variant of `Force` which should be used instead. */
	force: Vector3;
	/** @deprecated This property is a deprecated variant of `BodyThrust.Location` which should be used instead. */
	location: Vector3;
}
/** Applies a force to maintain a constant velocity. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BodyVelocity) @deprecated This object is deprecated and should not be used for new work. Use `LinearVelocity` instead, and see the legacy conversion notes. */
interface BodyVelocity extends BodyMover {
	readonly _nominal_BodyVelocity: unique symbol;
	/** Determines the limit on how much force that may be applied to each axis. */
	MaxForce: Vector3;
	/** Determines how aggressive of a force is applied in reaching the goal velocity. */
	P: number;
	/** Determines the goal velocity. */
	Velocity: Vector3;
	/** @deprecated This property is a deprecated variant of `BodyVelocity.MaxForce` which should be used instead. */
	maxForce: Vector3;
	/** @deprecated This property is a deprecated variant of `BodyVelocity.Velocity` which should be used instead. */
	velocity: Vector3;
	/** Not implemented and will always return the `0` vector. */
	GetLastForce(): Vector3;
	/** Returns the last force in the object. */
	lastForce(): Vector3;
}
/** Bones are non-rendered objects that drive the movement of one or more parts for the purposes of animation, or creating clothing and characters. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Bone) */
interface Bone extends Attachment {
	readonly _nominal_Bone: unique symbol;
	/** Determines the current animated offset of the bone in its local space. */
	Transform: CFrame;
	/** Describes the combined `CFrame` offset of the bone and the current animation offset in the bone local space. */
	readonly TransformedCFrame: CFrame;
	/** Describes the combined `CFrame` offset of the bone and the current animation offset in world space. */
	readonly TransformedWorldCFrame: CFrame;
}
/** A container object for a single boolean value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BoolValue) */
interface BoolValue extends ValueBase {
	readonly _nominal_BoolValue: unique symbol;
	/** Used to hold a boolean value. */
	Value: boolean;
	/** Fires whenever the `BoolValue.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: boolean) => void>;
	/** @deprecated This event is a deprecated variant of `BoolValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: boolean) => void>;
}
/** A box-shaped handle that can be adorned to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BoxHandleAdornment) */
interface BoxHandleAdornment extends HandleAdornment {
	readonly _nominal_BoxHandleAdornment: unique symbol;
	/** Determines whether to render both faces of polygons in the adornment. */
	DoubleSided: boolean;
	/** Determines how the box adornment is shaded and whether it draws through geometry that would otherwise occlude it. */
	Shading: Enum.AdornShading;
	/** Size of the adornment. */
	Size: Vector3;
}
/** A container object for a single BrickColor value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BrickColorValue) */
interface BrickColorValue extends ValueBase {
	readonly _nominal_BrickColorValue: unique symbol;
	/** Used to hold a `BrickColor` value. */
	Value: BrickColor;
	/** Fired whenever the `BrickColorValue.Value` of the BrickColorValue is changed. */
	readonly Changed: RBXScriptSignal<(value: BrickColor) => void>;
	/** @deprecated This event is a deprecated variant of `BrickColorValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: BrickColor) => void>;
}
/** Bridges the Roblox client to its native web browser or WebView. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BrowserService) */
interface BrowserService extends Instance {
	readonly _nominal_BrowserService: unique symbol;
}
/** Allows for customization of text chat bubbles through `TextChatService`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BubbleChatConfiguration) */
interface BubbleChatConfiguration extends TextChatConfigurations {
	readonly _nominal_BubbleChatConfiguration: unique symbol;
	/** Body part or `Attachment` that bubbles will attach to. */
	AdorneeName: string;
	/** Background color of bubbles. */
	BackgroundColor3: Color3;
	/** Determines the background transparency of the default bubble chat as a number between 0 and 1. */
	BackgroundTransparency: number;
	/** Time before a bubble fades out, in seconds. */
	BubbleDuration: number;
	/** Vertical space between stacked bubbles, in pixels. */
	BubblesSpacing: number;
	/** Whether text chat bubbles are enabled. */
	Enabled: boolean;
	/** `Font` of the bubble text. */
	Font: Enum.Font;
	/** `Font` of the bubble text. */
	FontFace: Font;
	/** Offset of bubbles from their adornee, in studs. */
	LocalPlayerStudsOffset: Vector3;
	/** Maximum number of text chat bubbles shown per user. */
	MaxBubbles: number;
	/** Maximum distance from the camera that bubbles are shown. */
	MaxDistance: number;
	/** Distance from the camera when bubbles turn into a single bubble with an ellipsis to indicate chatter. */
	MinimizeDistance: number;
	/** Determines if the tail at the bottom of the text chat bubbles is visible. */
	TailVisible: boolean;
	/** Color of bubble text. */
	TextColor3: Color3;
	/** Size of bubble text. */
	TextSize: number;
	/** Extra space between bubbles and their adornee, in studs. */
	VerticalStudsOffset: number;
}
/** Overrides `BubbleChatConfiguration` properties for an individual bubble chat message. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BubbleChatMessageProperties) */
interface BubbleChatMessageProperties extends TextChatMessageProperties {
	readonly _nominal_BubbleChatMessageProperties: unique symbol;
	/** Background color of bubbles. */
	BackgroundColor3: Color3;
	/** Background transparency of bubbles. */
	BackgroundTransparency: number;
	/** Font of the bubble text. */
	FontFace: Font;
	/** Determines whether the tail at the bottom of the chat bubble is visible. */
	TailVisible: boolean;
	/** Color of bubble text. */
	TextColor3: Color3;
	/** Size of bubble text. */
	TextSize: number;
}
/** A `SensorBase` that outputs data about how its `BasePart` is interacting with `Terrain` water. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/BuoyancySensor) */
interface BuoyancySensor extends SensorBase {
	readonly _nominal_BuoyancySensor: unique symbol;
	/** True when the entirety of the `BasePart` is submerged in `Terrain` water with at least one voxel of water above it. */
	FullySubmerged: boolean;
	/** True when any position on the `BasePart` is touching `Terrain` water. */
	TouchingSurface: boolean;
}
/** A container object for a single CFrame value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CFrameValue) */
interface CFrameValue extends ValueBase {
	readonly _nominal_CFrameValue: unique symbol;
	/** Used to hold a `CFrame` value. */
	Value: CFrame;
	/** Fired whenever the `CFrameValue.Value` of the CFrameValue is changed. */
	readonly Changed: RBXScriptSignal<(value: CFrame) => void>;
	/** @deprecated This event is a deprecated variant of `CFrameValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: CFrame) => void>;
}
/** A variant of the `ContentProvider` that caches assets that have already been received. This service is not used directly, but it is used by the services that inherit from it. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CacheableContentProvider) */
interface CacheableContentProvider extends Instance {
	readonly _nominal_CacheableContentProvider: unique symbol;
}
/** A class which defines a view of the 3D world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Camera) */
interface Camera extends PVInstance {
	readonly _nominal_Camera: unique symbol;
	/** The `CFrame` of the `Camera`, defining its position and orientation in the 3D world. */
	CFrame: CFrame;
	/** The `Humanoid` or `BasePart` that is the `Camera` subject. */
	CameraSubject: Instance | undefined;
	/** Specifies the `CameraType` to be read by the camera scripts. */
	CameraType: Enum.CameraType;
	/** @deprecated This item has been superseded by `Camera.CFrame` which should be used in all new work. */
	CoordinateFrame: CFrame;
	/** Sets the angle of the camera's diagonal field of view. */
	DiagonalFieldOfView: number;
	/** Sets the angle of the camera's vertical field of view. */
	FieldOfView: number;
	/** Determines the FOV value of the `Camera` that's invariant under viewport size changes. */
	FieldOfViewMode: Enum.FieldOfViewMode;
	/** Sets the area in 3D space that is prioritized by Roblox's graphical systems. */
	Focus: CFrame;
	/** Toggles whether the camera will automatically track the head motion of a player using a VR device. */
	HeadLocked: boolean;
	/** Sets the scale of the user's perspective of the world when using VR. */
	HeadScale: number;
	/** Sets the angle of the camera's field of view along the longest viewport axis. */
	MaxAxisFieldOfView: number;
	/** Describes the negative Z offset, in studs, of the camera's near clipping plane. */
	readonly NearPlaneZ: number;
	/** Sets which screen axis `OrthographicSize` is applied to. */
	OrthographicMode: Enum.OrthographicMode;
	/** Sets the extent in studs of the dimension chosen by `OrthographicMode`. */
	OrthographicSize: number;
	/** Chooses between perspective and orthographic cameras. */
	ProjectionType: Enum.ProjectionType;
	/** Toggles whether to apply tilt and roll from the `CFrame` property while the player is using a VR device. */
	VRTiltAndRollEnabled: boolean;
	/** Stretches the axis of the view not pinned by the current `FieldOfViewMode` or `OrthographicMode`. */
	ViewStretch: number;
	/** The dimensions of the device safe area on a Roblox client. */
	readonly ViewportSize: Vector2;
	/** @deprecated This property is a deprecated variant of `Focus` which should be used instead. */
	focus: CFrame;
	/** Returns how much the `Camera` needs to be pushed towards its `Focus` in order to make sure there is no obstructions between the `Focus` and `CFrame`. @deprecated This method is deprecated. Do not use it for new work. */
	GetLargestCutoffDistance(ignoreList: readonly Instance[]): number;
	/** Returns the current 'pan' speed of the `Camera`. @deprecated This method has been deprecated and no longer works. It should not be used in new work. */
	GetPanSpeed(): number;
	/** Returns an array of `BaseParts` that are obscuring the lines of sight between the camera's `CFrame` and the cast points. */
	GetPartsObscuringTarget(castPoints: readonly Vector3[], ignoreList: readonly Instance[]): BasePart[];
	/** Returns the actual `CFrame`where the `Camera` is being rendered, accounting for any roll applied and the impact of VR devices. */
	GetRenderCFrame(): CFrame;
	/** Returns in radians the current roll, or rotation around the camera's Z-axis, applied to the `Camera` using `SetRoll()`. @deprecated This method has been deprecated. */
	GetRoll(): number;
	/** Returns the current tilt speed of the `Camera`. @deprecated This method has been deprecated and no longer works. */
	GetTiltSpeed(): number;
	/** Tweens the `Camera` in a linear fashion towards a new `CFrame` and `Focus` over a given duration. @deprecated This method has been deprecated. Instead use `TweenService` to smoothly animate the `Camera`, see the code snippets below for an example. */
	Interpolate(endPos: CFrame, endFocus: CFrame, duration: number): void;
	/** Pans the `Camera` around the `Focus` in 45 degree increments around the Y axis. @deprecated This method was used for legacy camera controls and has since been deprecated. Do not use in new work. */
	PanUnits(units: number): void;
	/** Creates a unit `Ray` from a position on the screen (in pixels), at a set depth from the `Camera` orientated in the camera's direction. Accounts for the GUI inset. */
	ScreenPointToRay(x: number, y: number, depth?: number): Ray;
	/** Sets the `CameraPanMode` to be used by the `Camera` on mobile devices. @deprecated This method has been deprecated and should not be used in new work. */
	SetCameraPanMode(mode?: EnumInput<Enum.CameraPanMode>): void;
	/** Sets the current rotation applied around the camera's Z-axis. @deprecated This method has been deprecated. Instead use the `CFrame` property to 'roll' the `Camera`. */
	SetRoll(rollAngle: number): void;
	/** Tilts the `Camera` around its `Focus` in 10 degree increments around the camera's X axis. @deprecated This method was used for legacy camera controls and has been deprecated. Do not use in new work. */
	TiltUnits(units: number): boolean;
	/** Creates a unit `Ray` from a position on the viewport (in pixels), at a given depth from the `Camera`, orientated in the camera's direction. Does not account for the `CoreUISafeInsets` inset. */
	ViewportPointToRay(x: number, y: number, depth?: number): Ray;
	/** Returns the screen location and depth of a `Vector3` `worldPoint` and whether this point is within the bounds of the screen. Accounts for the GUI inset. */
	WorldToScreenPoint(worldPoint: Vector3): LuaTuple<[point: Vector3, onScreen: boolean]>;
	/** Returns the screen location and depth of a `Vector3` `worldPoint` and whether this point is within the bounds of the screen. Does not account for the GUI inset. */
	WorldToViewportPoint(worldPoint: Vector3): LuaTuple<[point: Vector3, onScreen: boolean]>;
	/** Adjusts the `CFrame` so that the specified bounding box is fully visible within the camera's viewport. */
	ZoomToExtents(boundingBoxCFrame: CFrame, boundingBoxSize: Vector3): void;
	/** Fired when the `Camera` has finished interpolating using`Interpolate()`. @deprecated This event has been deprecated. Instead use `TweenService` to smoothly animate the `Camera`. */
	readonly InterpolationFinished: RBXScriptSignal<() => void>;
}
/** Blends descendants as a flattened group with an optional color/transparency modification. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CanvasGroup) */
interface CanvasGroup extends GuiObject {
	readonly _nominal_CanvasGroup: unique symbol;
	/** Color tint that applies to the rendered group. */
	GroupColor3: Color3;
	/** Transparency that applies to the rendered group. */
	GroupTransparency: number;
}
/** A class which defines a piece of content, such as a screenshot or video, taken in-experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Capture) */
interface Capture extends RBXObject {
	readonly _nominal_Capture: unique symbol;
	/** The date and time at which the capture was taken. */
	readonly CaptureTime: DateTime;
	/** Indicates whether the capture is a screenshot or a video. */
	readonly CaptureType: Enum.CaptureType;
	/** A temporary local identifier for the capture's stored file. */
	readonly LocalId: string;
	/** The ID of the place in which the capture was taken. */
	readonly SourcePlaceId: number;
	/** The ID of the experience in which the capture was taken. */
	readonly SourceUniverseId: number;
}
/** A service which provides control over screenshot and video capture features. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CaptureService) */
interface CaptureService extends Instance {
	readonly _nominal_CaptureService: unique symbol;
	/** Takes a screenshot and provides a temporary `contentId` to identify it. */
	CaptureScreenshot(onCaptureReady: (contentId: string) => void): void;
	/** Polls the status of an in-progress capture upload started by `StartUploadCaptureAsync()`. @yields */
	CheckUploadCaptureStatusAsync(token: string): LuaTuple<[result: Enum.UploadCaptureResult, assetId: number]>;
	/** Prompts the user for permission to access their local capture gallery. @yields */
	PromptCaptureGalleryPermissionAsync(captureGalleryPermission: EnumInput<Enum.CaptureGalleryPermission>): boolean;
	/** Prompts the user to save specified captures to their gallery. */
	PromptSaveCapturesToGallery(captures: readonly (string | Capture)[], resultCallback: (results: Map<string | Capture, boolean>) => void): void;
	/** Prompts the user to share a specified capture. */
	PromptShareCapture(captureContent: Content, launchData: string, onAcceptedCallback?: () => void, onDeniedCallback?: () => void): void;
	/** Returns a paginated list of captures from the user's gallery. @yields */
	ReadCapturesFromGalleryAsync(captureTypeFilters?: readonly Enum.CaptureType[], readFromAllEligibleExperiences?: boolean): LuaTuple<[result: Enum.ReadCapturesFromGalleryResult, capturesPages: CapturesPages | undefined]>;
	/** Begins uploading a capture to the asset system and returns a token used to poll the upload's status. @yields */
	StartUploadCaptureAsync(capture: Capture): LuaTuple<[result: Enum.UploadCaptureResult, token: string]>;
	/** Initiates a video capture recording. @yields */
	StartVideoCaptureAsync(onCaptureReady: (result: Enum.VideoCaptureResult, videoCapture: VideoCapture | undefined) => void, captureParams?: object): Enum.VideoCaptureStartedResult;
	/** Ends a video capture initiated by `StartVideoCaptureAsync()`. */
	StopVideoCapture(): void;
	/** Initiates a screenshot capture. */
	TakeScreenshotCaptureAsync(onCaptureReady: (result: Enum.ScreenshotCaptureResult, screenshotCapture: ScreenshotCapture | undefined) => void, captureParams?: CaptureParams): void;
	/** Uploads a capture to the asset system and returns the result and asset ID. @yields */
	UploadCaptureAsync(capture: Capture): LuaTuple<[result: Enum.UploadCaptureResult, assetId: number]>;
	/** Fires immediately before a capture begins. */
	readonly CaptureBegan: RBXScriptSignal<(captureType: Enum.CaptureType) => void>;
	/** Fires after a capture finishes. */
	readonly CaptureEnded: RBXScriptSignal<(captureType: Enum.CaptureType) => void>;
	/** Fires when a screenshot capture is saved to the user's gallery. @deprecated This event has been superseded by the `UserCaptureSaved` event. */
	readonly CaptureSaved: RBXScriptSignal<(captureInfo: CaptureSavedInfo) => void>;
	/** Fires when the user saves a capture. */
	readonly UserCaptureSaved: RBXScriptSignal<(captureContentId: string) => void>;
}
/** A special version of the `Pages` class returned by `CaptureService.ReadCapturesFromGalleryAsync`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CapturesPages) */
interface CapturesPages extends Pages<Capture> {
	readonly _nominal_CapturesPages: unique symbol;
}
/** Controls the built-in captures view, the `CoreGui` element that lets players browse and manage screenshots and video captures they take within an experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CapturesViewConfiguration) */
interface CapturesViewConfiguration extends BaseCoreGuiConfiguration {
	readonly _nominal_CapturesViewConfiguration: unique symbol;
	/** Determines whether the built-in captures view is currently open. */
	Open: boolean;
}
/** A special version of `Pages` that stores the results of an Avatar Editor catalog search. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CatalogPages) */
interface CatalogPages extends Pages<ItemDetails> {
	readonly _nominal_CatalogPages: unique symbol;
}
/** Must be used by plugins to communicate to Studio how to undo and redo the changes which they make to the experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ChangeHistoryService) */
interface ChangeHistoryService extends Instance {
	readonly _nominal_ChangeHistoryService: unique symbol;
}
/** Configures properties of the optional channel tabs in the default chat window. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ChannelTabsConfiguration) */
interface ChannelTabsConfiguration extends TextChatConfigurations {
	readonly _nominal_ChannelTabsConfiguration: unique symbol;
	/** Actual screen position of the channel tab bar, in pixels. */
	readonly AbsolutePosition: Vector2;
	/** Actual screen size of the channel tab bar, in pixels. */
	readonly AbsoluteSize: Vector2;
	/** Background color of the channel tabs. */
	BackgroundColor3: Color3;
	/** Background transparency of the channel tabs. */
	BackgroundTransparency: number;
	/** Whether to show the channel tabs. */
	Enabled: boolean;
	/** Font used to render text in the channel tabs. */
	FontFace: Font;
	/** Background color of a channel tab when hovering over it. */
	HoverBackgroundColor3: Color3;
	/** Color of text in a selected tab. */
	SelectedTabTextColor3: Color3;
	/** Color of text in an unselected tab. */
	TextColor3: Color3;
	/** Size of the text in channel tabs. */
	TextSize: number;
	/** Color of the text stroke for text in channel tabs. */
	TextStrokeColor3: Color3;
	/** Transparency of the text stroke for text in channel tabs. */
	TextStrokeTransparency: number;
}
/** The base class for objects that change the character's appearance, such as the `BodyColors`, `CharacterMesh`, `ShirtGraphic`, `Pants` and `Shirt` objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CharacterAppearance) */
interface CharacterAppearance extends Instance {
	readonly _nominal_CharacterAppearance: unique symbol;
}
/** Modifies the appearance of an R6 body part. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CharacterMesh) */
interface CharacterMesh extends CharacterAppearance {
	readonly _nominal_CharacterMesh: unique symbol;
	/** The base texture applied to the mesh, as a `Content` value. */
	BaseTextureContent: Content;
	/** The texture of a CharacterMesh. It can be overridden by Shirts, Pants, T-Shirts, and the `CharacterMesh.OverlayTextureId` property. */
	BaseTextureId: number;
	/** The part of the Character's body that is affected. */
	BodyPart: Enum.BodyPart;
	/** The mesh applied to the body part given by `CharacterMesh.BodyPart`, as a `Content` value. */
	MeshContent: Content;
	/** Used to load a mesh file, and apply it to the given BodyPart. */
	MeshId: number;
	/** The overlay texture that covers Shirts, Pants, T-Shirts, and the base texture, as a `Content` value. */
	OverlayTextureContent: Content;
	/** The assetId of the overlay texture. The overlay covers Shirts, Pants, T-Shirts, and the `CharacterMesh.BaseTextureId`. */
	OverlayTextureId: number;
}
/** Houses the Luau code responsible for running the legacy chat system. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Chat) @deprecated This class is deprecated. Use `TextChatService` instead. */
interface Chat extends Instance {
	readonly _nominal_Chat: unique symbol;
	/** Determines whether player's chat messages will appear above their in-game avatar. */
	BubbleChatEnabled: boolean;
	/** Toggles whether the default chat framework should be automatically loaded when the game runs. */
	LoadDefaultChat: boolean;
	/** Will return false if the player with the specified `Player.UserId` is not allowed to chat because of their account settings. @yields */
	CanUserChatAsync(userId: number): boolean;
	/** Will return false if the two users cannot communicate because their account settings do not allow it. @yields */
	CanUsersChatAsync(userIdFrom: number, userIdTo: number): boolean;
	/** Fires the `Chat.Chatted` event with the parameters specified in this method. */
	Chat(partOrCharacter: Instance, message: string, color?: EnumInput<Enum.ChatColor>): void;
	/** Filters a string sent from a player to another player using filtering that is appropriate to the players' account settings. @yields */
	FilterStringAsync(stringToFilter: string, playerFrom: Player, playerTo: Player): string;
	/** Filters a string sent from a player meant for broadcast to no particular target. More restrictive than `Chat:FilterStringAsync()`. @yields */
	FilterStringForBroadcast(stringToFilter: string, playerFrom: Player): string;
	/** Filters a string appropriate to the given player's age settings, so they see what is appropriate to them. @yields @deprecated This item has been superseded by `Chat:FilterStringAsync()` and `Chat:FilterStringForBroadcast()` which should be used in all new work */
	FilterStringForPlayerAsync(stringToFilter: string, playerToFilterFor: Player): string;
	/** Invoke a chat callback function registered by `RegisterChatCallback`. Used by the Luau Chat System. */
	InvokeChatCallback(callbackType: EnumInput<Enum.ChatCallbackType>, ...callbackArguments: unknown[]): LuaTuple<unknown[]>;
	/** Register a function to be called upon the invocation of some chat system event (`InvokeChatCallback`). */
	RegisterChatCallback(callbackType: Enum.ChatCallbackType.OnCreatingChatWindow, callbackFunction: () => object): void;
	RegisterChatCallback(callbackType: Enum.ChatCallbackType.OnClientFormattingMessage, callbackFunction: (message: ChatCallbackMessage) => object | void): void;
	RegisterChatCallback(callbackType: Enum.ChatCallbackType.OnServerReceivingMessage, callbackFunction: (message: ChatCallbackMessage) => ChatCallbackMessage): void;
	RegisterChatCallback(callbackType: Enum.ChatCallbackType.OnClientSendingMessage, callbackFunction: (...args: unknown[]) => void): void;
	/** Customizes various settings of the in-game bubble chat. */
	SetBubbleChatSettings(settings: BubbleChatSettings): void;
	/** Fires when `Chat:Chat()` is called. */
	readonly Chatted: RBXScriptSignal<(part: Instance, message: string, color: Enum.ChatColor) => void>;
}
/** Configures properties of the default chat input bar. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ChatInputBarConfiguration) */
interface ChatInputBarConfiguration extends TextChatConfigurations {
	readonly _nominal_ChatInputBarConfiguration: unique symbol;
	/** Actual screen position of the default chat input bar in pixels. */
	readonly AbsolutePosition: Vector2;
	/** Actual screen size of the default chat input bar in pixels. */
	readonly AbsoluteSize: Vector2;
	/** Whether to enable autocomplete for the chat input bar. */
	AutocompleteEnabled: boolean;
	/** Background color of the default chat input bar. */
	BackgroundColor3: Color3;
	/** Background transparency of the default chat input bar. */
	BackgroundTransparency: number;
	/** Whether to show the default chat input bar. */
	Enabled: boolean;
	/** Font used to render text in the default chat input bar. */
	FontFace: Font;
	/** Whether the default chat input bar is focused or not. */
	readonly IsFocused: boolean;
	/** Additional key users can press to trigger focusing on the default chat input bar. */
	KeyboardKeyCode: Enum.KeyCode;
	/** Color of the text of the placeholder text in the default chat input bar. */
	PlaceholderColor3: Color3;
	/** A reference to the target `TextChannel`. */
	TargetTextChannel: TextChannel | undefined;
	/** Reference to a designated `TextBox` instance that sends messages on behalf of the user. */
	TextBox: TextBox | undefined;
	/** Color of the text in default chat input bar. */
	TextColor3: Color3;
	/** Size of the text in default chat input bar. */
	TextSize: number;
	/** Color of the text stroke for text in default chat input bar. */
	TextStrokeColor3: Color3;
	/** Transparency of the text stroke for text in default chat input bar. */
	TextStrokeTransparency: number;
}
/** Configures properties of the default chat window. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ChatWindowConfiguration) */
interface ChatWindowConfiguration extends TextChatConfigurations {
	readonly _nominal_ChatWindowConfiguration: unique symbol;
	/** Actual screen position of the default chat window, in pixels. */
	readonly AbsolutePosition: Vector2;
	/** Actual screen size of the default chat window, in pixels. */
	readonly AbsoluteSize: Vector2;
	/** Background color of the default chat window. */
	BackgroundColor3: Color3;
	/** Background transparency of the default chat window. */
	BackgroundTransparency: number;
	/** Whether to show the default chat window. */
	Enabled: boolean;
	/** Font used to render text in the default chat window. */
	FontFace: Font;
	/** Factor by which the height of the default chat window should be scaled. */
	HeightScale: number;
	/** Horizontal alignment of the chat window. */
	HorizontalAlignment: Enum.HorizontalAlignment;
	/** Determines which text channels the default chat window displays. */
	TextChannelDisplayMode: Enum.TextChannelDisplayMode;
	/** Color of the text in default chat window. */
	TextColor3: Color3;
	/** Size of the text in default chat window. */
	TextSize: number;
	/** Color of the text stroke for text in default chat window. */
	TextStrokeColor3: Color3;
	/** Transparency of the text stroke for text in default chat window. */
	TextStrokeTransparency: number;
	/** Vertical alignment of the chat window. */
	VerticalAlignment: Enum.VerticalAlignment;
	/** Factor by which the width of the default chat window should be scaled. */
	WidthScale: number;
	/** Creates a new `ChatWindowMessageProperties` instance that can be used to customize the appearance of messages in the chat window. */
	DeriveNewMessageProperties(): ChatWindowMessageProperties;
}
/** Customizes the appearance of an individual text chat message displayed in the chat window. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ChatWindowMessageProperties) */
interface ChatWindowMessageProperties extends TextChatMessageProperties {
	readonly _nominal_ChatWindowMessageProperties: unique symbol;
	/** Font used to render text in the chat window. */
	FontFace: Font;
	/** Determines the properties of the `PrefixText` preceding the chat message. */
	PrefixTextProperties: ChatWindowMessageProperties | undefined;
	/** Color of the text in the chat window. */
	TextColor3: Color3;
	/** Size of the text in the chat window. */
	TextSize: number;
	/** Stroke color applied to text in the chat window. */
	TextStrokeColor3: Color3;
	/** Transparency of the stroke applied to text in the chat window. */
	TextStrokeTransparency: number;
}
/** Makes audio more voluminous by simulating multiple voices playing the same part. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ChorusSoundEffect) */
interface ChorusSoundEffect extends SoundEffect {
	readonly _nominal_ChorusSoundEffect: unique symbol;
	/** Controls how intense the effect is. */
	Depth: number;
	/** Percentage of the original sound that will be applied to the filter. */
	Mix: number;
	/** How frequently the pitch variation changes. */
	Rate: number;
}
/** An object that provides user input on in-experience `BaseParts` and `Models`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ClickDetector) */
interface ClickDetector extends Instance {
	readonly _nominal_ClickDetector: unique symbol;
	/** Sets the cursor icon to display when the mouse is hovered over the parent of this `ClickDetector` or `DragDetector`. */
	CursorIcon: string;
	/** Sets the cursor icon to display when the mouse is hovered over the parent of this `ClickDetector` or `DragDetector`. Only supports asset URIs. */
	CursorIconContent: Content;
	/** Maximum distance between a character and the `ClickDetector` or `DragDetector` for the player to be able to interact with it. */
	MaxActivationDistance: number;
	/** Fires when a player interacts with the parent of a `ClickDetector` or `DragDetector`. */
	readonly MouseClick: RBXScriptSignal<(playerWhoClicked: Player) => void>;
	/** Fires when the parent of a `ClickDetector` or `DragDetector` is hovered over by a player. */
	readonly MouseHoverEnter: RBXScriptSignal<(playerWhoHovered: Player) => void>;
	/** Fires when a player's cursor hovers off the parent of a `ClickDetector` or `DragDetector`. */
	readonly MouseHoverLeave: RBXScriptSignal<(playerWhoHovered: Player) => void>;
	/** Fires when a player right clicks their mouse cursor on a `ClickDetector` or `DragDetector`. */
	readonly RightMouseClick: RBXScriptSignal<(playerWhoClicked: Player) => void>;
	/** @deprecated This deprecated event is a variant of `ClickDetector.MouseClick`, which should be used instead. */
	readonly mouseClick: RBXScriptSignal<(playerWhoClicked: Player) => void>;
}
/** The client-side `NetworkReplicator` that manages replication of data model changes between the server and itself. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ClientReplicator) */
interface ClientReplicator extends NetworkReplicator {
	readonly _nominal_ClientReplicator: unique symbol;
}
/** A physics character controller that moves its `ControllerManager.RootPart` along a climbable surface, such as a ladder. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ClimbController) */
interface ClimbController extends ControllerBase {
	readonly _nominal_ClimbController: unique symbol;
	/** Currently unused; reserved for future climb acceleration ramp timing. */
	AccelerationTime: number;
	/** The maximum torque used to keep the `ControllerManager.RootPart` aligned upright and aligned to the climbed surface. */
	BalanceMaxTorque: number;
	/** The maximum angular speed used to align the `ControllerManager.RootPart` upright and with the climbed surface. */
	BalanceSpeed: number;
	/** The maximum force used by the climbing "motor" to move the `ControllerManager.RootPart` or keep it stationary. */
	MoveMaxForce: number;
}
/** Clothing is the base class for the `Shirt` and `Pants` clothing objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Clothing) */
interface Clothing extends CharacterAppearance {
	readonly _nominal_Clothing: unique symbol;
	/** Determines the colorization to be applied to the `Clothing` texture. */
	Color3: Color3;
}
/** Renders realistic clouds that drift slowly across the sky. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Clouds) */
interface Clouds extends Instance {
	readonly _nominal_Clouds: unique symbol;
	/** Controls the material color of cloud particles. */
	Color: Color3;
	/** Defines the cloud cover within the overall skyscape layer. */
	Cover: number;
	/** Controls the particulate density of clouds. */
	Density: number;
	/** Toggles rendering of the `Clouds` object. */
	Enabled: boolean;
}
/** An internal service meant to cache cluster packets. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ClusterPacketCache) */
interface ClusterPacketCache extends Instance {
	readonly _nominal_ClusterPacketCache: unique symbol;
}
/** A service which manages instance collections using assigned tags. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CollectionService) */
interface CollectionService extends Instance {
	readonly _nominal_CollectionService: unique symbol;
	/** Applies a tag to an `Instance`. */
	AddTag(instance: Instance, tag: string): void;
	AddTag(tag: string): void;
	/** Creates a `Collection` that tracks every instance matching a query. */
	CreateCollection(query: string, root?: Instance): Collection;
	/** Returns an array of all tags in the experience. */
	GetAllTags(): string[];
	/** Returns all instances of a given class which are in the `DataModel`. @deprecated This item has been superseded by a `CollectionService` tagging method. The equivalent function using the new method is `CollectionService:GetTagged()` which should be used in new work. */
	GetCollection<T extends keyof Instances>(className: T): Instances[T][];
	/** Gets an array of every `Collection` the given instance is currently a member of. */
	GetCollections(instance: Instance): Collection[];
	/** Returns a signal that fires when a given tag is added to an instance. */
	GetInstanceAddedSignal(tag: string): RBXScriptSignal<(instance: Instance) => void>;
	/** Returns a signal that fires when a given tag is removed from an instance. */
	GetInstanceRemovedSignal(tag: string): RBXScriptSignal<(instance: Instance) => void>;
	/** Returns an array of instances in the game with a given tag. */
	GetTagged(tag: string): Instance[];
	/** Gets an array of all tags applied to a given instance. */
	GetTags(instance: Instance): string[];
	GetTags(): string[];
	/** Check whether an instance has a given tag. */
	HasTag(instance: Instance, tag: string): boolean;
	HasTag(tag: string): boolean;
	/** Removes a tag from an instance. */
	RemoveTag(instance: Instance, tag: string): void;
	RemoveTag(tag: string): void;
	/** Fires when a `Configuration`, `CustomEvent`, `CustomEventReceiver`, `Dialog`, or `VehicleSeat` is added to the `DataModel`. @deprecated This item has been superseded by a `CollectionService` tagging method. There is currently no means of checking when a tag is added. */
	readonly ItemAdded: RBXScriptSignal<(instance: Instance) => void>;
	/** Fires when a `Configuration`, `CustomEvent`, `CustomEventReceiver`, `Dialog`, or `VehicleSeat` is removed from the `DataModel`. @deprecated This item has been superseded by a `CollectionService` tagging method. There is currently no means of checking when a tag is removed. */
	readonly ItemRemoved: RBXScriptSignal<(instance: Instance) => void>;
	/** Fires when a tag is added to an instance and the added tag is the only occurrence of that tag in the place. */
	readonly TagAdded: RBXScriptSignal<(tag: string) => void>;
	/** Fires when a tag is removed from an instance and the removed tag is no longer used anywhere in the place. */
	readonly TagRemoved: RBXScriptSignal<(tag: string) => void>;
}
/** A container object for a single Color3 value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Color3Value) */
interface Color3Value extends ValueBase {
	readonly _nominal_Color3Value: unique symbol;
	/** The stored `Color3`. */
	Value: Color3;
	/** Fired whenever the `Color3Value.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: Color3) => void>;
	/** @deprecated This deprecated event is a variant of `Color3Value.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: Color3) => void>;
}
/** Adjusts color-related properties of the rendered world like saturation, tint, brightness, and contrast. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ColorCorrectionEffect) */
interface ColorCorrectionEffect extends PostEffect {
	readonly _nominal_ColorCorrectionEffect: unique symbol;
	/** Determines by how much the brightness of pixel colors will be shifted. */
	Brightness: number;
	/** Determines the change in separation between the dark and light colors. */
	Contrast: number;
	/** Determines the change in intensity of colors. */
	Saturation: number;
	/** Determines by how much the RGB channels of pixels are scaled. */
	TintColor: Color3;
}
/** Modifies how color values calculated by the renderer should be converted to the screen's color range. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ColorGradingEffect) */
interface ColorGradingEffect extends PostEffect {
	readonly _nominal_ColorGradingEffect: unique symbol;
	/** Specifies which tone mapper preset to use. */
	TonemapperPreset: Enum.TonemapperPreset;
}
/** Supports real-world purchases that you can bundle with digital benefits. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CommerceService) */
interface CommerceService extends Instance {
	readonly _nominal_CommerceService: unique symbol;
	/** Retrieves information about the commerce products you are selling in experience. @yields */
	GetCommerceProductInfoAsync(commerceProductId: string): CommerceProductInfo;
	/** Prompts a user to purchase a commerce product using the provided `commerceProductId`. Opens a webview that guides the user through the purchasing flow. */
	PromptCommerceProductPurchase(user: Player, commerceProductId: string): void;
	/** Legacy endpoint that opens an in-experience browser to a real-world commerce URL for the specified player; superseded by `CommerceService:PromptCommerceProductPurchase()`. */
	PromptRealWorldCommerceBrowser(player: Player, url: string): void;
	/** Legacy endpoint that returns whether the current user is eligible for real-world commerce; superseded by `PolicyService`. @yields */
	UserEligibleForRealWorldCommerceAsync(): boolean;
	/** Fires when commerce purchase webview has closed - not an indicator that a purchase was successful. */
	readonly PromptCommerceProductPurchaseFinished: RBXScriptSignal<(user: Player, productId: string) => void>;
}
/** An animation curve that groups child `FloatCurves` which each animate a different component of a non-unary value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CompositeValueCurve) */
interface CompositeValueCurve extends Instance {
	readonly _nominal_CompositeValueCurve: unique symbol;
	/** The type of value animated by this `CompositeValueCurve`. */
	CurveType: Enum.CompositeValueCurveType;
	/** Returns the child curves with the given names for the `CurveType` of this `CompositeValueCurve`. */
	GetComponentCurves(): FloatCurve[];
	/** Returns the sampled animated value at the passed `time` argument. */
	GetValueAtTime(time: number): Color3 | NumberRange | Rect | UDim | UDim2 | Vector2 | Vector3;
}
/** Adjusts the dynamic range of audio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CompressorSoundEffect) */
interface CompressorSoundEffect extends SoundEffect {
	readonly _nominal_CompressorSoundEffect: unique symbol;
	/** The time the effect takes to become active after its `Threshold` has been reached. */
	Attack: number;
	/** The overall amplification applied to the effect's `Sound` or `SoundGroup` after attenuation of sounds above the threshold. */
	GainMakeup: number;
	/** The ratio between the `SideChain` sound effect, and this sound effect. */
	Ratio: number;
	/** The time the effect takes to become inactive after its sound is below the `Threshold`. */
	Release: number;
	/** Applies a ducking effect to the compressor sound effect. The behavior of the sidechain depends on the `Sound` or `SoundGroup` linked to it. */
	SideChain: Instance | undefined;
	/** Volume level at which point the compressor applies its effect. */
	Threshold: number;
}
/** A cone-shaped handle that can be adorned to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ConeHandleAdornment) */
interface ConeHandleAdornment extends HandleAdornment {
	readonly _nominal_ConeHandleAdornment: unique symbol;
	/** Determines whether to render both faces of polygons in the adornment. */
	DoubleSided: boolean;
	/** Height of the cone adornment. */
	Height: number;
	/** Determines whether the cone is drawn as a hollow shell rather than a solid, capped cone. */
	Hollow: boolean;
	/** Radius of the cone adornment. */
	Radius: number;
	/** Determines how the cone adornment is shaded and whether it draws through geometry that would otherwise occlude it. */
	Shading: Enum.AdornShading;
}
/** A game service that gives access to in-experience configuration with updates in real time. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ConfigService) */
interface ConfigService extends Instance {
	readonly _nominal_ConfigService: unique symbol;
	/** Clears current testing value for the given key. */
	ClearTestingValue(key: string): void;
	/** Retrieves a snapshot of the latest configuration. @yields */
	GetConfigAsync(): ConfigSnapshot;
	/** Retrieves a snapshot of the latest configuration for a specific player. @yields */
	GetConfigForPlayerAsync(player: Player): ConfigSnapshot;
	/** Sets a testing override for the given key. */
	SetTestingValue(key: string, value: unknown): void;
}
/** A snapshot of configuration values at a given version. Can be player-specific. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ConfigSnapshot) */
interface ConfigSnapshot extends RBXObject {
	readonly _nominal_ConfigSnapshot: unique symbol;
	/** Populated if snapshot was in an error state. */
	readonly Error: Enum.ConfigSnapshotErrorState;
	/** If true, indicates the snapshot is outdated and can be refreshed to newer values. */
	readonly Outdated: boolean;
	/** Returns the value for the given key. */
	GetValue(key: string): unknown;
	/** Returns a signal that fires when the value for the given key changes due to a refresh. */
	GetValueChangedSignal(key: string): RBXScriptSignal<() => void>;
	/** Refreshes the snapshot to the latest configuration values. */
	Refresh(): void;
	/** Fires when a newer version of the configuration is available. */
	readonly UpdateAvailable: RBXScriptSignal<() => void>;
}
/** A container object designed to hold value objects. Makes values used in `Tools` or any model using `Scripts` more accessible. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Configuration) */
interface Configuration extends Instance {
	readonly _nominal_Configuration: unique symbol;
}
/** Configures a server's `DataModel` for a place session during game-server startup. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ConfigureServerService) */
interface ConfigureServerService extends Instance {
	readonly _nominal_ConfigureServerService: unique symbol;
}
/** The base class for constraint-based objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Constraint) */
interface Constraint extends Instance {
	readonly _nominal_Constraint: unique symbol;
	/** Indicates if the constraint is currently active in the world. */
	readonly Active: boolean;
	/** The `Attachment` that is connected to `Constraint.Attachment1`. */
	Attachment0: Attachment | undefined;
	/** The `Attachment` that is connected to `Constraint.Attachment0`. */
	Attachment1: Attachment | undefined;
	/** The color of the constraint. */
	Color: BrickColor;
	/** Toggles whether or not the constraint is enabled. */
	Enabled: boolean;
	/** Toggles the constraint's visibility. */
	Visible: boolean;
	/** @deprecated This method should not be used in new work. */
	GetDebugAppliedForce(bodyId: number): Vector3;
	/** @deprecated This method should not be used in new work. */
	GetDebugAppliedTorque(bodyId: number): Vector3;
}
/** Service that is used to load content, or assets, into a game. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ContentProvider) */
interface ContentProvider extends Instance {
	readonly _nominal_ContentProvider: unique symbol;
	/** Used by the `ContentProvider` to download assets from the Roblox website. */
	readonly BaseUrl: string;
	/** Gives the number of items in the `ContentProvider` request queue that need to be downloaded. */
	readonly RequestQueueSize: number;
	/** Gets the current `AssetFetchStatus` of the `contentId` provided. */
	GetAssetFetchStatus(contentId: string): Enum.AssetFetchStatus;
	/** A signal that fires when the `AssetFetchStatus` of the provided content changes. */
	GetAssetFetchStatusChangedSignal(contentId: string): RBXScriptSignal<(status: Enum.AssetFetchStatus) => void>;
	/** Returns an array of the asset IDs that currently have a registered encryption key. */
	ListEncryptedAssets(): string[];
	/** Queues an asset to be downloaded by the `ContentProvider`. @deprecated This item has been superseded by `ContentProvider:PreloadAsync()` which should be used in all new work. */
	Preload(contentId: string): void;
	/** Yields until all of the assets associated with the given `Instances` have loaded. @yields */
	PreloadAsync(contentIdList: readonly (Instance | string)[], callbackFunction?: (contentId: string, status: Enum.AssetFetchStatus) => void): void;
	/** Registers a fallback encryption key used to decrypt any encrypted asset that doesn't have its own key registered. */
	RegisterDefaultEncryptionKey(encryptionKey: string): void;
	/** Decrypts the provided session key and registers the result as the default encryption key. */
	RegisterDefaultSessionKey(sessionKey: string): void;
	/** Registers an encryption key used to decrypt a specific encrypted asset. */
	RegisterEncryptedAsset(assetId: string, encryptionKey: string): void;
	/** Decrypts the provided session key and registers it as the encryption key for a specific asset. */
	RegisterSessionEncryptedAsset(contentId: string, sessionKey: string): void;
	/** Clears the default encryption key previously set on the `ContentProvider`. */
	UnregisterDefaultEncryptionKey(): void;
	/** Removes the encryption key registered for a specific asset. */
	UnregisterEncryptedAsset(assetId: string): void;
	/** Fires when the `ContentProvider` fails to fetch an asset, passing the asset's ID. */
	readonly AssetFetchFailed: RBXScriptSignal<(assetId: string) => void>;
}
/** A service used to bind user input to contextual actions. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ContextActionService) */
interface ContextActionService extends Instance {
	readonly _nominal_ContextActionService: unique symbol;
	/** Bind user input to an action given an action handling function. */
	BindAction(actionName: string, functionToBind: (actionName: string, inputState: Enum.UserInputState, inputObject: InputObject) => Enum.ContextActionResult | void, createTouchButton: boolean, ...inputTypes: (Enum.KeyCode | Enum.UserInputType | Enum.PlayerActions)[]): void;
	/** Behaves like `BindAction` but also allows a priority to be assigned to the bound action for overlapping input types (higher before lower). */
	BindActionAtPriority(actionName: string, functionToBind: (actionName: string, inputState: Enum.UserInputState, inputObject: InputObject) => Enum.ContextActionResult | void, createTouchButton: boolean, priorityLevel: number, ...inputTypes: (Enum.KeyCode | Enum.UserInputType | Enum.PlayerActions)[]): void;
	/** Binds _functionToBind_ to input events such as key presses, mouse movement, or controller input. @deprecated This item has been superseded by `ContextActionService:BindAction()` which should be used in all new work. */
	BindActionToInputTypes(actionName: string, functionToBind: (actionName: string, inputState: Enum.UserInputState, inputObject: InputObject) => Enum.ContextActionResult | void, createTouchButton: boolean, ...inputTypes: (Enum.KeyCode | Enum.UserInputType | Enum.PlayerActions)[]): void;
	/** Bind a `KeyCode` with a specific `UserInputType` to trigger `Tool.Activation` and `ClickDetector` events. */
	BindActivate(userInputTypeForActivation: EnumInput<Enum.UserInputType>, ...keyCodesForActivation: Enum.KeyCode[]): void;
	/** Get a table of information about all bound actions (key is the name passed to `BindAction`, value is a table from `GetBoundActionInfo` when called with the key). */
	GetAllBoundActionInfo(): Map<string, BoundActionInfo>;
	/** Get a table of information about a bound action given its name originally passed to `BindAction`. */
	GetBoundActionInfo(actionName: string): BoundActionInfo;
	/** Retrieves a `ImageButton` of a `bound` action that had a touch input button created. @yields */
	GetButton(actionName: string): ImageButton | undefined;
	/** Return the `BackpackItem.TextureId` of a `Tool` currently `equipped` by the `Player`. */
	GetCurrentLocalToolIcon(): string | undefined;
	/** Given the name of a bound action with a touch button, sets the description of the action. */
	SetDescription(actionName: string, description: string): void;
	/** If `actionName` key contains a bound action, then `image` is set as the image of the touch button. */
	SetImage(actionName: string, image: string): void;
	/** Given the name of a bound action with a touch button, sets the position of the button within the ContextButtonFrame. */
	SetPosition(actionName: string, position: UDim2): void;
	/** Given the name of a bound action with a touch button, sets the text shown on the button. */
	SetTitle(actionName: string, title: string): void;
	/** Unbind an action from input given its name. */
	UnbindAction(actionName: string): void;
	/** Unbind a `KeyCode` with a specific `UserInputType` from triggering `Tool.Activation` when bound with `ContextActionService:BindActivate()`. */
	UnbindActivate(userInputTypeForActivation: EnumInput<Enum.UserInputType>, keyCodeForActivation?: EnumInput<Enum.KeyCode>): void;
	/** Removes all functions bound. No actionNames will remain. All touch buttons will be removed. */
	UnbindAllActions(): void;
	/** Fires when the current player equips a `Tool`. */
	readonly LocalToolEquipped: RBXScriptSignal<(toolEquipped: Tool) => void>;
	/** Fires when the current player unequips a `Tool`. */
	readonly LocalToolUnequipped: RBXScriptSignal<(toolUnequipped: Tool) => void>;
}
/** The base class for controller objects, such as the `HumanoidController` object. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Controller) */
interface Controller extends Instance {
	readonly _nominal_Controller: unique symbol;
	/** Activates an overriding bind on the specified button. */
	BindButton(button: EnumInput<Enum.Button>, caption: string): void;
	/** Returns whether or not Button is being pressed. */
	GetButton(button: EnumInput<Enum.Button>): boolean;
	/** Removes the bind on button. */
	UnbindButton(button: EnumInput<Enum.Button>): void;
	/** @deprecated This function is a deprecated variant of `Controller:BindButton()` which should be used instead. */
	bindButton(button: EnumInput<Enum.Button>, caption: string): void;
	/** @deprecated This function is a deprecated variant of `Controller:GetButton()` which should be used instead. */
	getButton(button: EnumInput<Enum.Button>): boolean;
	/** Fired when the pressed state of a bound button is changed. This event can be used in conjunction with `Controller:GetButton()` to see whether a bound button is being pressed down or not. */
	readonly ButtonChanged: RBXScriptSignal<(button: Enum.Button) => void>;
}
/** Abstract base class for the controllers that a `ControllerManager` uses to move its character. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ControllerBase) */
interface ControllerBase extends Instance {
	readonly _nominal_ControllerBase: unique symbol;
	/** Whether this controller is currently the active controller of its `ControllerManager`. */
	readonly Active: boolean;
	/** Whether the controller holds its balance orientation rigidly instead of with a spring response. */
	BalanceRigidityEnabled: boolean;
	/** The value multiplied by the `ControllerManager.BaseMoveSpeed`. */
	MoveSpeedFactor: number;
}
/** Manages simulated motion control for its assigned `ControllerManager.RootPart` . [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ControllerManager) */
interface ControllerManager extends Instance {
	readonly _nominal_ControllerManager: unique symbol;
	/** The `ControllerBase` that is set to be activated on the character. */
	ActiveController: ControllerBase | undefined;
	/** The base linear movement speed used by all controllers. */
	BaseMoveSpeed: number;
	/** The base angular turning speed used by all controllers. */
	BaseTurnSpeed: number;
	/** A reference to the sensor data used while a `ClimbController` is active. */
	ClimbSensor: ControllerSensor | undefined;
	/** The unit vector describing the desired direction to face. */
	FacingDirection: Vector3;
	/** A reference to the sensor data used while a `GroundController` is active. */
	GroundSensor: ControllerSensor | undefined;
	/** The vector describing the desired direction to move in. */
	MovingDirection: Vector3;
	/** The `BasePart` where the controller's forces and torques are applied. */
	RootPart: BasePart | undefined;
	/** The unit vector describing the up direction for the character. */
	UpDirection: Vector3;
}
/** A `SensorBase` that outputs data about another `BasePart` based on `Humanoid` floor and ladder detection logic. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ControllerPartSensor) */
interface ControllerPartSensor extends ControllerSensor {
	readonly _nominal_ControllerPartSensor: unique symbol;
	/** The position in world space where the sensor hit the `ControllerPartSensor.SensedPart`. */
	HitFrame: CFrame;
	/** The surface normal at the position where the sensor hit the `ControllerPartSensor.SensedPart`. */
	HitNormal: Vector3;
	/** The upper bound, in studs, of the vertical region the sensor searches for a ladder when `ControllerPartSensor.SensorMode` is set to a ladder mode. */
	LadderSearchHeight: number;
	/** The downward offset, in studs, that positions the vertical region the sensor searches for a ladder when `ControllerPartSensor.SensorMode` is set to a ladder mode. */
	LadderSearchOffset: number;
	/** The distance from the sensor's parent `BasePart` to use when sensing other parts. */
	SearchDistance: number;
	/** The surface `Material` of the `ControllerPartSensor.SensedPart` that the sensor is currently detecting. */
	SensedMaterial: Enum.Material;
	/** A reference to the `BasePart` hit by the sensor. */
	SensedPart: BasePart | undefined;
	/** Determines what behavior this `SensorBase` uses when sensing other parts. */
	SensorMode: Enum.SensorMode;
}
/** An abstract base class for `SensorBase` types that supply sensory data to a character controller. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ControllerSensor) */
interface ControllerSensor extends SensorBase {
	readonly _nominal_ControllerSensor: unique symbol;
}
/** Container class for the `HumanoidController` among other classes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ControllerService) */
interface ControllerService extends Instance {
	readonly _nominal_ControllerService: unique symbol;
}
/** A backend service used by Roblox to control HTTP cookies. Its functions are not available to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CookiesService) */
interface CookiesService extends Instance {
	readonly _nominal_CookiesService: unique symbol;
}
/** The CoreGui is a service used to store Guis created in-game by Roblox for the core user interface found in every game (such as the game menu, the playerlist, the backpack, etc.). It can also be used by `Plugins` in Roblox Studio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CoreGui) */
interface CoreGui extends BasePlayerGui {
	readonly _nominal_CoreGui: unique symbol;
	/** The current version of the CoreGui. Every time the CoreGui is majorly changed, this number is increased. */
	readonly Version: number;
}
/** Service that groups the configuration objects controlling Roblox's built-in `CoreGui` elements. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CoreGuiConfiguration) */
interface CoreGuiConfiguration extends Instance {
	readonly _nominal_CoreGuiConfiguration: unique symbol;
	/** References the `CapturesViewConfiguration` object that controls the built-in captures view. */
	CapturesViewConfiguration: CapturesViewConfiguration | undefined;
	/** References the `PlayerListConfiguration` object that controls the built-in player list. */
	PlayerListConfiguration: PlayerListConfiguration | undefined;
	/** References the `SelfViewConfiguration` object that controls the built-in self view. */
	SelfViewConfiguration: SelfViewConfiguration | undefined;
}
/** A type of `BasePart` that has a corner wedge shape. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CornerWedgePart) */
interface CornerWedgePart extends BasePart {
	readonly _nominal_CornerWedgePart: unique symbol;
}
/** Provides methods for querying Creator Store product information and purchasing assets. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CreatorStoreService) */
interface CreatorStoreService extends Instance {
	readonly _nominal_CreatorStoreService: unique symbol;
}
/** Stores animation data in the form of curves for each individual channel to animate. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CurveAnimation) */
interface CurveAnimation extends AnimationClip {
	readonly _nominal_CurveAnimation: unique symbol;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CustomEvent) @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
interface CustomEvent extends Instance {
	readonly _nominal_CustomEvent: unique symbol;
	/** Returns the `CustomEventReceivers` that are connected to the `CustomEvent`. @deprecated CustomEvents have been superseded by `BindableEvents` and should not be used in new work. */
	GetAttachedReceivers(): CustomEventReceiver[];
	/** Sets the value of the `CustomEvent` and fires the `CustomEventReceiver.SourceValueChanged` event for all connected `CustomEventReceiver|receivers`. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	SetValue(newValue: number): void;
	/** Fires when a receiver is connected to the `CustomEvent`. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	readonly ReceiverConnected: RBXScriptSignal<(receiver: CustomEventReceiver) => void>;
	/** Fires when a receiver is disconnected from the `CustomEvent`. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	readonly ReceiverDisconnected: RBXScriptSignal<(receiver: CustomEventReceiver) => void>;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CustomEventReceiver) @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
interface CustomEventReceiver extends Instance {
	readonly _nominal_CustomEventReceiver: unique symbol;
	/** Attaches the `CustomEventReceiver` object to a `CustomEvent`. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	Source: Instance | undefined;
	/** Returns the current value of the receiver's `CustomEventReceiver.Source` property. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	GetCurrentValue(): number;
	/** Fires when the receiver is attached to a different `CustomEvent`, when the `CustomEventReceiver.Source` property is changed. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	readonly EventConnected: RBXScriptSignal<(event: CustomEvent) => void>;
	/** Fires when the receiver is attached to a different `CustomEvent` instance when the `CustomEventReceiver.Source` property is changed. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	readonly EventDisconnected: RBXScriptSignal<(event: CustomEvent) => void>;
	/** Fires when the value of the CustomEvent's source is changed, passing the CustomEvent's new value. @deprecated `CustomEvents` have been superseded by `BindableEvents` and should not be used in new work. */
	readonly SourceValueChanged: RBXScriptSignal<(newValue: number) => void>;
}
/** Internal-only instance that writes text to a file in the engine's logs directory. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CustomLog) */
interface CustomLog extends Instance {
	readonly _nominal_CustomLog: unique symbol;
	/** Closes the open log file. */
	Close(): void;
	/** Returns the full filesystem path of the log file. */
	GetLogPath(): string;
	/** Opens the log file for writing, creating or truncating it. */
	Open(): void;
	/** Appends a string to the open log file. */
	WriteAppend(append: string): void;
}
/** A cylinder-shaped handle that can be adorned to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CylinderHandleAdornment) */
interface CylinderHandleAdornment extends HandleAdornment {
	readonly _nominal_CylinderHandleAdornment: unique symbol;
	/** Angle of the cylinder handle as in a "pie slice" sector. */
	Angle: number;
	/** Determines whether to render both faces of polygons in the adornment. */
	DoubleSided: boolean;
	/** Height of the cylinder adornment. */
	Height: number;
	/** Inner radius with which to render a hollow cylinder. */
	InnerRadius: number;
	/** Radius of the cylinder adornment. */
	Radius: number;
	/** Determines how the cylinder adornment is shaded and whether it draws through geometry that would otherwise occlude it. */
	Shading: Enum.AdornShading;
}
/** The CylinderMesh object applies a 'cylinder' mesh to the `BasePart` it is parented to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CylinderMesh) @deprecated This class is deprecated, and `CylinderMeshes` are no longer supported. Do not use it for new work. */
interface CylinderMesh extends BevelMesh {
	readonly _nominal_CylinderMesh: unique symbol;
}
/** Constrains two attachments on two parts to have a relative linear and rotational motion. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/CylindricalConstraint) */
interface CylindricalConstraint extends SlidingBallConstraint {
	readonly _nominal_CylindricalConstraint: unique symbol;
	/** Type of angular actuator. */
	AngularActuatorType: Enum.ActuatorType;
	/** Enables the angular limits around the rotation axis. */
	AngularLimitsEnabled: boolean;
	/** Specifies the sharpness of the angular servo motor in reaching the `TargetAngle`. */
	AngularResponsiveness: number;
	/** Restitution of the two limits, or how elastic they are. */
	AngularRestitution: number;
	/** Target angular speed. This value is unsigned as the servo will always move toward its target. In radians per second. */
	AngularSpeed: number;
	/** The target angular velocity of the motor in radians per second around the rotation axis. */
	AngularVelocity: number;
	/** Signed angle (in degrees) between the reference axis and the secondary axis of `Attachment1` around the rotation axis. */
	readonly CurrentAngle: number;
	/** Direction of the rotation axis as an angle from the X axis in the XY plane of `Attachment0`. */
	InclinationAngle: number;
	/** Lower limit for the angle (in degrees) between the reference axis and the SecondaryAxis of `Attachment1` around the rotation axis. */
	LowerAngle: number;
	/** The maximum angular acceleration of the motor in radians per second squared. */
	MotorMaxAngularAcceleration: number;
	/** The maximum torque the motor can apply to achieve the target angular velocity. */
	MotorMaxTorque: number;
	/** Enable the visibility of the rotation axis. */
	RotationAxisVisible: boolean;
	/** Maximum torque the servo motor can apply. */
	ServoMaxTorque: number;
	/** @deprecated This property should not be used in new work. */
	SoftlockAngularServoUponReachingTarget: boolean;
	/** Target angle (in degrees) between the reference axis and the secondary axis of `Attachment1` around the rotation axis. */
	TargetAngle: number;
	/** Upper limit for the angle (in degrees) between the reference axis and the secondary axis of `Attachment1` around the rotation axis. */
	UpperAngle: number;
	/** The unit vector direction of the rotation axis in world coordinates. */
	readonly WorldRotationAxis: Vector3;
}
/** The root of Roblox's parent-child hierarchy. Its direct children are services, such as `Workspace` and `Lighting`, that act as the fundamental components of a Roblox game. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataModel) */
interface DataModel extends ServiceProvider {
	readonly _nominal_DataModel: unique symbol;
	/** Describes the ID of the user or group that owns the place. */
	readonly CreatorId: number;
	/** Describes the `CreatorType` of the place, whether the place is owned by a user or a group. */
	readonly CreatorType: Enum.CreatorType;
	/** Describes the ID of the experience that the place running on the server belongs to. */
	readonly GameId: number;
	/** Not functional. Historically described the gear permissions of the place as set on the Roblox website. @deprecated This property is deprecated and is no longer functional. It should not be used. */
	readonly GearGenreSetting: Enum.GearGenreSetting;
	/** Not functional. Historically described the `Genre` of the place as set on the Roblox website. @deprecated This property is deprecated and is no longer functional. It should not be used. */
	readonly Genre: Enum.Genre;
	/** A unique identifier for the running game server instance. */
	readonly JobId: string;
	/** Represents how players in the server are handled by matchmaking. */
	readonly MatchmakingType: Enum.MatchmakingType;
	/** Describes the ID of the place running on the server. */
	readonly PlaceId: number;
	/** Describes the version of the place the server is running on. */
	readonly PlaceVersion: number;
	/** Describes the private server ID of the server, if the server is a VIP server or a reserved server. VIP servers and reserved servers are the two types of private servers. */
	readonly PrivateServerId: string;
	/** Describes the `UserId` of the `Player` that owns the private server if the server is VIP. */
	readonly PrivateServerOwnerId: number;
	/** A reference to the `RunService` service. */
	readonly RunService: RunService;
	/** The region code of the datacenter hosting the current game server. */
	readonly ServerRegion: string;
	/** A string that could identify the current server as a private server. @deprecated This property has been deprecated. Use `DataModel.PrivateServerId` instead. */
	readonly VIPServerId: string;
	/** The `UserId` of the account who owns the private server. @deprecated This property has been deprecated. Use `DataModel.PrivateServerOwnerId` instead. */
	readonly VIPServerOwnerId: number;
	/** A reference to the `Workspace` service. */
	readonly Workspace: Workspace;
	/** Refers to the game's `Lighting` service. @deprecated This item has been superseded by `game:GetService("Lighting")`, which should be used instead. */
	readonly lighting: Lighting;
	/** @deprecated This deprecated property is a variant of `DataModel.Workspace` which should be used instead. */
	readonly workspace: Workspace;
	/** Binds a function to be called before the server shuts down. */
	BindToClose(function_: (a: Enum.CloseReason) => void): void;
	/** _[OBSOLETE]:_ This function will always return a blank string. @deprecated This item is deprecated since the system was phased out a very long time ago, and recently the APIs for setting this message were removed. */
	GetMessage(): string;
	/** This method is no longer useful and will always return false. @deprecated This item is deprecated. Use `RunService:IsServer()` to see if your code is running on the server. */
	GetRemoteBuildMode(): boolean;
	/** Returns whether gear of the given `GearType` is permitted to be added to `Players'` `StarterGears`. @deprecated This property is deprecated and is no longer functional. It should not be used. */
	IsGearTypeAllowed(gearType: EnumInput<Enum.GearType>): boolean;
	/** Returns true if the client has finished loading the game for the first time. */
	IsLoaded(): boolean;
	/** Saves the current place. @yields @deprecated This item is deprecated. Do not use it for new work. */
	SavePlace(saveFilter?: EnumInput<Enum.SaveFilter>): boolean;
	/** Fires when SetGearSettings is called with a different value for `allowedGenres`. @deprecated This item is deprecated . Do not use it for new work. */
	readonly AllowedGearTypeChanged: RBXScriptSignal<() => void>;
	/** Fires when the user prompts and increase or decrease in graphics quality using the hotkeys. */
	readonly GraphicsQualityChangeRequest: RBXScriptSignal<(betterQuality: boolean) => void>;
	/** Fires when a property of any object in the `DataModel` is changed. @deprecated This function has been superseded by `Object.Changed`, which should be used in new work instead. */
	readonly ItemChanged: RBXScriptSignal<(object: Instance, descriptor: string) => void>;
	/** Fires on the client when the game finishes loading for the first time. */
	readonly Loaded: RBXScriptSignal<() => void>;
	/** Fires on the server when Roblox detects that the server is under memory pressure. */
	readonly ServerLowMemoryWarning: RBXScriptSignal<() => void>;
	/** Fires on the server when the server has been scheduled to restart. Provides the scheduled restart time, source, and custom attributes. */
	readonly ServerRestartScheduled: RBXScriptSignal<(restartTime: DateTime, source: Enum.CloseReason, attributes: Map<string, unknown>) => void>;
	/** Invoked before the game is shut down. When this callback returns, or the timeout period is hit, the game finishes shutting down. @deprecated This function is deprecated. It is recommended to use `DataModel:BindToClose()` instead. */
	OnClose: (() => void) | undefined;
}
/** The DataModelMesh is an abstract class from which mesh classes descend. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataModelMesh) */
interface DataModelMesh extends Instance {
	readonly _nominal_DataModelMesh: unique symbol;
	/** The Offset of a mesh determines the relative position from the `BasePart.Position` of a `BasePart` that the mesh will be displayed at. */
	Offset: Vector3;
	/** The Scale of a mesh determines the size of the mesh relative to its original dimensions. */
	Scale: Vector3;
	/** Changes the hue of a mesh's texture, used with `FileMesh.TextureId`. */
	VertexColor: Vector3;
}
/** A `GlobalDataStore` that also supports versioning, key metadata, and enumerating keys. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStore) */
interface DataStore extends GlobalDataStore {
	readonly _nominal_DataStore: unique symbol;
	/** Retrieves the specified key version. @yields */
	GetVersionAsync<T = unknown>(key: string, version: string): LuaTuple<[value: T | undefined, keyInfo: DataStoreKeyInfo | undefined]>;
	/** Retrieves the key version that was current at a given time. @yields */
	GetVersionAtTimeAsync<T = unknown>(key: string, timestamp: number): LuaTuple<[value: T | undefined, keyInfo: DataStoreKeyInfo | undefined]>;
	/** Returns a `DataStoreKeyPages` object for enumerating through keys of a data store. @yields */
	ListKeysAsync(prefix?: string, pageSize?: number, cursor?: string, excludeDeleted?: boolean): DataStoreKeyPages;
	/** Enumerates all versions of a key. @yields */
	ListVersionsAsync(key: string, sortDirection?: EnumInput<Enum.SortDirection>, minDate?: number, maxDate?: number, pageSize?: number): DataStoreVersionPages;
	/** Permanently deletes the specified version of a key. @yields @deprecated This method is deprecated. Do not use it for new work. */
	RemoveVersionAsync(key: string, version: string): void;
}
/** Specifies additional parameters for a `GlobalDataStore:GetAsync()` call. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreGetOptions) */
interface DataStoreGetOptions extends Instance {
	readonly _nominal_DataStoreGetOptions: unique symbol;
	/** Specifies whether `GlobalDataStore:GetAsync()` can return a locally cached value. */
	UseCache: boolean;
}
/** Specifies additional parameters for a `GlobalDataStore:IncrementAsync()` call. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreIncrementOptions) */
interface DataStoreIncrementOptions extends Instance {
	readonly _nominal_DataStoreIncrementOptions: unique symbol;
	/** Gets the custom metadata set with this `DataStoreIncrementOptions` instance. */
	GetMetadata(): Map<string, unknown>;
	/** Sets custom metadata to be associated with the key. */
	SetMetadata(attributes: ReadonlyMap<string, unknown> | Record<string, unknown>): void;
}
/** Object describing data store information. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreInfo) */
interface DataStoreInfo extends Instance {
	readonly _nominal_DataStoreInfo: unique symbol;
	/** Indicates when the data store was created in milliseconds since epoch. */
	readonly CreatedTime: number;
	/** The name of the data store. */
	readonly DataStoreName: string;
	/** Indicates the last time the data store was updated in milliseconds since epoch. */
	readonly UpdatedTime: number;
}
/** Object representing a key on a `DataStoreKeyPages` object. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreKey) */
interface DataStoreKey extends Instance {
	readonly _nominal_DataStoreKey: unique symbol;
	/** The name of the key. */
	readonly KeyName: string;
}
/** An object specifying information about a particular version of the key. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreKeyInfo) */
interface DataStoreKeyInfo extends Instance {
	readonly _nominal_DataStoreKeyInfo: unique symbol;
	/** The date and time the object was created. */
	readonly CreatedTime: number;
	/** The date and time the object was last updated. */
	readonly UpdatedTime: number;
	/** Uniquely identifies the version of the object. */
	readonly Version: string;
	/** Returns the metadata associated with the object. */
	GetMetadata(): Map<string, unknown>;
	/** An array of `UserIds` tagged with a key. */
	GetUserIds(): number[];
}
/** A special type of `Pages` object whose pages contain `DataStoreKey` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreKeyPages) */
interface DataStoreKeyPages extends Pages<DataStoreKey> {
	readonly _nominal_DataStoreKeyPages: unique symbol;
	/** Marks the position from which the next page of keys is retrieved. */
	readonly Cursor: string;
}
/** A special type of `Pages` object whose pages contain `DataStoreInfo` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreListingPages) */
interface DataStoreListingPages extends Pages<DataStoreInfo> {
	readonly _nominal_DataStoreListingPages: unique symbol;
	/** Marks the position from which the next page of data stores is retrieved. */
	readonly Cursor: string;
}
/** An instance describing version information for a key. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreObjectVersionInfo) */
interface DataStoreObjectVersionInfo extends Instance {
	readonly _nominal_DataStoreObjectVersionInfo: unique symbol;
	/** Indicates when the version was created in milliseconds since epoch. */
	readonly CreatedTime: number;
	/** Whether the version has been marked as deleted. */
	readonly IsDeleted: boolean;
	/** Uniquely identifies a particular version of the key. */
	readonly Version: string;
}
/** Object used to provide additional parameters to `DataStoreService:GetDataStore()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreOptions) */
interface DataStoreOptions extends Instance {
	readonly _nominal_DataStoreOptions: unique symbol;
	/** Whether the `GlobalDataStore` should work with all scopes. */
	AllScopes: boolean;
	/** Currently has no observable effect on data store behavior. */
	SetExperimentalFeatures(experimentalFeatures: ReadonlyMap<string, boolean> | Record<string, boolean>): void;
}
/** A `Pages` object that allows iteration through `OrderedDataStore` key/value pairs. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStorePages) */
interface DataStorePages extends Pages<{ key: string; value: number }> {
	readonly _nominal_DataStorePages: unique symbol;
}
/** A game service that gives access to persistent data storage across places in a game. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreService) */
interface DataStoreService extends Instance {
	readonly _nominal_DataStoreService: unique symbol;
	/** Creates a `DataStore` instance with the provided name and scope. */
	GetDataStore(name: string, scope?: string, options?: DataStoreOptions): DataStore;
	/** Returns the default data store. */
	GetGlobalDataStore(): DataStore;
	/** Get an `OrderedDataStore` given a name and optional scope. */
	GetOrderedDataStore(name: string, scope?: string): OrderedDataStore;
	/** Returns the number of requests that can be made by the given request type. */
	GetRequestBudgetForRequestType(requestType: EnumInput<Enum.DataStoreRequestType>): number;
	/** Returns a `DataStoreListingPages` object for enumerating through all of the experience's data stores. @yields */
	ListDataStoresAsync(prefix?: string, pageSize?: number, cursor?: string): DataStoreListingPages;
	/** Sets the rate limit for a given request type per minute. */
	SetRateLimitForRequestType(requestType: EnumInput<Enum.DataStoreRequestType>, baseLimit: number, perPlayerLimit: number): void;
}
/** Specifies additional parameters for a `GlobalDataStore:SetAsync()` call. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreSetOptions) */
interface DataStoreSetOptions extends Instance {
	readonly _nominal_DataStoreSetOptions: unique symbol;
	/** Gets the custom metadata set with this `DataStoreSetOptions` instance. */
	GetMetadata(): Map<string, unknown>;
	/** Sets custom metadata to be associated with the key. */
	SetMetadata(attributes: ReadonlyMap<string, unknown> | Record<string, unknown>): void;
}
/** A special type of `Pages` object whose pages contain `DataStoreObjectVersionInfo` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DataStoreVersionPages) */
interface DataStoreVersionPages extends Pages<DataStoreObjectVersionInfo> {
	readonly _nominal_DataStoreVersionPages: unique symbol;
}
/** Allows scheduling the guaranteed destruction of an object without yielding. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Debris) */
interface Debris extends Instance {
	readonly _nominal_Debris: unique symbol;
	/** The maximum number of items that can be assigned to the `Debris` service at one time. @deprecated This property is deprecated and should not be used in new work. */
	MaxItems: number;
	/** Schedules a given `Instance` for destruction within the specified lifetime. */
	AddItem(item: Instance, lifetime?: number): void;
	/** @deprecated This function is a deprecated variant of `Debris:AddItem()` which should be used instead. */
	addItem(item: Instance, lifetime?: number): void;
}
/** Collection of various developer-facing diagnostics information. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DebugSettings) */
interface DebugSettings extends Instance {
	readonly _nominal_DebugSettings: unique symbol;
}
/** Applies an image texture to a face of a parent `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Decal) */
interface Decal extends FaceInstance {
	readonly _nominal_Decal: unique symbol;
	/** When set to `true`, the decal's image asset is eligible for automatic localization capture. */
	AutoLocalize: boolean;
	/** The `Color3` tint of the `Decal`. */
	Color3: Color3;
	/** Content ID that determines the color and opacity of the surface. */
	ColorMap: string;
	/** `Content` object that determines the color and opacity of the surface. */
	ColorMapContent: Content;
	/** `Content` object that determines the emissivity across the surface. */
	EmissiveMaskContent: Content;
	/** Determines the strength of the emissive contribution. */
	EmissiveStrength: number;
	/** Determines the tinting color for the emissive contribution. */
	EmissiveTint: Color3;
	/** Acts as a multiplier for the decal's `Transparency` property. The effects are only visible to the local player. */
	LocalTransparencyModifier: number;
	/** Content ID that determines the metalness map of the surface. */
	MetalnessMap: string;
	/** `Content` object that determines the metalness map of the surface. */
	MetalnessMapContent: Content;
	/** Content ID that determines the normal map of the surface. */
	NormalMap: string;
	/** `Content` object that determines the normal map of the surface. */
	NormalMapContent: Content;
	/** Selects the texture resampling mode used for the decal's texture maps. */
	ResampleMode: Enum.ResamplerMode;
	/** Rotates the decal texture. */
	Rotation: number;
	/** Content ID that determines the roughness map of the surface. */
	RoughnessMap: string;
	/** `Content` object that determines the roughness map of the surface. */
	RoughnessMapContent: Content;
	/** Deprecated property that previously set the shininess of the decal. @deprecated This non-functional property is deprecated and should not be used in new work. */
	Shiny: number;
	/** Deprecated property that previously set the specularity of the decal. @deprecated This property no longer functions correctly and is deprecated. It should not be used in new work. */
	Specular: number;
	/** The content ID of the image to be applied by the `Decal`. @deprecated This property has been deprecated. Use `ColorMapContent` for future work. */
	Texture: string;
	/** The texture content displayed by the `Decal`. @deprecated This property has been deprecated. Use `ColorMapContent` for future work. */
	TextureContent: Content;
	/** Determines the transparency of the `Decal`. */
	Transparency: number;
	/** Shifts the UV coordinates by adding an offset before texture mapping. */
	UVOffset: Vector2;
	/** Stretches or compresses the UV coordinates by multiplying a scale factor. */
	UVScale: Vector2;
	/** Determines the rendering order when multiple decals are assigned the same face. */
	ZIndex: number;
}
/** Simulates a camera lens by blurring parts of a scene not in focus. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DepthOfFieldEffect) */
interface DepthOfFieldEffect extends PostEffect {
	readonly _nominal_DepthOfFieldEffect: unique symbol;
	/** Intensity of the far field blur. */
	FarIntensity: number;
	/** Distance away from the camera where objects are in focus. */
	FocusDistance: number;
	/** Controls the distance away from the `FocusDistance` where no blur is applied. */
	InFocusRadius: number;
	/** Intensity of the near field blur. */
	NearIntensity: number;
}
/** Creates NPC billboard-style dialog bubbles. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Dialog) */
interface Dialog extends Instance {
	readonly _nominal_Dialog: unique symbol;
	/** Sets whether the Dialog can be used by multiple players at once. */
	BehaviorType: Enum.DialogBehaviorType;
	/** The furthest distance that a player can be from the Dialog's parent to start a conversation. */
	ConversationDistance: number;
	/** Toggles whether the goodbye option will be displayed. */
	GoodbyeChoiceActive: boolean;
	/** Sets the sentence that the dialog will show to the player when the chat ends. */
	GoodbyeDialog: string;
	/** If true, this dialog is being used by at least one player. */
	InUse: boolean;
	/** Sets the first sentence that the dialog will show to the player, once a chat is commenced. */
	InitialPrompt: string;
	/** Sets the icon that the initial dialog displays. */
	Purpose: Enum.DialogPurpose;
	/** Sets the color of the NPC's speech bubble. */
	Tone: Enum.DialogTone;
	/** Sets the maximum distance that a dialog can be triggered from. */
	TriggerDistance: number;
	/** Sets the offset of the dialog relative to the dialog's parent. */
	TriggerOffset: Vector3;
	/** Returns a list of players currently using the Dialog. */
	GetCurrentPlayers(): Player[];
	/** Fired when a player chooses something to say, through a `Dialog` instance. */
	readonly DialogChoiceSelected: RBXScriptSignal<(player: Player, dialogChoice: DialogChoice) => void>;
}
/** Used to craft the further choices available to players who have started a dialog conversation with an NPC. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DialogChoice) */
interface DialogChoice extends Instance {
	readonly _nominal_DialogChoice: unique symbol;
	/** Toggles whether the goodbye option will be displayed. */
	GoodbyeChoiceActive: boolean;
	/** Sets the sentence that the dialog will show to the player when the chat ends. */
	GoodbyeDialog: string;
	/** Sets what the NPC will say when the player chooses this DialogChoice. */
	ResponseDialog: string;
	/** Sets what the player will say when they choose this DialogChoice. */
	UserDialog: string;
}
/** Maps the 15 phalanx joints of one hand (5 fingers, 3 joints each) and exposes forward- and inverse-kinematics helpers for controlling finger poses at runtime. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DigitsRigDescription) */
interface DigitsRigDescription extends Instance {
	readonly _nominal_DigitsRigDescription: unique symbol;
	/** The instance mapped to the proximal (first) phalanx of the index finger. */
	Index1: Instance | undefined;
	/** CFrame applied to `Index1` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Index1TposeAdjustment: CFrame;
	/** The instance mapped to the medial (second) phalanx of the index finger. */
	Index2: Instance | undefined;
	/** CFrame applied to `Index2` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Index2TposeAdjustment: CFrame;
	/** The instance mapped to the distal (third) phalanx of the index finger. */
	Index3: Instance | undefined;
	/** CFrame applied to `Index3` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Index3TposeAdjustment: CFrame;
	/** Motion range vector for the index finger used by the finger solver. */
	IndexRange: Vector3;
	/** Size of the index finger used by the finger solver to preserve contacts. */
	IndexSize: number;
	/** The instance mapped to the proximal (first) phalanx of the middle finger. */
	Middle1: Instance | undefined;
	/** CFrame applied to Middle1 to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Middle1TposeAdjustment: CFrame;
	/** The instance mapped to the medial (second) phalanx of the middle finger. */
	Middle2: Instance | undefined;
	/** CFrame applied to `Middle2` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Middle2TposeAdjustment: CFrame;
	/** The instance mapped to the distal (third) phalanx of the middle finger. */
	Middle3: Instance | undefined;
	/** CFrame applied to `Middle3` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Middle3TposeAdjustment: CFrame;
	/** Motion range vector for the middle finger used by the finger solver. */
	MiddleRange: Vector3;
	/** Scale factor for the middle finger used by the scalable-property system. */
	MiddleSize: number;
	/** The instance mapped to the proximal (first) phalanx of the pinky finger. */
	Pinky1: Instance | undefined;
	/** CFrame applied to `Pinky1` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Pinky1TposeAdjustment: CFrame;
	/** The instance mapped to the medial (second) phalanx of the pinky finger. */
	Pinky2: Instance | undefined;
	/** CFrame applied to Pinky2 to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Pinky2TposeAdjustment: CFrame;
	/** The instance mapped to the distal (third) phalanx of the pinky finger. */
	Pinky3: Instance | undefined;
	/** CFrame applied to `Pinky3` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Pinky3TposeAdjustment: CFrame;
	/** Motion range vector for the pinky finger used by the finger solver. */
	PinkyRange: Vector3;
	/** Scale factor for the pinky finger used by the scalable-property system. */
	PinkySize: number;
	/** The instance mapped to the proximal (first) phalanx of the ring finger. */
	Ring1: Instance | undefined;
	/** CFrame applied to `Ring1` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Ring1TposeAdjustment: CFrame;
	/** The instance mapped to the medial (second) phalanx of the ring finger. */
	Ring2: Instance | undefined;
	/** CFrame applied to `Ring2` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Ring2TposeAdjustment: CFrame;
	/** The instance mapped to the distal (third) phalanx of the ring finger. */
	Ring3: Instance | undefined;
	/** CFrame applied to `Ring3` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Ring3TposeAdjustment: CFrame;
	/** Motion range vector for the ring finger used by the finger solver. */
	RingRange: Vector3;
	/** Scale factor for the ring finger used by the scalable-property system. */
	RingSize: number;
	/** Which hand this description belongs to: `None`, `Left`, or `Right`. */
	Side: Enum.DigitsRigDescriptionSide;
	/** The instance mapped to the proximal (first) phalanx of the thumb. */
	Thumb1: Instance | undefined;
	/** CFrame applied to `Thumb1` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Thumb1TposeAdjustment: CFrame;
	/** The instance mapped to the medial (second) phalanx of the thumb. */
	Thumb2: Instance | undefined;
	/** CFrame applied to `Thumb2` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Thumb2TposeAdjustment: CFrame;
	/** The instance mapped to the distal (third) phalanx of the thumb. */
	Thumb3: Instance | undefined;
	/** CFrame applied to `Thumb3` to normalize the joint into its canonical T-pose orientation before retargeting or solving. */
	Thumb3TposeAdjustment: CFrame;
	/** Motion range vector for the thumb used by the finger solver. */
	ThumbRange: Vector3;
	/** Scale factor for the thumb used by the scalable-property system. */
	ThumbSize: number;
	/** Returns the current forward-kinematics control vector for the specified finger. */
	GetFingerControl(fingerIndex: number): Vector3;
	/** Returns the world-space position of the fingertip for the specified finger. */
	GetFingerTip(fingerIndex: number): Vector3;
	/** Drives the three-joint chain of the specified finger using forward kinematics. */
	SetFingerControl(fingerIndex: number, control: Vector3): void;
	/** Moves the fingertip of the specified finger toward a world-space target using inverse kinematics. */
	SetFingerTip(fingerIndex: number, point: Vector3): void;
}
/** Distorts audio, making it sound fuzzier and overdriven. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DistortionSoundEffect) */
interface DistortionSoundEffect extends SoundEffect {
	readonly _nominal_DistortionSoundEffect: unique symbol;
	/** The intensity of the effect. */
	Level: number;
}
/** A `PluginGui` that displays its contents in a dockable, resizable Roblox Studio window. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DockWidgetPluginGui) */
interface DockWidgetPluginGui extends PluginGui {
	readonly _nominal_DockWidgetPluginGui: unique symbol;
	/** Describes whether the previous state of this DockWidgetPluginGui was restored when it was created. */
	readonly HostWidgetWasRestored: boolean;
}
/** An instance which is used to create a number value which can never be less than the MinValue or more than the MaxValue. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DoubleConstrainedValue) @deprecated The DoubleConstrainedValue object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
interface DoubleConstrainedValue extends ValueBase {
	readonly _nominal_DoubleConstrainedValue: unique symbol;
	/** @deprecated The `DoubleConstrainedValue` object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	ConstrainedValue: number;
	/** The highest number that the `DoubleConstrainedValue.Value` property can be. @deprecated The `DoubleConstrainedValue` object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	MaxValue: number;
	/** The lowest number that the `DoubleConstrainedValue.Value` property can be. @deprecated The `DoubleConstrainedValue` object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	MinValue: number;
	/** Used to hold a number value between `DoubleConstrainedValue.MinValue` and `DoubleConstrainedValue.MaxValue`. @deprecated The `DoubleConstrainedValue` object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	Value: number;
	/** Fired whenever the `DoubleConstrainedValue.Value` of the `DoubleConstrainedValue` is changed. @deprecated The `DoubleConstrainedValue` object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	readonly Changed: RBXScriptSignal<(value: number) => void>;
	/** @deprecated This event is a deprecated variant of `DoubleConstrainedValue.Changed` which has also been deprecated. Neither event should be used in new work. */
	readonly changed: RBXScriptSignal<(value: number) => void>;
}
/** A Studio service that manages script drafts in a Team Create session with collaborative editing enabled. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DraftsService) */
interface DraftsService extends Instance {
	readonly _nominal_DraftsService: unique symbol;
}
/** Instance which facilitates and encourages interaction with 3D objects in an experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DragDetector) */
interface DragDetector extends ClickDetector {
	readonly _nominal_DragDetector: unique symbol;
	/** Sets the cursor icon to display when the mouse is activated over the parent of this `DragDetector`. */
	ActivatedCursorIcon: string;
	/** Sets the cursor icon to display when the mouse is activated over the parent of this `DragDetector`. Only supports asset URIs */
	ActivatedCursorIconContent: Content;
	/** Whether constraint force is applied to the object's center of mass. */
	ApplyAtCenterOfMass: boolean;
	/** The primary axis of motion, expressed relative to the reference frame. */
	Axis: Vector3;
	/** The `CFrame` of the pivot, dependent on the drag detector's `ReferenceInstance`. */
	DragFrame: CFrame;
	/** The paradigm used to generate proposed motion. */
	DragStyle: Enum.DragDetectorDragStyle;
	/** Whether the `DragDetector` responds to user input. */
	Enabled: boolean;
	/** During gamepad input, the modifier `KeyCode` for the secondary mode of motion. */
	GamepadModeSwitchKeyCode: Enum.KeyCode;
	/** During keyboard input, the modifier `KeyCode` for the secondary mode of motion. */
	KeyboardModeSwitchKeyCode: Enum.KeyCode;
	/** Along with `MinDragAngle`, impedes the drag detector's attempts to generate motion. */
	MaxDragAngle: number;
	/** Along with `MinDragTranslation`, impedes the drag detector's attempts to generate motion. */
	MaxDragTranslation: Vector3;
	/** Maximum force applied for the object to reach its goal. */
	MaxForce: number;
	/** Maximum torque applied for the object to reach its goal. */
	MaxTorque: number;
	/** Along with `MaxDragAngle`, impedes the drag detector's attempts to generate motion. */
	MinDragAngle: number;
	/** Along with `MaxDragTranslation`, impedes the drag detector's attempts to generate motion. */
	MinDragTranslation: Vector3;
	/** Specifies the YXZ rotation of axes of motion relative to the reference frame. */
	Orientation: Vector3;
	/** Controls the permission level for which players can interact with the `DragDetector`. */
	PermissionPolicy: Enum.DragDetectorPermissionPolicy;
	/** An instance whose `CFrame` is the reference frame for the drag detector. */
	ReferenceInstance: Instance | undefined;
	/** The paradigm used to move, or not move, the objects affected by the drag detector. */
	ResponseStyle: Enum.DragDetectorResponseStyle;
	/** Higher values cause the object to reach its goal more rapidly. */
	Responsiveness: number;
	/** Whether user input on a `DragDetector` replicates to the server or remains local to the specific client. */
	RunLocally: boolean;
	/** The secondary axis of the motion. */
	SecondaryAxis: Vector3;
	/** If `DragStyle` is `DragDetectorDragStyle.RotateTrackball`, multiplier for adding a radial pull rotation as a contribution to the total. */
	TrackballRadialPullFactor: number;
	/** If `DragStyle` is `DragDetectorDragStyle.RotateTrackball`, multiplier for adding roll rotation to the total. */
	TrackballRollFactor: number;
	/** During VR input, the modifier `KeyCode` for the secondary mode of motion. */
	VRSwitchKeyCode: Enum.KeyCode;
	/** The `Axis` expressed in world space. */
	WorldAxis: Vector3;
	/** The `SecondaryAxis` expressed in world space. */
	WorldSecondaryAxis: Vector3;
	/** Adds a function to modify or constrain proposed motion. */
	AddConstraintFunction(priority: number, function_: (proposedMotion: CFrame) => CFrame): RBXScriptConnection;
	/** Returns the reference `CFrame` in which motion is expressed. */
	GetReferenceFrame(): CFrame;
	/** May be invoked from a script to restart the drag using new parameters. */
	RestartDrag(): void;
	/** Passes a function to be used if and only if `DragStyle` is set to `DragDetectorDragStyle.Scriptable`. */
	SetDragStyleFunction(function_: (cursorRay: Ray) => CFrame | undefined): void;
	/** Passes a function to be used if and only if `PermissionPolicy` is set to `DragDetectorPermissionPolicy.Scriptable`. */
	SetPermissionPolicyFunction(function_: (player: Player, part: BasePart) => boolean): void;
	/** Fires when a user continues dragging the object after `DragStart` has been initiated. */
	readonly DragContinue: RBXScriptSignal<(playerWhoDragged: Player, cursorRay: Ray, viewFrame: CFrame, vrInputFrame: CFrame | undefined, isModeSwitchKeyDown: boolean) => void>;
	/** Fires when a user stops dragging the object. */
	readonly DragEnd: RBXScriptSignal<(playerWhoDragged: Player) => void>;
	/** Fires when a user starts dragging the object. */
	readonly DragStart: RBXScriptSignal<(playerWhoDragged: Player, cursorRay: Ray, viewFrame: CFrame, hitFrame: CFrame, clickedPart: BasePart | undefined, vrInputFrame: CFrame | undefined, isModeSwitchKeyDown: boolean) => void>;
}
/** A helper object used to create tools that can drag parts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Dragger) @deprecated This class has been deprecated, as it does not work well with `FilteringEnabled`, and should not be used in new work. */
interface Dragger extends Instance {
	readonly _nominal_Dragger: unique symbol;
	/** Rotates the currently dragged part(s) by 90 degrees on the given axis. */
	AxisRotate(axis?: EnumInput<Enum.Axis>): void;
	/** Initializes a dragging action, specifying which parts to use when dragging. */
	MouseDown(mousePart: Instance, pointOnMousePart: Vector3, parts: readonly Instance[]): void;
	/** Tries to move the currently dragged part to the point where MouseRay hits another part. */
	MouseMove(mouseRay: Ray): void;
	/** Stops the current dragging action (made by `Dragger:MouseDown()`). */
	MouseUp(): void;
}
/** A service that centralizes the global dragger settings that Studio's dragging tools read so they move, snap, and highlight objects consistently. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DraggerService) */
interface DraggerService extends Instance {
	readonly _nominal_DraggerService: unique symbol;
	/** Whether a dragged object is re-aligned to the surface it is dropped onto. */
	AlignDraggedObjects: boolean;
	/** Whether rotation drags snap to multiples of `DraggerService.AngleSnapIncrement`. */
	AngleSnapEnabled: boolean;
	/** The angle, in degrees, that rotation drags snap to. */
	AngleSnapIncrement: number;
	/** Whether the hover highlight pulses instead of staying static. */
	AnimateHover: boolean;
	/** Whether draggers prevent a moved object from overlapping other geometry. */
	CollisionsEnabled: boolean;
	/** Whether drag transforms are applied in the object's local space or in world space. */
	DraggerCoordinateSpace: Enum.DraggerCoordinateSpace;
	/** Whether dragging moves objects geometrically or by respecting physical constraints. */
	DraggerMovementMode: Enum.DraggerMovementMode;
	/** The color of the on-screen indicators drawn when a drag snaps to geometry. */
	GeometrySnapColor: Color3;
	/** The frequency, in hertz, at which the hover highlight animates. */
	HoverAnimateFrequency: number;
	/** The thickness of the highlight outline drawn around the object under the cursor. */
	HoverThickness: number;
	/** Whether draggers create surface joints between touching parts when a drag ends. */
	JointsEnabled: boolean;
	/** Whether positional drags snap to a grid of `DraggerService.LinearSnapIncrement`. */
	LinearSnapEnabled: boolean;
	/** The grid size, in studs, that positional drags snap to. */
	LinearSnapIncrement: number;
	/** Whether a highlight is drawn over the object currently under the cursor. */
	ShowHover: boolean;
	/** Whether to show the pivot indicator for a selected object as it's being dragged. */
	ShowPivotIndicator: boolean;
}
/** The base class for classic motor joints. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/DynamicRotate) */
interface DynamicRotate extends JointInstance {
	readonly _nominal_DynamicRotate: unique symbol;
	/** The base angle of the DynamicRotate object, in radians. */
	BaseAngle: number;
}
/** Adds delayed repetitions of a sound with diminishing volume. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/EchoSoundEffect) */
interface EchoSoundEffect extends SoundEffect {
	readonly _nominal_EchoSoundEffect: unique symbol;
	/** The amount of time between echoes. */
	Delay: number;
	/** The output volume of the original sound. */
	DryLevel: number;
	/** The echo decay every time the echo plays. */
	Feedback: number;
	/** The output volume of the echoed effect. */
	WetLevel: number;
}
/** Object which allows for the runtime creation and manipulation of images. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/EditableImage) */
interface EditableImage extends RBXObject {
	readonly _nominal_EditableImage: unique symbol;
	/** Size of the `EditableImage` in pixels. */
	readonly Size: Vector2;
	/** Destroys the image contents and immediately reclaims the memory they use. */
	Destroy(): void;
	/** Draws a circle at the specified point. */
	DrawCircle(center: Vector2, radius: number, color: Color3, transparency?: number, combineType?: EnumInput<Enum.ImageCombineType>, antiAliasing?: EnumInput<Enum.AntiAliasing>, alphaBlendType?: EnumInput<Enum.ImageAlphaType>): void;
	/** Draws another `EditableImage` into this `EditableImage` at the given position. */
	DrawImage(position: Vector2, image: EditableImage, combineType?: EnumInput<Enum.ImageCombineType>, alphaBlendType?: EnumInput<Enum.ImageAlphaType>): void;
	/** Projects another `EditableImage` onto a surface using an `EditableMesh` or prepared `WrapTextureTransfer` and stores the result on this `EditableImage`. */
	DrawImageProjected(projectionSource: EditableMesh | WrapTextureTransfer, projection: ProjectionParams, brushConfig: BrushConfig): void;
	/** Draws an image into this `EditableImage` with transformations including scaling and rotation, placing it at the specified position. */
	DrawImageTransformed(position: Vector2, scale: Vector2, rotation: number, image: EditableImage, options?: DrawImageTransformedOptions): void;
	/** Draws a line between two provided points. */
	DrawLine(p1: Vector2, p2: Vector2, color: Color3, transparency?: number, combineType?: EnumInput<Enum.ImageCombineType>, antiAliasing?: EnumInput<Enum.AntiAliasing>, alphaBlendType?: EnumInput<Enum.ImageAlphaType>): void;
	/** Draws a rectangle of the given size at the given top-left position. */
	DrawRectangle(position: Vector2, size: Vector2, color: Color3, transparency?: number, combineType?: EnumInput<Enum.ImageCombineType>, alphaBlendType?: EnumInput<Enum.ImageAlphaType>): void;
	/** Reads a rectangular region of pixels into a buffer. */
	ReadPixelsBuffer(position: Vector2, size: Vector2): buffer;
	/** Projects pixels from a texture into this `EditableImage` using an `EditableMesh` or prepared `WrapTextureTransfer`. */
	SampleImageProjected(projectionSource: EditableMesh | WrapTextureTransfer, sourceTexture: EditableImage, projectionConfig: ProjectionParams, brushConfig: SampleImageProjectedBrushConfig): void;
	/** Writes a rectangular region of pixels into the image. */
	WritePixelsBuffer(position: Vector2, size: Vector2, buffer: buffer): void;
}
/** Object which allows for the runtime creation and manipulation of meshes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/EditableMesh) */
interface EditableMesh extends RBXObject {
	readonly _nominal_EditableMesh: unique symbol;
	/** Returns `true` if a mesh is fixed-size. */
	readonly FixedSize: boolean;
	/** Adds a new bone and returns a bone ID. */
	AddBone(boneProperties: BoneProperties): number;
	/** Adds a new color to the geometry and returns a color ID. */
	AddColor(color: Color3, alpha: number): number;
	/** Adds a new triangle or quad face to the mesh and returns a face ID. */
	AddFace(...vertexIds: number[]): number;
	/** Adds a new normal to the geometry and returns a normal ID. */
	AddNormal(normal?: Vector3): number;
	/** Adds a new triangle to the mesh and returns a face ID. */
	AddTriangle(vertexId0: number, vertexId1: number, vertexId2: number): number;
	/** Adds a new UV to the geometry and returns a UV ID. */
	AddUV(uv: Vector2): number;
	/** Adds a new vertex to the geometry and returns a vertex ID. */
	AddVertex(p: Vector3): number;
	/** Creates new mesh elements of the given attribute type and returns their IDs. */
	BatchAdd(attr: Enum.MeshAttribute, data: readonly Vector3[] | readonly Vector2[] | readonly (readonly number[])[]): number[];
	BatchAdd(attr: Enum.MeshAttribute, colors: readonly Color3[], alphas: readonly number[]): number[];
	/** Returns the per-corner attribute IDs for each face in a batch. */
	BatchGetFaceAttributes(attr: EnumInput<Enum.MeshAttribute>, faceIds: readonly number[]): number[][];
	/** Returns attribute values for each ID in a batch. */
	BatchGetValues(ids: readonly number[]): LuaTuple<[values: Vector3[] | Vector2[] | Color3[], alphas: number[] | undefined]>;
	/** Returns the attribute IDs associated with each vertex in a batch. */
	BatchGetVertexAttributes(attr: EnumInput<Enum.MeshAttribute>, vertexIds: readonly number[]): number[][];
	/** Returns the attribute ID at each specified corner for a batch of vertex–face pairs. */
	BatchGetVertexFaceAttributes(attr: EnumInput<Enum.MeshAttribute>, vertexIds: readonly number[], faceIds: readonly number[]): number[];
	/** Removes a batch of faces. */
	BatchRemove(faceIds: readonly number[]): void;
	/** Sets the per-corner attribute IDs for each face in a batch. */
	BatchSetFaceAttributes(faceIds: readonly number[], attrIdArrays: readonly (readonly number[])[]): void;
	/** Writes attribute values to a batch of mesh element IDs. */
	BatchSetValues(ids: readonly number[], values: readonly Vector3[] | readonly Vector2[] | readonly Color3[] | readonly number[] | undefined): void;
	/** Sets the attribute at a specific corner for each vertex–face pair in a batch. */
	BatchSetVertexFaceAttributes(vertexIds: readonly number[], faceIds: readonly number[], attrIds: readonly number[]): void;
	/** Clears all of an EditableMesh's geometry. */
	Clear(): void;
	/** Destroys the mesh. */
	Destroy(): void;
	/** Finds the closest point on the mesh's surface. */
	FindClosestPointOnSurface(point: Vector3): LuaTuple<[faceId: number, point: Vector3, barycentric: Vector3, vertexId1: number, vertexId2: number, vertexId3: number]>;
	/** Finds the closest vertex to a specific point in space. */
	FindClosestVertex(toThisPoint: Vector3): number;
	/** Finds all vertices within a specific sphere. */
	FindVerticesWithinSphere(center: Vector3, radius: number): number[];
	/** Returns a list of faces adjacent to a given face. */
	GetAdjacentFaces(faceId: number): number[];
	/** Returns a list of vertices adjacent to a given vertex. */
	GetAdjacentVertices(vertexId: number): number[];
	/** Finds the bone ID of the bone with the given name. */
	GetBoneByName(boneName: string): number;
	/** Returns the initial `CFrame` of the bone in the bind pose of the mesh. */
	GetBoneCFrame(boneId: number): CFrame;
	/** Returns `true` if the bone is virtual. */
	GetBoneIsVirtual(boneId: number): boolean;
	/** Returns the bone name. */
	GetBoneName(boneId: number): string;
	/** Returns the parent bone ID, if any. */
	GetBoneParent(boneId: number): number;
	/** Returns all bones of the mesh. */
	GetBones(): number[];
	/** Returns the center of the mesh's axis-aligned bounding box. */
	GetCenter(): Vector3;
	/** Returns the color for the given color ID. */
	GetColor(colorId: number): Color3 | undefined;
	/** Returns the color alpha (transparency) at the given color ID. */
	GetColorAlpha(colorId: number): number | undefined;
	/** Returns all colors of the mesh. */
	GetColors(): number[];
	/** Returns the face's color IDs for the vertices on the face. */
	GetFaceColors(faceId: number): number[];
	/** Returns the face's normal IDs for the vertices on the face. */
	GetFaceNormals(faceId: number): number[];
	/** Returns the face's UV IDs for the vertices on the face. */
	GetFaceUVs(faceId: number): number[];
	/** Returns the face's vertex IDs. */
	GetFaceVertices(faceId: number): number[];
	/** Returns all faces of the mesh. */
	GetFaces(): number[];
	/** Returns a list of faces that use a given attribute ID. @deprecated This method is deprecated. Do not use it for new work. */
	GetFacesWithAttribute(id: number): number[];
	/** Returns an array of face IDs that use the given color ID. */
	GetFacesWithColor(colorId: number): number[];
	/** Returns an array of face IDs that use the given normal ID. */
	GetFacesWithNormal(normalId: number): number[];
	/** Returns an array of face IDs that use the given UV ID. */
	GetFacesWithUV(uvId: number): number[];
	/** Returns bone IDs and bone `CFrames` for all bones in a specific FACS corrective pose. */
	GetFacsCorrectivePose(actions: readonly Enum.FacsActionUnit[]): LuaTuple<[boneIds: number[], cframes: CFrame[]]>;
	/** Returns all FACS corrective poses that are in use. */
	GetFacsCorrectivePoses(): Enum.FacsActionUnit[][];
	/** Returns bone IDs and bone `CFrames` for all bones in a specific FACS action unit. */
	GetFacsPose(action: EnumInput<Enum.FacsActionUnit>): LuaTuple<[boneIds: number[], cframes: CFrame[]]>;
	/** Returns all FACS action units that have poses defined. */
	GetFacsPoses(): Enum.FacsActionUnit[];
	/** Returns the normal vector for the given normal ID. */
	GetNormal(normalId: number): Vector3 | undefined;
	/** Returns all normals of the mesh. */
	GetNormals(): number[];
	/** Gets the position of a vertex. */
	GetPosition(vertexId: number): Vector3;
	/** Returns the size of the mesh's axis-aligned bounding box. */
	GetSize(): Vector3;
	/** Returns UV coordinates at the given UV ID. */
	GetUV(uvId: number): Vector2 | undefined;
	/** Returns all UVs of the mesh. */
	GetUVs(): number[];
	/** Returns skinning blend weights for each bone that is associated with the vertex. */
	GetVertexBoneWeights(vertexId: number): number[];
	/** Returns all bone IDs that are associated with the vertex for skinning. */
	GetVertexBones(vertexId: number): number[];
	/** Returns the color IDs of the faces attached to the given vertex. */
	GetVertexColors(vertexId: number): number[];
	/** Returns the color ID of a vertex/face pair. */
	GetVertexFaceColor(vertexId: number, faceId: number): number;
	/** Returns the normal ID of a vertex/face pair. */
	GetVertexFaceNormal(vertexId: number, faceId: number): number;
	/** Returns the UV ID of a vertex/face pair. */
	GetVertexFaceUV(vertexId: number, faceId: number): number;
	/** Returns the face IDs of the faces attached to the given vertex. */
	GetVertexFaces(vertexId: number): number[];
	/** Returns the normal IDs of the faces attached to the given vertex. */
	GetVertexNormals(vertexId: number): number[];
	/** Returns the UV IDs of the faces attached to the given vertex. */
	GetVertexUVs(vertexId: number): number[];
	/** Returns all vertices as a list of vertex IDs. */
	GetVertices(): number[];
	/** Returns a list of vertices that use a given attribute ID. @deprecated This method is deprecated. Do not use it for new work. */
	GetVerticesWithAttribute(id: number): number[];
	/** Returns an array of vertex IDs that use the given color ID. */
	GetVerticesWithColor(colorId: number): number[];
	/** Returns an array of vertex IDs that use the given normal ID. */
	GetVerticesWithNormal(normalId: number): number[];
	/** Returns an array of vertex IDs that use the given UV ID. */
	GetVerticesWithUV(uvId: number): number[];
	/** Returns a string describing an ID, useful for debugging purposes. */
	IdDebugString(id: number): string;
	/** Merges vertices that touch together. */
	MergeVertices(mergeTolerance: number): Map<number, number>;
	/** Casts a ray and returns the intersection point, face ID, and barycentric coordinates. */
	RaycastLocal(origin: Vector3, direction: Vector3): LuaTuple<[faceId: number | undefined, point: Vector3 | undefined, barycentric: Vector3 | undefined, vertexId1: number | undefined, vertexId2: number | undefined, vertexId3: number | undefined]>;
	/** Removes a bone using its bone ID. */
	RemoveBone(boneId: number): void;
	/** Removes a face using its face ID. */
	RemoveFace(faceId: number): void;
	/** Removes all unused vertices, normals, UVs, and colors, and returns the removed IDs. */
	RemoveUnused(): number[];
	/** Reset this normal ID to be automatically calculated. */
	ResetNormal(normalId: number): void;
	/** Set the initial `CFrame` for a bone in the mesh's bind pose. */
	SetBoneCFrame(boneId: number, cframe: CFrame): void;
	/** Set whether a bone is virtual. */
	SetBoneIsVirtual(boneId: number, virtual: boolean): void;
	/** Sets the name for a bone. */
	SetBoneName(boneId: number, name: string): void;
	/** Set a parent for a bone. */
	SetBoneParent(boneId: number, parentBoneId: number): void;
	/** Sets the color for a color ID. */
	SetColor(colorId: number, color: Color3): void;
	/** Sets the color alpha (transparency) for a color ID. */
	SetColorAlpha(colorId: number, alpha: number): void;
	/** Sets the face's vertex colors to new color IDs. */
	SetFaceColors(faceId: number, ids: readonly number[]): void;
	/** Sets the face's vertex normals to new normal IDs. */
	SetFaceNormals(faceId: number, ids: readonly number[]): void;
	/** Sets the face's vertex UVs to new UV IDs. */
	SetFaceUVs(faceId: number, ids: readonly number[]): void;
	/** Sets the face's vertices to new vertex IDs. */
	SetFaceVertices(faceId: number, ids: readonly number[]): void;
	/** Set `CFrame` for an individual bone in a specific FACS action unit. */
	SetFacsBonePose(action: EnumInput<Enum.FacsActionUnit>, boneId: number, cframe: CFrame): void;
	/** Set pose for all bones in a specific FACS corrective pose. */
	SetFacsCorrectivePose(actions: readonly Enum.FacsActionUnit[], boneIds: readonly number[], cframes: readonly CFrame[]): void;
	/** Set pose for all bones in a specific FACS action unit. */
	SetFacsPose(action: EnumInput<Enum.FacsActionUnit>, boneIds: readonly number[], cframes: readonly CFrame[]): void;
	/** Set the normal for a normal ID. */
	SetNormal(normalId: number, normal: Vector3): void;
	/** Sets a vertex position in the mesh's local object space. */
	SetPosition(vertexId: number, p: Vector3): void;
	/** Sets UV coordinates for a UV ID. */
	SetUV(uvId: number, uv: Vector2): void;
	/** Sets skinning blend weights for each bone associated with the vertex. */
	SetVertexBoneWeights(vertexId: number, boneWeights: readonly number[]): void;
	/** Assign a list of bones with the vertex for skinning. */
	SetVertexBones(vertexId: number, boneIDs: readonly number[]): void;
	/** Sets the color ID of a vertex/face pair. */
	SetVertexFaceColor(vertexId: number, faceId: number, colorId: number): void;
	/** Sets the normal ID of a vertex/face pair. */
	SetVertexFaceNormal(vertexId: number, faceId: number, normalId: number): void;
	/** Sets the UV ID of a vertex/face pair. */
	SetVertexFaceUV(vertexId: number, faceId: number, uvId: number): void;
	/** Splits all faces on the mesh to be triangles. */
	Triangulate(): void;
}
/** Service providing common encoding, hashing, and compression methods. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/EncodingService) */
interface EncodingService extends Instance {
	readonly _nominal_EncodingService: unique symbol;
	/** Decodes a Base64-encoded buffer into a new buffer containing the original binary data. */
	Base64Decode(input: buffer): buffer;
	/** Encodes binary data from a buffer into Base64 format, returning the result as a new buffer. */
	Base64Encode(input: buffer): buffer;
	/** Compresses binary buffer data using the specified algorithm and compression level. */
	CompressBuffer(input: buffer, algorithm: EnumInput<Enum.CompressionAlgorithm>, compressionLevel?: number): buffer;
	/** Computes a cryptographic hash of a buffer's binary data using the specified algorithm. */
	ComputeBufferHash(input: buffer, algorithm: EnumInput<Enum.HashAlgorithm>): buffer;
	/** Computes a cryptographic hash of a string using the specified algorithm. */
	ComputeStringHash(input: string, algorithm: EnumInput<Enum.HashAlgorithm>): string;
	/** Decompresses binary buffer data that was compressed with the specified algorithm. */
	DecompressBuffer(input: buffer, algorithm: EnumInput<Enum.CompressionAlgorithm>): buffer;
	/** Returns the expected decompressed size of a compressed buffer, or nil if the size is unknown or invalid. */
	GetDecompressedBufferSize(input: buffer, algorithm: EnumInput<Enum.CompressionAlgorithm>): number | undefined;
}
/** Controls the volume of incoming audio across three frequency ranges. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/EqualizerSoundEffect) */
interface EqualizerSoundEffect extends SoundEffect {
	readonly _nominal_EqualizerSoundEffect: unique symbol;
	/** The output volume of frequencies greater than 4000 Hz. */
	HighGain: number;
	/** The output volume of frequencies lower than 400 Hz. */
	LowGain: number;
	/** The output volume of frequencies between 400 and 4000 Hz. */
	MidGain: number;
}
/** Represents a 3D rotation curve through a group of three `FloatCurves`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/EulerRotationCurve) */
interface EulerRotationCurve extends Instance {
	readonly _nominal_EulerRotationCurve: unique symbol;
	/** Euler angles rotation order. */
	RotationOrder: Enum.RotationOrder;
	/** Samples the three `FloatCurves` (`X`, `Y`, `Z`) at the passed `time` argument and returns the result as three Euler angles. */
	GetAnglesAtTime(time: number): [x: number | undefined, y: number | undefined, z: number | undefined];
	/** Samples the `EulerRotationCurve` at a given `time` and returns the corresponding rotation. */
	GetRotationAtTime(time: number): CFrame;
	/** Returns the `FloatCurve` controlling the `X` Euler angle channel. */
	X(): FloatCurve;
	/** Returns the `FloatCurve` controlling the `Y` Euler angle channel. */
	Y(): FloatCurve;
	/** Returns the `FloatCurve` controlling the `Z` Euler angle channel. */
	Z(): FloatCurve;
}
/** Used to customize a player invite prompt. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ExperienceInviteOptions) */
interface ExperienceInviteOptions extends Instance {
	readonly _nominal_ExperienceInviteOptions: unique symbol;
	/** Asset ID that maps to a Notification asset type. */
	InviteMessageId: string;
	/** Roblox `UserId` of the specific friend to invite. */
	InviteUser: number;
	/** Used to set a parameter in `Player:GetJoinData()` when a friend joins from the invite notification. */
	LaunchData: string;
	/** Custom text shown on the invite prompt for the sending player. */
	PromptMessage: string;
}
/** Service containing methods to validate users and prompt them to enable experience notifications. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ExperienceNotificationService) */
interface ExperienceNotificationService extends Instance {
	readonly _nominal_ExperienceNotificationService: unique symbol;
	/** Indicates whether the local player can be prompted to enable notifications. @yields */
	CanPromptOptInAsync(): boolean;
	/** Shows an in-experience prompt for the local player to enable notifications. */
	PromptOptIn(): void;
	/** Fires when the local player closes the prompt. */
	readonly OptInPromptClosed: RBXScriptSignal<() => void>;
}
/** Applies force to `BaseParts` within the explosion's `Explosion.BlastRadius`. Breaks `JointInstances` and `WeldConstraints` between parts and kills `Humanoid` characters not protected by a `ForceField`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Explosion) */
interface Explosion extends Instance {
	readonly _nominal_Explosion: unique symbol;
	/** Used to determine the amount of force applied to `BaseParts` caught in the `Explosion.BlastRadius`. */
	BlastPressure: number;
	/** This property determines the radius of the `Explosion`, in studs. This radius determines the area of effect of the explosion, not the size of the explosion's visuals. */
	BlastRadius: number;
	/** Used to set the proportion of the `Explosion.BlastRadius`, between 0 and 1, within which all joints will be destroyed. Anything outside of this range will only have the `Explosion` force applied to it. */
	DestroyJointRadiusPercent: number;
	/** This property determines how the `Explosion` will interact with `Terrain`. Used to set if explosions will cause damage to the terrain or not. */
	ExplosionType: Enum.ExplosionType;
	/** A multiplier for the transparency of the `Explosion` visual effect that is only visible to the local client. */
	LocalTransparencyModifier: number;
	/** This property is the position of the center of the `Explosion`. It is defined in world-space and not influenced by the `Explosion` parent. */
	Position: Vector3;
	/** Value between 0 and 1 that controls the speed of the particle effect. */
	TimeScale: number;
	/** This property determines whether or not the visual effect of an `Explosion` is shown or not. */
	Visible: boolean;
	/** Fires when the `Explosion` hits a `BasePart` within its `Explosion.BlastRadius`. Returns the part hit along with the distance of the part from `Explosion.Position`. */
	readonly Hit: RBXScriptSignal<(part: BasePart, distance: number) => void>;
}
/** The `FaceControls` object defines a set of properties for controlling the facial expressions of a Dynamic Head. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FaceControls) */
interface FaceControls extends Instance {
	readonly _nominal_FaceControls: unique symbol;
	/** Raises the chin up; moves the lower lip upwards. */
	ChinRaiser: number;
	/** Moves the upper lip when ChinRaiser is engaged and touching the upper lip. */
	ChinRaiserUpperLip: number;
	/** Brings the left and right brows inward together. */
	Corrugator: number;
	/** Moves gaze down. This is a required pose for avatars. */
	EyesLookDown: number;
	/** Moves gaze left. This is a required pose for avatars. */
	EyesLookLeft: number;
	/** Moves gaze right. This is a required pose for avatars. */
	EyesLookRight: number;
	/** Moves gaze up. This is a required pose for avatars. */
	EyesLookUp: number;
	/** Also known as lip tightener; brings the corners of the mouth inward and pressing the lips back against the teeth. */
	FlatPucker: number;
	/** Makes a 'O' shape with the mouth. */
	Funneler: number;
	/** Lowers the jaw downward opening the mouth. This is a required pose for avatars. */
	JawDrop: number;
	/** Moves mouth and jaw to the left (character left). */
	JawLeft: number;
	/** Moves mouth and jaw to the right (character right). */
	JawRight: number;
	/** Lowers the left brow down. */
	LeftBrowLowerer: number;
	/** Puffs up the left cheek. */
	LeftCheekPuff: number;
	/** Squints the left eye. */
	LeftCheekRaiser: number;
	/** Moves the corners of the mouth back in Z. */
	LeftDimpler: number;
	/** Closes the left eyelid. This is a required pose for avatars. */
	LeftEyeClosed: number;
	/** Raises the left eyelid upwards to reveal more of the eye white above the iris. */
	LeftEyeUpperLidRaiser: number;
	/** Raises the interior half of the left brow upwards. */
	LeftInnerBrowRaiser: number;
	/** Lowers the corners of the mouth downwards in a frown. */
	LeftLipCornerDown: number;
	/** Raises the corners of the mouth upwards in a smile. This is a required pose for avatars. */
	LeftLipCornerPuller: number;
	/** Stretches the corners of the mouth apart. This is a required pose for avatars. */
	LeftLipStretcher: number;
	/** Lowers the lower lip down away from the upper lip revealing the lower teeth. This is a required pose for avatars. */
	LeftLowerLipDepressor: number;
	/** Raise the left nostril, pulls the brow down slightly, and wrinkles on the side of the nose. */
	LeftNoseWrinkler: number;
	/** Raises the outer part of the left brow upwards. */
	LeftOuterBrowRaiser: number;
	/** Raises the left upper lip away from the lower lip revealing the upper teeth. This is a required pose for avatars. */
	LeftUpperLipRaiser: number;
	/** Presses the lips together. */
	LipPresser: number;
	/** Brings the lips together relative to JawDrop. This is a required pose for avatars. */
	LipsTogether: number;
	/** Rolls the lower lip up over the teeth. */
	LowerLipSuck: number;
	/** Moves the mouth left. */
	MouthLeft: number;
	/** Moves the mouth right. */
	MouthRight: number;
	/** Makes a kiss-like shape with the mouth. This is a required pose for avatars. */
	Pucker: number;
	/** Lowers the right brow down. */
	RightBrowLowerer: number;
	/** Puffs up the right cheek. */
	RightCheekPuff: number;
	/** Squints the right eye. */
	RightCheekRaiser: number;
	/** Moves the corners of the mouth back in Z. */
	RightDimpler: number;
	/** Closes the right eyelid. This is a required pose for avatars. */
	RightEyeClosed: number;
	/** Raises the right eyelid upwards to reveal more of the eye white above the iris. */
	RightEyeUpperLidRaiser: number;
	/** Raises the interior half of the right brow upwards. */
	RightInnerBrowRaiser: number;
	/** Lowers the corners of the mouth downwards in a frown. */
	RightLipCornerDown: number;
	/** Raises the corners of the mouth upwards in a smile. This is a required pose for avatars. */
	RightLipCornerPuller: number;
	/** Stretches the corners of the mouth apart. This is a required pose for avatars. */
	RightLipStretcher: number;
	/** Lowers the lower lip down away from the upper lip revealing the lower teeth. This is a required pose for avatars. */
	RightLowerLipDepressor: number;
	/** Raises the right nostril, pulls the brow down slightly, and wrinkles on the side of the nose. */
	RightNoseWrinkler: number;
	/** Raises the outer part of the right brow upwards. */
	RightOuterBrowRaiser: number;
	/** Raises the right upper lip away from the lower lip revealing the upper teeth. This is a required pose for avatars. */
	RightUpperLipRaiser: number;
	/** Bends the tongue down. */
	TongueDown: number;
	/** Extends the tip of the tongue out of the mouth. */
	TongueOut: number;
	/** Bends the tongue up. */
	TongueUp: number;
	/** Rolls the upper lip around the teeth. */
	UpperLipSuck: number;
}
/** An abstract class from which the `Decal` and `Texture` classes inherit. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FaceInstance) */
interface FaceInstance extends Instance {
	readonly _nominal_FaceInstance: unique symbol;
	/** Sets which face of the parent `BasePart` the object appears on. */
	Face: Enum.NormalId;
}
/** The base class for the legacy motor system. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Feature) */
interface Feature extends Instance {
	readonly _nominal_Feature: unique symbol;
	/** Sets what side of the Parent the object is on. */
	FaceId: Enum.NormalId;
	/** Controls how the Feature is positioned on it's parent's surface, in correspondence to the Feature's `Feature.LeftRight` and `Feature.TopBottom` properties. */
	InOut: Enum.InOut;
	/** Controls whether the feature is shifted to the left, center, or right on the surface. */
	LeftRight: Enum.LeftRight;
	/** Controls whether the feature is shifted to the top, center, or bottom on the surface. */
	TopBottom: Enum.TopBottom;
}
/** An asset loaded from a file on disk. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/File) */
interface File extends Instance {
	readonly _nominal_File: unique symbol;
}
/** The FileMesh object applies a mesh to a `BasePart` when parented to it. Its properties are inherited by the `SpecialMesh` object. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FileMesh) */
interface FileMesh extends DataModelMesh {
	readonly _nominal_FileMesh: unique symbol;
	/** The mesh content applied to the parent `BasePart`, supporting asset URIs and `EditableMesh` objects. */
	MeshContent: Content;
	/** The MeshId is the content ID of the mesh that is to be displayed. */
	MeshId: string;
	/** The texture content applied to the mesh, supporting asset URIs and `EditableImage` objects. */
	TextureContent: Content;
	/** The TextureId is the content ID of the texture that is to be applied to the mesh. */
	TextureId: string;
}
/** A preconfigured particle emitter with the visual aesthetic of fire. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Fire) */
interface Fire extends Instance {
	readonly _nominal_Fire: unique symbol;
	/** Determines the color of the primary (outer) flame particles. */
	Color: Color3;
	/** Determines whether flame particles are emit. */
	Enabled: boolean;
	/** Determines the velocity at which particles are emit. */
	Heat: number;
	/** A multiplier for the `Fire` object's transparency that is only visible to the local client. */
	LocalTransparencyModifier: number;
	/** Determines the color of the of the secondary (inner) flame particles. */
	SecondaryColor: Color3;
	/** Determines the size of the flame particles. */
	Size: number;
	/** Controls the speed of the particle effect. */
	TimeScale: number;
	/** @deprecated This property is a deprecated variant of `Fire.Size` which should be used instead. */
	size: number;
}
/** The Flag object helps you make 'capture the flag' style games. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Flag) @deprecated The `Flag` and `FlagStand` objects were created to allow developers to make 'capture the flag' style games quickly. However they have been deprecated and developers are advised to design their own systems which will be more flexible and reliable. */
interface Flag extends Tool {
	readonly _nominal_Flag: unique symbol;
	/** The `Team` this flag is for. Corresponds with the TeamColors in the `Teams` service. @deprecated This property was a part of the now deprecated `Flag` service. It should not be used in new work. */
	TeamColor: BrickColor;
}
/** The FlagStand object helps you make 'capture the flag' style games. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FlagStand) @deprecated The FlagStand and Flag are deprecated objects that were used to make 'capture the flag' style games. Developers are advised to design their own systems which will be more flexible and reliable. */
interface FlagStand extends Part {
	readonly _nominal_FlagStand: unique symbol;
	/** The Team that owns the `FlagStand`. Corresponds with the TeamColors in the `Teams` service. @deprecated This property was a part of the now deprecated `Flag` service. It should not be used in new work. */
	TeamColor: BrickColor;
	/** Fires when a player bearing an opposing flag, and having the same `Player.TeamColor` as the stand, touches the `FlagStand`. @deprecated This event was a part of the now deprecated `Flag` service. It should not be used in new work. */
	readonly FlagCaptured: RBXScriptSignal<(player: Player) => void>;
}
/** An internal service responsible for handling the now deprecated `FlagStand` and `Flag` objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FlagStandService) @deprecated This internal service was once responsible for handling the now deprecated `FlagStand` and `Flag` objects, and is now deprecated. */
interface FlagStandService extends Instance {
	readonly _nominal_FlagStandService: unique symbol;
}
/** Creates a sweeping or swooshing effect on a sound. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FlangeSoundEffect) */
interface FlangeSoundEffect extends SoundEffect {
	readonly _nominal_FlangeSoundEffect: unique symbol;
	/** The intensity of the effect. */
	Depth: number;
	/** Percentage of the original sound that will be applied to the filter. */
	Mix: number;
	/** The frequency that the effect oscillates at. */
	Rate: number;
}
/** A sorted list of time-value pairs that define a curve. Used to animate a single numerical value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FloatCurve) */
interface FloatCurve extends Instance {
	readonly _nominal_FloatCurve: unique symbol;
	/** Number of keys in the float curve. */
	readonly Length: number;
	/** Returns a copy of a key at a given index. */
	GetKeyAtIndex(index: number): FloatCurveKey;
	/** Returns the index of the last and first key of a period of time. */
	GetKeyIndicesAtTime(time: number): [before: number, after: number];
	/** Returns a copy of all the keys in the FloatCurve as a Luau array of `FloatCurveKeys`. */
	GetKeys(): FloatCurveKey[];
	/** Samples the float curve at a given time passed as argument. */
	GetValueAtTime(time: number): number | undefined;
	/** Adds the key passed as an argument to this curve. If a key at the same time is found, it will be replaced. */
	InsertKey(key: FloatCurveKey): [added: boolean, index: number];
	/** Removes a given number of keys starting from a given index. */
	RemoveKeyAtIndex(startingIndex: number, count?: number): number;
	/** Resets this curve's keys using the `FloatCurveKey` array passed as an argument. */
	SetKeys(keys: readonly FloatCurveKey[]): number;
}
/** A FloorWire attempts to make a wire from two of its properties: `FloorWire.From` and `FloorWire.From`, which both need to be set to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FloorWire) @deprecated The FloorWire object has been deprecated and should not be used in new work. */
interface FloorWire extends GuiBase3d {
	readonly _nominal_FloorWire: unique symbol;
	/** A decimal number between 0 and 1, through which you can control how far all of the decals are along the wire. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	CycleOffset: number;
	/** The object that the FloorWire travels from. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	From: BasePart | undefined;
	/** The number of studs between each FloorWire segment. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	StudsBetweenTextures: number;
	/** Sets the texture to be displayed on the FloorWire. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	Texture: string;
	/** Sets the size of the texture used with the FloorWire. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	TextureSize: Vector2;
	/** The object that the FloorWire travels to. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	To: BasePart | undefined;
	/** The speed that the textures flow along the wire. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	Velocity: number;
	/** The radius of the wire. @deprecated The FloorWire object has been deprecated and should not be used in new work. */
	WireRadius: number;
}
/** A `SensorBase` that outputs `Force`, `Torque` and `CenterOfPressure`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FluidForceSensor) */
interface FluidForceSensor extends SensorBase {
	readonly _nominal_FluidForceSensor: unique symbol;
	/** Assembly center of pressure offset from its center of mass in world coordinates. */
	readonly CenterOfPressure: Vector3;
	/** Assembly fluid force in world coordinates. */
	readonly Force: Vector3;
	/** Assembly fluid torque in world coordinates. */
	readonly Torque: Vector3;
	/** Asynchronously computes force, torque, and center of pressure for the parent part of a sensor given provided inputs. @yields */
	EvaluateAsync(linearVelocity: Vector3, angularVelocity: Vector3, cframe: CFrame): LuaTuple<[force: Vector3, torque: Vector3, centerOfPressure: Vector3]>;
}
/** A simple container used to hold and organize Roblox instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Folder) */
interface Folder extends Instance {
	readonly _nominal_Folder: unique symbol;
}
/** Protects a `Humanoid` from taking damage dealt through the `Humanoid:TakeDamage()` method and protects `BaseParts` from having their joints broken due to an `Explosion`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ForceField) */
interface ForceField extends Instance {
	readonly _nominal_ForceField: unique symbol;
	/** Determines whether or not the `ForceField` particle effect is visible. */
	Visible: boolean;
}
/** The FormFactorPart class is an abstract class. It inherits from the BasePart class and adds the FormFactor property to classes that inherit from it. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FormFactorPart) @deprecated This class has been deprecated along with the `FormFactorPart.FormFactor` property. */
interface FormFactorPart extends BasePart {
	readonly _nominal_FormFactorPart: unique symbol;
	/** @deprecated This property has been deprecated and should not be used in new work. */
	FormFactor: Enum.FormFactor;
	/** @deprecated This property has been deprecated and should not be used in new work. */
	formFactor: Enum.FormFactor;
}
/** A `GuiObject` that renders as a plain rectangle, generally used as a container. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Frame) */
interface Frame extends GuiObject {
	readonly _nominal_Frame: unique symbol;
	/** Sets what the frame looks like from a selection of pre-determined styles. */
	Style: Enum.FrameStyle;
}
/** A special version of `Pages` that contains information about a player's friends. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FriendPages) */
interface FriendPages extends Pages<FriendInfo> {
	readonly _nominal_FriendPages: unique symbol;
}
/** An internal service which is used to send, cancel, accept and decline friend requests in-game. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FriendService) */
interface FriendService extends Instance {
	readonly _nominal_FriendService: unique symbol;
}
/** Deprecated container for automated test scripts; use `TestService` instead. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/FunctionalTest) @deprecated FunctionalTest has been deprecated, developers are advised to use `TestService` instead. */
interface FunctionalTest extends Instance {
	readonly _nominal_FunctionalTest: unique symbol;
	/** The description of the FunctionalTest. @deprecated FunctionalTest has been deprecated, developers are advised to use `TestService` instead. */
	Description: string;
	/** Prints a red failure message to the output and signals test completion. @deprecated FunctionalTest has been deprecated, developers are advised to use `TestService` instead. */
	Error(message: string): void;
	/** Prints a red message to the output, prefixed by _"TestService: "_. @deprecated FunctionalTest has been deprecated, developers are advised to use `TestService` instead. */
	Failed(message: string): void;
	/** Records a successful test result and signals test completion. @deprecated FunctionalTest has been deprecated, developers are advised to use `TestService` instead. */
	Pass(message: string): void;
	/** Records a successful test result and signals test completion. @deprecated FunctionalTest has been deprecated, developers are advised to use `TestService` instead. */
	Passed(message: string): void;
	/** Prints if a condition is true, otherwise prints a warning. @deprecated FunctionalTest has been deprecated, developers are advised to use `TestService` instead. */
	Warn(message: string): void;
}
/** A service associated with the legacy game pass system. Use `MarketplaceService` for all new work. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GamePassService) */
interface GamePassService extends Instance {
	readonly _nominal_GamePassService: unique symbol;
	/** Returns `true` if the `Player` has the specified legacy game pass. Does not work with new game passes. @yields @deprecated */
	PlayerHasPass(player: Player, gamePassId: number): boolean;
}
/** A container for miscellaneous in-game options. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GameSettings) */
interface GameSettings extends Instance {
	readonly _nominal_GameSettings: unique symbol;
}
/** The GamepadService is internally responsible for handling inputs from various controllers, such as Xbox One or PlayStation DualShock controllers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GamepadService) */
interface GamepadService extends Instance {
	readonly _nominal_GamepadService: unique symbol;
	/** The state of the gamepad virtual cursor. */
	readonly GamepadCursorEnabled: boolean;
	/** Disables the gamepad cursor, if currently enabled. */
	DisableGamepadCursor(): void;
	/** Enables the gamepad cursor or updates its position. */
	EnableGamepadCursor(guiObject?: GuiObject): void;
}
/** A container that stores `ProceduralModel` generation results. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GeneratedFolder) */
interface GeneratedFolder extends Folder {
	readonly _nominal_GeneratedFolder: unique symbol;
	/** Specifies which part within the `GeneratedFolder` should be set as the `PrimaryPart` of the `ProceduralModel`. */
	SetPrimaryPart(part: BasePart): void;
}
/** Service that allows developers to generate 3D objects from text prompts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GenerationService) */
interface GenerationService extends Instance {
	readonly _nominal_GenerationService: unique symbol;
	/** Starts the generation of a new 3D mesh from a text prompt and returns unique IDs used to track and retrieve the result. @yields @deprecated This method is scheduled for future deprecation. Explore `GenerateModelAsync()` as a newer method. */
	GenerateMeshAsync(inputs: GenerateMeshInputs, player: Player, options: GenerateMeshOptions, intermediateResultCallback?: (intermediateType: Enum.IntermediateMeshGenerationResult, generationId: string, contextId: string) => void): LuaTuple<[generationId: string, contextId: string]>;
	/** Enables generation of multi-mesh geometries according to provided `inputs` and a `schema`. @yields */
	GenerateModelAsync(inputs: GenerateModelInputs, schema: GenerateModelSchema, options?: object): LuaTuple<[model: Model, metadata: GenerationMetadata]>;
	/** Returns the user's generation balance as JSON text. @yields */
	GetGenerationBalanceAsync(): string;
	/** Returns registry details for models, optionally for a given input, as JSON text. @yields */
	GetGenerationDetailsAsync(modelIds: readonly string[], input?: ReadonlyMap<string, unknown> | Record<string, unknown>): string;
	/** Returns a registry model's input and output JSON schemas, as JSON text. @yields */
	GetGenerationModelSchemaAsync(modelId: string): string;
	/** Reports a model generation job's status, by job id or idempotency key. */
	GetModelGenerationStatus(jobIdOrKey: string): ModelGenerationStatus;
	/** Lists the models the generation registry offers, as JSON text. @yields */
	ListGenerationModelsAsync(query: ListGenerationModelsQuery): string;
	/** Retrieves and loads a mesh generated by `GenerationService:GenerateMeshAsync()` using the provided `generationId`. @yields */
	LoadGeneratedMeshAsync(generationId: string): MeshPart;
	/** Loads a completed model generation job's result, publishing it first when needed. @yields */
	LoadModelGenerationResultAsync(jobIdOrKey: string): Instance;
	/** Segments an existing `MeshPart` into multiple named parts according to a provided schema, returning a `Model` organized by the schema groups. @yields */
	SegmentMeshAsync(meshPart: MeshPart, schema: GenerateModelSchema, options?: object): LuaTuple<[model: Model, metadata: GenerationMetadata]>;
	/** Starts a model generation job on a gateway model that can be polled and loaded later. @yields */
	StartModelGenerationAsync(request: ModelGenerationRequest): string;
}
/** The abstract class for settings database classes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GenericSettings) */
interface GenericSettings<T = Services> extends ServiceProvider<T> {
	readonly _nominal_GenericSettings: unique symbol;
}
/** An internal Roblox service which cannot be used by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Geometry) */
interface Geometry extends Instance {
	readonly _nominal_Geometry: unique symbol;
}
/** Service containing geometric operations. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GeometryService) */
interface GeometryService extends Instance {
	readonly _nominal_GeometryService: unique symbol;
	/** Returns a table of `Constraints` and `Attachments` which you may choose to preserve, along with their respective parents. */
	CalculateConstraintsToPreserve(source: Instance, destination: readonly BasePart[], options?: CalculateConstraintsToPreserveConfig): ConstraintRecommendation[];
	/** Breaks a `BasePart` into multiple `MeshPart` instances, according to the pattern of points passed in, by using voronoi decomposition. @yields */
	FragmentAsync(part: BasePart, sites: readonly (Vector3 | readonly Vector3[])[], options?: GeometryServiceAsyncMethodConfig): FragmentPiece[];
	/** Provides an array of positions which can easily be passed into `FragmentAsync` to perform simple types of destruction. */
	GenerateFragmentSites(part: BasePart, options?: GenerateFragmentSitesOptions): (Vector3 | Vector3[])[];
	/** Creates one or more `PartOperations` or `MeshParts` from the intersecting geometry of multiple parts. @yields */
	IntersectAsync(part: Instance, parts: readonly BasePart[], options?: GeometryServiceAsyncMethodConfig): (PartOperation | MeshPart)[];
	/** Splits each `PartOperation` or `MeshPart` into one part per disconnected solid region. @yields */
	SplitApartAsync(parts: readonly (PartOperation | MeshPart)[], options?: SplitApartConfig): SplitApartPiece[];
	/** Creates one or more `PartOperations` or `MeshParts` from one part minus the space occupied by other parts. @yields */
	SubtractAsync(part: Instance, parts: readonly BasePart[], options?: GeometryServiceAsyncMethodConfig): (PartOperation | MeshPart)[];
	/** Creates a `MeshPart` which has the shape of the input part stretched/dragged through the given set of `CFrame` positions. @yields */
	SweepPartAsync(part: BasePart, cframes: readonly CFrame[], options?: SolidFidelityConfig): MeshPart;
	/** Creates one or more `PartOperations` or `MeshParts` from one part plus the space occupied by other parts. @yields */
	UnionAsync(part: Instance, parts: readonly BasePart[], options?: GeometryServiceAsyncMethodConfig): (PartOperation | MeshPart)[];
}
/** Use with `TextService:GetTextBoundsAsync()` to measure the size of text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GetTextBoundsParams) */
interface GetTextBoundsParams extends Instance {
	readonly _nominal_GetTextBoundsParams: unique symbol;
	/** The `Font` of the text being measured. */
	Font: Font;
	/** Determines whether the measured text is interpreted using rich text markup. */
	RichText: boolean;
	/** The size of the text being measured. */
	Size: number;
	/** The text being measured. */
	Text: string;
	/** The width of the container for line breaking. */
	Width: number;
}
/** An object that exposes methods to access a single data store. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GlobalDataStore) */
interface GlobalDataStore extends Instance {
	readonly _nominal_GlobalDataStore: unique symbol;
	/** Returns the values of multiple keys from the data store in a single request. @yields */
	BatchGetAsync(keys: readonly string[], options?: BatchDataStoreGetOptions): Map<string, BatchGetEntry>;
	/** Returns the value of a key in a specified data store and a `DataStoreKeyInfo` instance. @yields */
	GetAsync<T = unknown>(key: string, options?: DataStoreGetOptions): LuaTuple<[value: T | undefined, keyInfo: DataStoreKeyInfo | undefined]>;
	/** Increments the value of a key by the provided amount (both must be integers). @yields */
	IncrementAsync(key: string, delta?: number, userIds?: readonly number[], options?: DataStoreIncrementOptions): number;
	/** Sets a callback function to be executed any time the value associated with a key is changed. @deprecated This function has been deprecated and should not be used in new work. You can use the `Cross Server Messaging Service` to publish and subscribe to topics to receive near real-time updates, completely replacing the need for this function. */
	OnUpdate(key: string, callback: (value: unknown) => void): RBXScriptConnection;
	/** Removes the specified key while also retaining an accessible version. @yields */
	RemoveAsync<T = unknown>(key: string): LuaTuple<[value: T | undefined, keyInfo: DataStoreKeyInfo | undefined]>;
	/** Sets the value of the data store for the given key. @yields */
	SetAsync(key: string, value: unknown, userIds?: readonly number[], options?: DataStoreSetOptions): string;
	/** Updates a key's value with a new value from the specified callback function. @yields */
	UpdateAsync<Old = unknown, New = Old>(key: string, transformFunction: (value: Old | undefined, keyInfo: DataStoreKeyInfo | undefined) => LuaTuple<[newValue: New | undefined]> | LuaTuple<[newValue: New | undefined, userIds: readonly number[] | undefined]> | LuaTuple<[newValue: New | undefined, userIds: readonly number[] | undefined, metadata: object | undefined]>): LuaTuple<[value: New | undefined, keyInfo: DataStoreKeyInfo | undefined]>;
	UpdateAsync<Old = unknown, New = Old>(key: string, transformFunction: (value: Old | undefined, keyInfo: DataStoreKeyInfo | undefined) => New | undefined): LuaTuple<[value: New | undefined, keyInfo: DataStoreKeyInfo | undefined]>;
}
/** Collection of menu settings for Roblox Studio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GlobalSettings) */
interface GlobalSettings extends GenericSettings {
	readonly _nominal_GlobalSettings: unique symbol;
	readonly Studio: Studio;
	/** Returns the value of an FFlag if it exists. */
	GetFFlag(name: string): boolean;
	/** Returns the value of an FVariable, if it exists. */
	GetFVariable(name: string): string;
}
/** Glue is a type of joint that can break when enough force is applied. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Glue) @deprecated This joint type has been deprecated and should not be used in new work. */
interface Glue extends JointInstance {
	readonly _nominal_Glue: unique symbol;
	/** Determines the face of a `Glue`. */
	F0: Vector3;
	/** Determines the face of a `Glue`. */
	F1: Vector3;
	/** Determines the face of a `Glue`. */
	F2: Vector3;
	/** Determines the face of a `Glue`. */
	F3: Vector3;
}
/** The `ControllerBase` that moves a `ControllerManager` character while it is walking or standing on the ground. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GroundController) */
interface GroundController extends ControllerBase {
	readonly _nominal_GroundController: unique symbol;
	/** Estimated time taken to reach the desired speed. */
	AccelerationTime: number;
	/** The maximum torque used to keep the `ControllerManager.RootPart` aligned upright. */
	BalanceMaxTorque: number;
	/** The maximum angular speed used to align the `ControllerManager.RootPart` upright. */
	BalanceSpeed: number;
	/** Estimated time taken to reach a complete stop from full speed. */
	DecelerationTime: number;
	/** The coefficient of friction of the character on the ground. */
	Friction: number;
	/** Amount the character's friction is weighed against the ground friction. */
	FrictionWeight: number;
	/** The target distance above the ground to keep the `ControllerManager.RootPart` at. */
	GroundOffset: number;
	/** The value multiplied by the `ControllerManager.BaseTurnSpeed`. */
	TurnSpeedFactor: number;
}
/** GroupService is a service that allows developers to fetch information about a Roblox group from within a game. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GroupService) */
interface GroupService extends Instance {
	readonly _nominal_GroupService: unique symbol;
	/** Returns a `StandardPages` object including information on all of the specified group's allies. @yields */
	GetAlliesAsync(groupId: number): StandardPages<GroupInfo>;
	/** Returns a `StandardPages` object including information on all of the specified group's enemies. @yields */
	GetEnemiesAsync(groupId: number): StandardPages<GroupInfo>;
	/** Returns a table containing information about the given group. @yields */
	GetGroupInfoAsync(groupId: number): GroupInfo;
	/** Returns a list of tables containing information on all of the groups a given player is a member of. @yields */
	GetGroupsAsync(userId: User | number): GetGroupsAsyncResult[];
	/** Returns all roles held by the specified user in the specified group, supporting multi-role group membership. @yields */
	GetRolesInGroupAsync(userId: User | number, groupId: number): RolesInGroup;
	/** Prompts the local `Player` to join a specified Roblox group via a native modal. @yields */
	PromptJoinAsync(groupId: number): Enum.GroupMembershipStatus;
}
/** GuiBase is an abstract class which most graphical user interface objects inherit from. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiBase) */
interface GuiBase extends Instance {
	readonly _nominal_GuiBase: unique symbol;
}
/** An abstract class inherited by 2D `GuiObjects`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiBase2d) */
interface GuiBase2d extends GuiBase {
	readonly _nominal_GuiBase2d: unique symbol;
	/** Describes the actual screen position of a `GuiBase2d` element, in pixels. */
	readonly AbsolutePosition: Vector2;
	/** Describes the actual screen rotation of a `GuiBase2d` element, in degrees. */
	readonly AbsoluteRotation: number;
	/** Describes the actual screen size of a `GuiBase2d` element, in pixels. */
	readonly AbsoluteSize: Vector2;
	/** When set to `true`, localization will be applied to this `GuiBase2d` and its descendants. */
	AutoLocalize: boolean;
	/** Automatically set to true when a localization table's `LocalizationTable.Root` targets this object, or an ancestor of this object. @deprecated This item is deprecated. Do not use it for new work. */
	Localize: boolean;
	/** A reference to a `LocalizationTable` to be used to apply automated localization to this `GuiBase2d` and its descendants. */
	RootLocalizationTable: LocalizationTable | undefined;
	/** Customizes gamepad selection behavior in the down direction. */
	SelectionBehaviorDown: Enum.SelectionBehavior;
	/** Customizes gamepad selection behavior in the left direction. */
	SelectionBehaviorLeft: Enum.SelectionBehavior;
	/** Customizes gamepad selection behavior in the right direction. */
	SelectionBehaviorRight: Enum.SelectionBehavior;
	/** Customizes gamepad selection behavior in the up direction. */
	SelectionBehaviorUp: Enum.SelectionBehavior;
	/** Allows customization of gamepad selection movement. */
	SelectionGroup: boolean;
	/** Fires when the gamepad selection moves to, leaves, or changes within the connected `GuiBase2d` or any descendant `GuiObjects`. */
	readonly SelectionChanged: RBXScriptSignal<(amISelected: boolean, previousSelection: GuiObject | undefined, newSelection: GuiObject | undefined) => void>;
}
/** An abstract class for 3D GUI elements that are rendered in the world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiBase3d) */
interface GuiBase3d extends GuiBase {
	readonly _nominal_GuiBase3d: unique symbol;
	/** Sets the color of a GUI object. @deprecated This property has been deprecated in favor of `GuiBase3d.Color3`, which allows for greater color customization and should be used in new work instead. */
	Color: BrickColor;
	/** Sets the color of this `GuiBase3d` object. */
	Color3: Color3;
	/** Sets the transparency of this `GuiBase3d` object. */
	Transparency: number;
	/** Determines whether this `GuiBase3d` object and its descendants will be displayed. */
	Visible: boolean;
}
/** An abstract class for interactive 2D user interface elements. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiButton) */
interface GuiButton extends GuiObject {
	readonly _nominal_GuiButton: unique symbol;
	/** Determines whether the button automatically changes color when the mouse hovers over or clicks on it. */
	AutoButtonColor: boolean;
	/** A `HapticEffect` instance that will play when the `GuiButton` is being hovered. */
	HoverHapticEffect: HapticEffect | undefined;
	/** If `true` while the GUI element is visible, the mouse will not be locked unless the right mouse button is down. */
	Modal: boolean;
	/** A `HapticEffect` instance that will play when the `GuiButton` is being pressed. */
	PressHapticEffect: HapticEffect | undefined;
	/** A boolean property which indicates whether the object has been selected. */
	Selected: boolean;
	/** Sets the style of the `GuiButton` based on a list of pre-determined styles. */
	Style: Enum.ButtonStyle;
	/** Fires when the button is activated. */
	readonly Activated: RBXScriptSignal<(inputObject: InputObject, clickCount: number) => void>;
	/** Fires when the user's mouse fully left clicks the `GuiButton`. */
	readonly MouseButton1Click: RBXScriptSignal<() => void>;
	/** Fires when the user presses their left mouse button down on the `GuiButton`. */
	readonly MouseButton1Down: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires when the user releases their left mouse button off of the `GuiButton`. */
	readonly MouseButton1Up: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires when the user's mouse fully right clicks the `GuiButton`. */
	readonly MouseButton2Click: RBXScriptSignal<() => void>;
	/** Fires when the user presses their right mouse button down on the `GuiButton`. */
	readonly MouseButton2Down: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires when the user releases their right mouse button off of the `GuiButton`. */
	readonly MouseButton2Up: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires when the button's "secondary" input is activated. */
	readonly SecondaryActivated: RBXScriptSignal<(inputObject: InputObject) => void>;
}
/** An abstract class for non-interactive 2D user interface elements. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiLabel) */
interface GuiLabel extends GuiObject {
	readonly _nominal_GuiLabel: unique symbol;
}
/** The original name of the `ScreenGui`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiMain) @deprecated This deprecated class is the original name of the `ScreenGui`. It functions identically to the ScreenGui, and should not be used. */
interface GuiMain extends ScreenGui {
	readonly _nominal_GuiMain: unique symbol;
}
/** An abstract class for all 2D user interface objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiObject) */
interface GuiObject extends GuiBase2d {
	readonly _nominal_GuiObject: unique symbol;
	/** Determines whether this UI element sinks input. */
	Active: boolean;
	/** Determines the origin point of a `GuiObject`, relative to its absolute size. */
	AnchorPoint: Vector2;
	/** Determines whether resizing occurs based on child content. */
	AutomaticSize: Enum.AutomaticSize;
	/** Determines the color of the `GuiObject` background. @deprecated This property is deprecated in favor of the `Color3` property `GuiObject.BackgroundColor3`, which should be used in new work instead. */
	BackgroundColor: BrickColor;
	/** Determines the `GuiObject` background color. */
	BackgroundColor3: Color3;
	/** Determines the transparency of the `GuiObject` background and border. */
	BackgroundTransparency: number;
	/** Determines the color of the `GuiObject` border. @deprecated This property is deprecated in favor of the `Color3` property BorderColor3, which should be used in new work instead. */
	BorderColor: BrickColor;
	/** Determines the color of the `GuiObject` border. */
	BorderColor3: Color3;
	/** Determines in what manner the `GuiObject` border is laid out relative to its dimensions. */
	BorderMode: Enum.BorderMode;
	/** Determines the pixel width of the `GuiObject` border. */
	BorderSizePixel: number;
	/** Determines if descendant `GuiObjects` outside of the bounds of a parent GUI element should render. */
	ClipsDescendants: boolean;
	/** Determines whether a `GuiObject` (and its descendants) can be dragged around the screen. @deprecated This property is deprecated. Use `UIDragDetector` instead, as it supports more input types and can be better customized. */
	Draggable: boolean;
	/** Determines whether the player's mouse is being actively pressed on the `GuiObject` or not. */
	readonly GuiState: Enum.GuiState;
	/** Controls whether, and how, the `GuiObject` sinks input that occurs over it. */
	InputSink: Enum.InputSink;
	/** Determines whether the `GuiButton` can be interacted with or not, or if the `GuiState` of the `GuiObject` is changing or not. */
	Interactable: boolean;
	/** Controls the sort order of the `GuiObject` when used with a `UIGridStyleLayout`. */
	LayoutOrder: number;
	/** Sets the `GuiObject` which will be selected when the gamepad selector is moved downward. */
	NextSelectionDown: GuiObject | undefined;
	/** Sets the `GuiObject` which will be selected when the gamepad selector is moved to the left. */
	NextSelectionLeft: GuiObject | undefined;
	/** Sets the `GuiObject` which will be selected when the gamepad selector is moved to the right. */
	NextSelectionRight: GuiObject | undefined;
	/** Sets the `GuiObject` which will be selected when the gamepad selector is moved upward. */
	NextSelectionUp: GuiObject | undefined;
	/** Determines the pixel and scalar position of the `GuiObject`. */
	Position: UDim2;
	/** Determines the number of degrees by which the `GuiObject` is rotated. */
	Rotation: number;
	/** Determine whether the `GuiObject` can be selected by a gamepad. */
	Selectable: boolean;
	/** Overrides the default selection adornment used for gamepads. */
	SelectionImageObject: GuiObject | undefined;
	/** The order of `GuiObjects` selected by the gamepad UI selection. */
	SelectionOrder: number;
	/** Determines the pixel and scalar size of the `GuiObject`. */
	Size: UDim2;
	/** Sets the `Size` axes that the `GuiObject` will be based on, relative to the size of its parent. */
	SizeConstraint: Enum.SizeConstraint;
	/** A mixed property of `BackgroundTransparency` and `TextTransparency`. @deprecated This property is deprecated and indexing it will return `BackgroundTransparency`. */
	Transparency: number;
	/** Determines whether the `GuiObject` and its descendants will be rendered. */
	Visible: boolean;
	/** Determines the order in which a `GuiObject` renders relative to others. */
	ZIndex: number;
	/** Smoothly moves a GUI to a new `UDim2`. @deprecated This function is deprecated in favor of using `TweenService`, which allows for better customization using an object-oriented and event-based approach. */
	TweenPosition(endPosition: UDim2, easingDirection?: EnumInput<Enum.EasingDirection>, easingStyle?: EnumInput<Enum.EasingStyle>, time?: number, override?: boolean, callback?: (status: Enum.TweenStatus) => void): boolean;
	/** Smoothly resizes a `GuiObject` to a new `UDim2`. @deprecated This function is deprecated in favor of using `TweenService`, which allows for better customization using an object-oriented and event-based approach. */
	TweenSize(endSize: UDim2, easingDirection?: EnumInput<Enum.EasingDirection>, easingStyle?: EnumInput<Enum.EasingStyle>, time?: number, override?: boolean, callback?: (status: Enum.TweenStatus) => void): boolean;
	/** Smoothly moves a GUI to a new size and position. @deprecated This function is deprecated in favor of using `TweenService`, which allows for better customization using an object-oriented and event-based approach. */
	TweenSizeAndPosition(endSize: UDim2, endPosition: UDim2, easingDirection?: EnumInput<Enum.EasingDirection>, easingStyle?: EnumInput<Enum.EasingStyle>, time?: number, override?: boolean, callback?: (status: Enum.TweenStatus) => void): boolean;
	/** Fired when a player begins dragging the object. @deprecated This property is deprecated. Use `UIDragDetector` instead, as it supports more input types and can be better customized. */
	readonly DragBegin: RBXScriptSignal<(initialPosition: UDim2) => void>;
	/** Fired when a player stops dragging the object. @deprecated This property is deprecated. Use `UIDragDetector` instead, as it supports more input types and can be better customized. */
	readonly DragStopped: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fired when a user begins interacting via a Human-Computer Interface device (Mouse button down, touch begin, keyboard button down, etc). */
	readonly InputBegan: RBXScriptSignal<(input: InputObject) => void>;
	/** Fired when a user changes how they're interacting via a Human-Computer Interface device (Mouse button down, touch begin, keyboard button down, etc). */
	readonly InputChanged: RBXScriptSignal<(input: InputObject) => void>;
	/** Fired when a user stops interacting via a Human-Computer Interface device (Mouse button down, touch begin, keyboard button down, etc). */
	readonly InputEnded: RBXScriptSignal<(input: InputObject) => void>;
	/** Fires when a user moves their mouse into a GUI element. */
	readonly MouseEnter: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires when a user moves their mouse out of a GUI element. */
	readonly MouseLeave: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires whenever a user moves their mouse while it is inside a GUI element. */
	readonly MouseMoved: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires when a user scrolls their mouse wheel back when the mouse is over a GUI element. */
	readonly MouseWheelBackward: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fires when a user scrolls their mouse wheel forward when the mouse is over a GUI element. */
	readonly MouseWheelForward: RBXScriptSignal<(x: number, y: number) => void>;
	/** Fired when the GuiObject is being focused on with the Gamepad selector. */
	readonly SelectionGained: RBXScriptSignal<(inputDirection: Enum.GuiNavigationDirection) => void>;
	/** Fired when the Gamepad selector stops focusing on the GuiObject. */
	readonly SelectionLost: RBXScriptSignal<(inputDirection: Enum.GuiNavigationDirection) => void>;
	/** Fires when the player starts, continues and stops long-pressing the UI element. */
	readonly TouchLongPress: RBXScriptSignal<(touchPositions: Vector2[], state: Enum.UserInputState) => void>;
	/** Fires when the player moves their finger on the UI element. */
	readonly TouchPan: RBXScriptSignal<(touchPositions: Vector2[], totalTranslation: Vector2, velocity: Vector2, state: Enum.UserInputState) => void>;
	/** Fires when the player performs a pinch or pull gesture using two fingers on the UI element. */
	readonly TouchPinch: RBXScriptSignal<(touchPositions: Vector2[], scale: number, velocity: number, state: Enum.UserInputState) => void>;
	/** Fires when the player performs a rotation gesture using two fingers on the UI element. */
	readonly TouchRotate: RBXScriptSignal<(touchPositions: Vector2[], rotation: number, velocity: number, state: Enum.UserInputState) => void>;
	/** Fires when the player performs a swipe gesture on the UI element. */
	readonly TouchSwipe: RBXScriptSignal<(swipeDirection: Enum.SwipeDirection, numberOfTouches: number) => void>;
	/** Fires when the player performs a tap gesture on the UI element. */
	readonly TouchTap: RBXScriptSignal<(touchPositions: Vector2[]) => void>;
}
/** Offers numerous properties and methods for working with `GuiObjects`, player preferences, and other UI‑related tasks. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuiService) */
interface GuiService extends Instance {
	readonly _nominal_GuiService: unique symbol;
	/** If activated, the <kbd>Select</kbd> button on a gamepad or <kbd>Backslash</kbd> will automatically set a GUI as the selected object. */
	AutoSelectGuiEnabled: boolean;
	/** Toggles whether or not objects in the `CoreGui` can be navigated using a gamepad. */
	CoreGuiNavigationEnabled: boolean;
	/** Used to enable and disable the default controller GUI navigation. */
	GuiNavigationEnabled: boolean;
	/** Indicates whether a modal dialog is visible. @deprecated This item is deprecated. Do not use it for new work. */
	readonly IsModalDialog: boolean;
	/** Indicates whether the user is playing on a computer running Windows. @deprecated This item is deprecated. Do not use it for new work. */
	readonly IsWindows: boolean;
	/** Returns `true` if any menu of `CoreGui` is open. */
	readonly MenuIsOpen: boolean;
	/** Gets the player's preferred text size as an `PreferredTextSize` value. */
	readonly PreferredTextSize: Enum.PreferredTextSize;
	/** Gets the player's preferred transparency as a number between `0` and `1`. */
	readonly PreferredTransparency: number;
	/** Returns `true` if the player has enabled reduced motion. */
	readonly ReducedMotionEnabled: boolean;
	/** Sets the `GuiObject` currently being focused on by the GUI navigator. */
	SelectedObject: GuiObject | undefined;
	/** Used to determine the absolute size and position of unobstructed area within top bar space. */
	readonly TopbarInset: Rect;
	/** Used to enable and disable touch controls and touch control display UI. Defaults to `true`. */
	TouchControlsEnabled: boolean;
	/** Read-only property which represents the physical rendering size of the viewport. */
	readonly ViewportDisplaySize: Enum.DisplaySize;
	/** Creates a selection group where gamepad GUI navigation will only consider selectable objects that are within the group. @deprecated */
	AddSelectionParent(selectionName: string, selectionParent: Instance): void;
	/** AddSelectionTuple works similarly to `GuiService:AddSelectionParent()`, but you can give it a tuple of `GuiObject` that you want to be contained in the group. @deprecated */
	AddSelectionTuple(selectionName: string, ...selections: GuiObject[]): void;
	/** Closes the avatar inspection menu, if open. */
	CloseInspectMenu(): void;
	/** Dismisses a notification previously shown by `SendNotification()`. */
	DismissNotification(notificationId: string): boolean;
	/** Checks if the player emotes menu is open. */
	GetEmotesMenuOpen(): boolean;
	/** Returns whether or not the `Player.GameplayPaused` notification has been disabled. */
	GetGameplayPausedNotificationEnabled(): boolean;
	/** Returns two `Vector2` values representing the inset of user GUIs in pixels, from the top‑left corner of the screen and the bottom‑right corner of the screen respectively. */
	GetGuiInset(): LuaTuple<[topLeft: Vector2, bottomRight: Vector2]>;
	/** Takes an `ScreenInsets` value and returns a `Rect` describing the inset region, relative to the `CoreUISafeInsets` area. */
	GetInsetArea(screenInsets: EnumInput<Enum.ScreenInsets>): Rect;
	/** Returns whether the avatar inspection menu is enabled. */
	GetInspectMenuEnabled(): boolean;
	/** Allows the avatar inspection menu to appear showing the assets listed in a `HumanoidDescription` object. */
	InspectPlayerFromHumanoidDescription(humanoidDescription: Instance, name: string): void;
	/** Allows the avatar inspection menu to appear showing the user that has the given `UserId`. */
	InspectPlayerFromUserId(userId: User | number): void;
	/** Returns `true` if the client is using the ten foot interface, a special version of Roblox's UI exclusive to consoles. @deprecated This method has been superseded by the `ViewportDisplaySize` property which represents the internally‑categorized rendering size of the viewport. */
	IsTenFootInterface(): boolean;
	/** Removes a group that was created with `AddSelectionParent()` or `AddSelectionTuple()`. @deprecated */
	RemoveSelectionGroup(selectionName: string): void;
	/** Sets `GuiService.SelectedObject` to a child of a provided instance that is the `PlayerGui` or its descendants. */
	Select(selectionParent: Instance): void;
	/** Displays a notification described by `notificationInfo` and returns a unique identifier for it. */
	SendNotification(notificationInfo: NotificationInfo): string;
	/** Opens or closes the player emotes menu. */
	SetEmotesMenuOpen(isOpen: boolean): void;
	/** Lets you disable the built-in notification when a player's gameplay is paused. */
	SetGameplayPausedNotificationEnabled(enabled: boolean): void;
	/** Allows you to enable or disable the avatar inspection menu. */
	SetInspectMenuEnabled(enabled: boolean): void;
	/** Fires when the user closes the Roblox `CoreGui` escape menu. */
	readonly MenuClosed: RBXScriptSignal<() => void>;
	/** Fires when the user opens the Roblox `CoreGui` escape menu. */
	readonly MenuOpened: RBXScriptSignal<() => void>;
}
/** An internal service, whose functionality is not accessible to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/GuidRegistryService) */
interface GuidRegistryService extends Instance {
	readonly _nominal_GuidRegistryService: unique symbol;
}
/** An internal service that fetches, parses, and caches hidden surface removal (HSR) data for layered clothing; cannot be used by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HSRDataContentProvider) */
interface HSRDataContentProvider extends CacheableContentProvider {
	readonly _nominal_HSRDataContentProvider: unique symbol;
}
/** An abstract class inherited by 3D handle adornments. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HandleAdornment) */
interface HandleAdornment extends PVAdornment {
	readonly _nominal_HandleAdornment: unique symbol;
	/** Determines whether to automatically cull the adornment. */
	AdornCullingMode: Enum.AdornCullingMode;
	/** Forces this adornment to render on top of all 3D objects in the workspace. */
	AlwaysOnTop: boolean;
	/** The position and rotation of the object relative to its `PVAdornment.Adornee`. */
	CFrame: CFrame;
	/** The positional offset of the adornment based on the adornee's `BasePart.Size`. */
	SizeRelativeOffset: Vector3;
	/** Determines the draw order of this `HandleAdornment` when `AlwaysOnTop` is `true`. */
	ZIndex: number;
	/** Fires when a player presses down on their left mouse button while hovering over the adornment. */
	readonly MouseButton1Down: RBXScriptSignal<() => void>;
	/** Fires when a player releases their left mouse button while hovering over the adornment. */
	readonly MouseButton1Up: RBXScriptSignal<() => void>;
	/** Fires when a player moves their mouse over the adornment. */
	readonly MouseEnter: RBXScriptSignal<() => void>;
	/** Fires when a player moves their mouse out of the adornment. */
	readonly MouseLeave: RBXScriptSignal<() => void>;
}
/** Places 3D handles around any object that its `Adornee` is set to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Handles) */
interface Handles extends HandlesBase {
	readonly _nominal_Handles: unique symbol;
	/** Sets which sides the GUI handles will appear. */
	Faces: Faces;
	/** Sets the GUI style of the handles. */
	Style: Enum.HandlesStyle;
	/** Fired when the left mouse button goes down on one of the GUI handles. */
	readonly MouseButton1Down: RBXScriptSignal<(face: Enum.NormalId) => void>;
	/** Fired when the left mouse button is released on one of the GUI handles. */
	readonly MouseButton1Up: RBXScriptSignal<(face: Enum.NormalId) => void>;
	/** Fired when the mouse moves while the MouseButton1Down event has fired, but the left mouse button has not been released yet. */
	readonly MouseDrag: RBXScriptSignal<(face: Enum.NormalId, distance: number) => void>;
	/** Fired when a mouse "enters" the GUI handle. */
	readonly MouseEnter: RBXScriptSignal<(face: Enum.NormalId) => void>;
	/** Fired when the mouse leaves the GUI handle. */
	readonly MouseLeave: RBXScriptSignal<(face: Enum.NormalId) => void>;
}
/** An abstract class for Handle objects, such as `ArcHandles` and `Handles`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HandlesBase) */
interface HandlesBase extends PartAdornment {
	readonly _nominal_HandlesBase: unique symbol;
}
/** An object that provides waveform-based haptic feedback (vibrations and rumbles) on supported controllers and mobile devices. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HapticEffect) */
interface HapticEffect extends Instance {
	readonly _nominal_HapticEffect: unique symbol;
	/** Whether the haptic effect loops continuously. */
	Looped: boolean;
	/** Along with `Radius`, specifies the impact position relative to the input device and, effectively, how broadly that impact effects nearby motors. */
	Position: Vector3;
	/** Along with `Position`, specifies the impact radius relative to the input device and, effectively, how broadly that impact effects nearby motors. */
	Radius: number;
	/** `HapticEffectType` describing the haptic type. */
	Type: Enum.HapticEffectType;
	/** Returns the custom waveform as an array of `FloatCurveKey` objects. */
	GetWaveformKeys(): FloatCurveKey[];
	/** Plays the haptic effect. */
	Play(): void;
	/** Defines a custom waveform as a table and applies it to the haptic. */
	SetWaveformKeys(keys: readonly FloatCurveKey[]): void;
	/** Stops the haptic effect. */
	Stop(): void;
	/** Fires when the `HapticEffect` has completed playback and stopped. */
	readonly Ended: RBXScriptSignal<() => void>;
}
/** Provides haptic feedback to controllers and devices. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HapticService) @deprecated This service has been superseded by `HapticEffect`, a newer instance that supports multiple haptic effect types, looped effects, and customizable haptics. */
interface HapticService extends Instance {
	readonly _nominal_HapticService: unique symbol;
	/** Returns the current vibration value set to the specified `UserInputType` and `VibrationMotor`. */
	GetMotor(inputType: EnumInput<Enum.UserInputType>, vibrationMotor: EnumInput<Enum.VibrationMotor>): number | undefined;
	/** Returns `true` if the specified motor is available to be used with the specified `UserInputType`. */
	IsMotorSupported(inputType: EnumInput<Enum.UserInputType>, vibrationMotor: EnumInput<Enum.VibrationMotor>): boolean;
	/** Returns `true` if the specified `UserInputType` supports haptic feedback. */
	IsVibrationSupported(inputType: EnumInput<Enum.UserInputType>): boolean;
	/** Sets the vibration intensity of the specified `UserInputType` and `VibrationMotor`. */
	SetMotor(inputType: EnumInput<Enum.UserInputType>, vibrationMotor: EnumInput<Enum.VibrationMotor>, ...vibrationValues: number[]): void;
}
/** A deprecated accessory container superseded by `Accessory`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Hat) @deprecated This class has been superseded by the `Accessory` class. Do not use it for new work. */
interface Hat extends Accoutrement {
	readonly _nominal_Hat: unique symbol;
}
/** Generates and retrieves Luau heap memory profiles from the client and server Luau virtual machines for memory debugging. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HeapProfilerService) */
interface HeapProfilerService extends Instance {
	readonly _nominal_HeapProfilerService: unique symbol;
}
/** A Studio-only service that backs the Terrain Editor's heightmap import tool, converting heightmap and colormap images into voxel `Terrain`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HeightmapImporterService) */
interface HeightmapImporterService extends Instance {
	readonly _nominal_HeightmapImporterService: unique symbol;
}
/** Stores the precomputed hidden surface removal (HSR) data for a layered-clothing wrap, marking the mesh faces that are hidden by higher clothing layers so the engine can cull them. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HiddenSurfaceRemovalAsset) */
interface HiddenSurfaceRemovalAsset extends Instance {
	readonly _nominal_HiddenSurfaceRemovalAsset: unique symbol;
}
/** A visual effect which you can use to call attention to a specific object within an experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Highlight) */
interface Highlight extends Instance {
	readonly _nominal_Highlight: unique symbol;
	/** The `Instance` that the `Highlight` is applied to. */
	Adornee: Instance | undefined;
	/** Controls how the `Highlight` effect displays with respect to other objects in the world. */
	DepthMode: Enum.HighlightDepthMode;
	/** Sets whether or not the highlight is enabled. */
	Enabled: boolean;
	/** Sets the `Color3` value of the highlight's interior. */
	FillColor: Color3;
	/** Sets the transparency of the highlight's interior. */
	FillTransparency: number;
	/** Sets the `Color3` value of the highlight's outline. */
	OutlineColor: Color3;
	/** Sets the transparency of the highlight's outline. */
	OutlineTransparency: number;
}
/** Constrains its attachments to rotate about a single axis. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HingeConstraint) */
interface HingeConstraint extends Constraint {
	readonly _nominal_HingeConstraint: unique symbol;
	/** Sets whether the rotation of the `HingeConstraint` is actuated and, if so, what kind of actuation it uses. */
	ActuatorType: Enum.ActuatorType;
	/** Specifies the sharpness of the servo motor in reaching the `TargetAngle`. */
	AngularResponsiveness: number;
	/** The desired angular speed a `HingeConstraint` with `ActuatorType` set to `Servo` will attempt to maintain while rotating towards its `TargetAngle`. Measured in radians/second. */
	AngularSpeed: number;
	/** The angular velocity a `HingeConstraint` with `ActuatorType` set to `Motor` will attempt to achieve. Measured in radians/second. */
	AngularVelocity: number;
	/** The current angle of the `HingeConstraint`. */
	readonly CurrentAngle: number;
	/** Sets whether the `HingeConstraint` will limit the range of rotation. */
	LimitsEnabled: boolean;
	/** The minimum rotation angle the `HingeConstraint` will allow if `LimitsEnabled` is true. */
	LowerAngle: number;
	/** The maximum angular acceleration a `HingeConstraint` with `ActuatorType` set to `Motor` can apply to achieve its `AngularVelocity`. Measured in radians/second&sup2;. */
	MotorMaxAcceleration: number;
	/** The maximum torque a `HingeConstraint` with `ActuatorType` set to `Motor` can apply when trying to reach its desired `AngularVelocity`. */
	MotorMaxTorque: number;
	/** The visualized radius of the `HingeConstraint`. */
	Radius: number;
	/** How elastic `Attachment` connected by a `HingeConstraint` will be when they reach the end of the range when `LimitsEnabled` is true. Constrained between 0 and 1. */
	Restitution: number;
	/** The maximum torque a `HingeConstraint` with `ActuatorType` set to `Servo` can apply when trying to reach its desired `TargetAngle`. */
	ServoMaxTorque: number;
	/** @deprecated This property should not be used in new work. */
	SoftlockServoUponReachingTarget: boolean;
	/** The target angle a `HingeConstraint` will attempt to rotate to if its `ActuatorType` is set to `Servo`. Measured in degrees. */
	TargetAngle: number;
	/** The maximum rotation angle the `HingeConstraint` will allow if `LimitsEnabled` is true. */
	UpperAngle: number;
}
/** A Hint is an object that creates a small black bar at the very top of the screen with text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Hint) @deprecated With the introduction of Roblox's GUI features hints have been deprecated and `TextLabels` should be used instead for new work. The `TextLabel` object offers a wide range of features for displaying and customizing text that hints do not. */
interface Hint extends Message {
	readonly _nominal_Hint: unique symbol;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Hole) @deprecated A Hole is an unused type of surface joint. It should not be used in new work. */
interface Hole extends Feature {
	readonly _nominal_Hole: unique symbol;
}
/** Hopper is the original name of the StarterPack service. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Hopper) @deprecated `Hopper` has been replaced by `StarterPack` and should not be used in new work. */
interface Hopper extends Instance {
	readonly _nominal_Hopper: unique symbol;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HopperBin) @deprecated This deprecated class has been replaced by `Tool`. Please use Tool for new work instead. */
interface HopperBin extends BackpackItem {
	readonly _nominal_HopperBin: unique symbol;
	/** @deprecated The `HopperBin` object has been superseded by the `Tool` object which should be used for all new work. */
	Active: boolean;
	/** @deprecated The `HopperBin` object has been superseded by the `Tool` object which should be used for all new work. */
	BinType: Enum.BinType;
	/** @deprecated The `HopperBin` object has been superseded by the `Tool` object which should be used for all new work. */
	readonly Deselected: RBXScriptSignal<() => void>;
	/** @deprecated The `HopperBin` object has been superseded by the `Tool` object which should be used for all new work. */
	readonly Selected: RBXScriptSignal<(mouse: Mouse) => void>;
}
/** Allows sending HTTP requests and provides various web-related and JSON methods. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HttpService) */
interface HttpService extends Instance {
	readonly _nominal_HttpService: unique symbol;
	/** Indicates whether HTTP requests can be sent to external websites. */
	readonly HttpEnabled: boolean;
	/** Creates a client that opens a persistent connection to stream data. */
	CreateWebStreamClient(streamClientType: EnumInput<Enum.WebStreamClientType>, requestOptions: RequestAsyncRequest): WebStreamClient;
	/** Generates a UUID/GUID random string, optionally with curly braces. */
	GenerateGUID(wrapInCurlyBraces?: boolean): string;
	/** Sends an HTTP `GET` request. @yields */
	GetAsync(url: string | Secret, nocache?: boolean, headers?: HttpHeaders): string;
	/** Returns a `Secret` from the secrets store. */
	GetSecret(key: string): Secret;
	/** Decodes a JSON string into a Luau table. */
	JSONDecode(input: string): unknown;
	/** Generate a JSON string from a Luau table. */
	JSONEncode(input: unknown): string;
	/** Sends an HTTP `POST` request. @yields */
	PostAsync(url: string | Secret, data: string, content_type?: EnumInput<Enum.HttpContentType>, compress?: boolean, headers?: HttpHeaders): string;
	/** Sends an HTTP request using any HTTP method given a dictionary of information. @yields */
	RequestAsync(requestOptions: RequestAsyncRequest): RequestAsyncResponse;
	/** Replaces URL-unsafe characters with '%' and two hexadecimal characters. */
	UrlEncode(input: string): string;
}
/** A special object that gives models the functionality of a character. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Humanoid) */
interface Humanoid extends Instance {
	readonly _nominal_Humanoid: unique symbol;
	/** Sets whether the character will automatically jump when they hit an obstacle as a player on a mobile device. */
	AutoJumpEnabled: boolean;
	/** AutoRotate sets whether or not the Humanoid will automatically rotate to face in the direction they are moving in. */
	AutoRotate: boolean;
	/** When Enabled, AutomaticScalingEnabled causes the size of the character to change in response to the values in the humanoid's child scale values changing. */
	AutomaticScalingEnabled: boolean;
	/** Determines whether the humanoid's joints break when in the `HumanoidStateType.Dead` state. */
	BreakJointsOnDeath: boolean;
	/** An offset applied to the Camera's subject position when its CameraSubject is set to this Humanoid. */
	CameraOffset: Vector3;
	/** Selects the `HumanoidCollisionType` for R15 and Rthro non-player characters. @deprecated */
	readonly CollisionType: Enum.HumanoidCollisionType;
	/** Controls the distance behavior of the humanoid's name and health display. */
	DisplayDistanceType: Enum.HumanoidDisplayDistanceType;
	/** Sets the text of a Humanoid, displayed above their head. */
	DisplayName: string;
	/** Used to disable the internal physics and state machine of the Humanoid. */
	EvaluateStateMachine: boolean;
	/** Describes the `Material` that the `Humanoid` is currently standing on. If the `Humanoid` isn't standing on anything, the value of this property will be _Air_. */
	readonly FloorMaterial: Enum.Material;
	/** Describes the current health of the Humanoid on the range [0, `Humanoid.MaxHealth`]. */
	Health: number;
	/** Used in conjunction with the `DisplayDistanceType` property to control the distance from which a humanoid's health bar can be seen. */
	HealthDisplayDistance: number;
	/** Controls when the humanoid's health bar is allowed to be displayed. */
	HealthDisplayType: Enum.HumanoidHealthDisplayType;
	/** Determines the distance off the ground the `Humanoid.RootPart` should be. */
	HipHeight: number;
	/** If `true`, the `Humanoid` jumps with an upwards force. */
	Jump: boolean;
	/** Provides control over the height that the `Humanoid` jumps to. */
	JumpHeight: number;
	/** Determines how much upwards force is applied to the `Humanoid` when jumping. */
	JumpPower: number;
	/** A reference to the humanoid's _Left Leg_ part. @deprecated This instance only works with the old R6 rig. It will not work with the R15 rig and should not be used in new work not using the R6 rig. */
	LeftLeg: BasePart | undefined;
	/** The maximum value of a humanoid's `Health`. */
	MaxHealth: number;
	/** The maximum slope angle that a humanoid can walk on without slipping. */
	MaxSlopeAngle: number;
	/** Describes the direction that the `Humanoid` is walking in. */
	readonly MoveDirection: Vector3;
	/** Used in conjunction with the `Humanoid.DisplayDistanceType` property to control the distance from which a humanoid's name can be seen. */
	NameDisplayDistance: number;
	/** Controls whether a humanoid's name and health bar can be seen behind walls or other objects. */
	NameOcclusion: Enum.NameOcclusion;
	/** Determines whether the `Humanoid` is currently in the `HumanoidStateType.PlatformStanding` state. */
	PlatformStand: boolean;
	/** Allows developers to disable the behavior where a player `Character|character` dies if the Neck `Motor6D` is removed or disconnected even momentarily. */
	RequiresNeck: boolean;
	/** Describes whether this `Humanoid` is utilizing the legacy R6 character rig, or the new R15 character rig. */
	RigType: Enum.HumanoidRigType;
	/** A reference to the humanoid's _Right Leg_ part. @deprecated This instance only works with the old R6 rig. It will not work with the R15 rig and should not be used in new work not using the R6 rig. */
	RightLeg: BasePart | undefined;
	/** A reference to the humanoid's `HumanoidRootPart` object. */
	readonly RootPart: BasePart | undefined;
	/** A reference to the seat that a `Humanoid` is currently sitting in, if any. */
	readonly SeatPart: BasePart | undefined;
	/** Describes whether the `Humanoid` is currently sitting. */
	Sit: boolean;
	/** Describes the 3D position where the `Player` controlling the `Humanoid` last clicked in the world while using a `Tool`. */
	TargetPoint: Vector3;
	/** A reference to a humanoid's root driving part. @deprecated This instance only works with the old R6 rig. It will not work with the R15 rig and should not be used in new work not using the R6 rig. */
	Torso: BasePart | undefined;
	/** Determines whether the `JumpHeight` (false) or `Humanoid.JumpPower` (true) property is used. */
	UseJumpPower: boolean;
	/** Whether an avatar collider applied by Avatar Settings does all of the character's colliding. */
	readonly UsesAvatarCollider: boolean;
	/** Describes the humanoid's maximum movement speed in studs per second. */
	WalkSpeed: number;
	/** A reference to a part whose position is trying to be reached by a humanoid. */
	WalkToPart: BasePart | undefined;
	/** The position that a humanoid is trying to reach, after a call to `Humanoid:MoveTo()` is made. */
	WalkToPoint: Vector3;
	/** @deprecated This deprecated property is a variant of `Humanoid.MaxHealth` which should be used instead. */
	maxHealth: number;
	/** Attaches the specified `Accessory` to the humanoid's parent. */
	AddAccessory(accessory: Instance): void;
	/** Adds a custom status to the Humanoid. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	AddCustomStatus(status: string): boolean;
	/** Adds a BoolValue to the Humanoid's _Status_ object. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	AddStatus(status?: EnumInput<Enum.Status>): boolean;
	/** Applies an `AvatarRules` tree to the character in place of the experience's Avatar Settings. @yields */
	ApplyAvatarRulesAsync(avatarRules?: AvatarRules | ReadonlyMap<string, unknown> | Record<string, unknown>): void;
	/** Makes the character's look match that of the passed in `HumanoidDescription`. @yields @deprecated This method has been superseded by `ApplyDescriptionAsync()`. */
	ApplyDescription(humanoidDescription: HumanoidDescription, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): void;
	/** Makes the character's look match that of the passed in `HumanoidDescription`. If `HumanoidDescription.UseAvatarSettings` is true, the Avatar Settings for the experience will also be applied to the character. @yields */
	ApplyDescriptionAsync(humanoidDescription: HumanoidDescription, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): void;
	/** Makes the character's look match that of the passed in `HumanoidDescription`, even after external changes. @yields @deprecated This method has been superseded by `ApplyDescriptionResetAsync()`. */
	ApplyDescriptionReset(humanoidDescription: HumanoidDescription, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): void;
	/** Makes the character's look match that of the passed in `HumanoidDescription`, even after external changes. @yields */
	ApplyDescriptionResetAsync(humanoidDescription: HumanoidDescription, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): void;
	/** Assembles a tree of `Motor6D` joints by attaching together `Attachment` objects in a humanoid's character. */
	BuildRigFromAttachments(): void;
	/** Sets the `Humanoid` to enter the given `HumanoidStateType`. */
	ChangeState(state?: EnumInput<Enum.HumanoidStateType>): void;
	/** Makes the `Humanoid` equip the given `Tool`. */
	EquipTool(tool: Instance): void;
	/** Returns an array of `Accessory` objects that the humanoid's parent is currently wearing. */
	GetAccessories(): Accessory[];
	/** Returns a copy of the humanoid's cached `HumanoidDescription` which describes its current look. */
	GetAppliedDescription(): HumanoidDescription;
	/** Pass a body part to this method (the body part should be a sibling of Humanoid, and a child of a Model) to get the `BodyPartR15` of the `Part`. */
	GetBodyPartR15(part: Instance): Enum.BodyPartR15;
	/** Returns the `CanCollide` value that a part of this humanoid's character should have when the humanoid dies, under the character's Avatar Settings rules. */
	GetCanCollideOnDeath(part: BasePart, fallback: boolean): boolean;
	/** Returns the `Limb` enum that is associated with the given `Part`. */
	GetLimb(part: Instance): Enum.Limb;
	/** Returns the current intended movement velocity of the Humanoid. */
	GetMoveVelocity(): Vector3;
	/** Returns an array of all `AnimationTracks` that are currently being played on the `Humanoid`. @deprecated */
	GetPlayingAnimationTracks(): AnimationTrack[];
	/** Returns the humanoid's actual physical velocity relative to the surface it is standing on as a `Vector3` in world-space orientation. */
	GetRelativeVelocityAtFloor(): Vector3;
	/** Returns the humanoid's current `HumanoidStateType`. */
	GetState(): Enum.HumanoidStateType;
	/** Returns whether a `HumanoidStateType` is enabled for the `Humanoid`. */
	GetStateEnabled(state: EnumInput<Enum.HumanoidStateType>): boolean;
	/** Returns a table of the Humanoid's statuses, and custom statuses. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	GetStatuses(): string[];
	/** Returns boolean based on if custom statuses exist. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	HasCustomStatus(status: string): boolean;
	/** Returns a boolean based on if a status exists. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	HasStatus(status?: EnumInput<Enum.Status>): boolean;
	/** Loads an `Animation` onto a `Humanoid`, returning an `AnimationTrack` that can be used for playback. @deprecated This function is deprecated in favor of using `Animator:LoadAnimation()` directly (the `Animator` may be created while editing or at runtime). */
	LoadAnimation(animation: Animation): AnimationTrack;
	/** Causes the `Humanoid` to walk in the given direction. */
	Move(moveDirection: Vector3, relativeToCamera?: boolean): void;
	/** Causes the `Humanoid` to attempt to walk to the given location by setting the `Humanoid.WalkToPoint` and `Humanoid.WalkToPart` properties. */
	MoveTo(location: Vector3, part?: Instance): void;
	/** Plays emotes and returns if was successfully ran. @yields @deprecated This method has been superseded by `PlayEmoteAsync()`. */
	PlayEmote(emoteName: string): boolean;
	/** Plays emotes and returns if was successfully ran. @yields */
	PlayEmoteAsync(emoteName: string): boolean;
	/** Removes all `Accessory` objects worn by the humanoid's parent. */
	RemoveAccessories(): void;
	/** Removes the defined custom status from the Status model in the Humanoid.. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	RemoveCustomStatus(status: string): boolean;
	/** Removes the defined status from the Status model in the Humanoid. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	RemoveStatus(status?: EnumInput<Enum.Status>): boolean;
	/** Dynamically replaces a Humanoid body part with a different part. */
	ReplaceBodyPartR15(bodyPart: EnumInput<Enum.BodyPartR15>, part: BasePart): boolean;
	/** Sets whether a given `HumanoidStateType` is enabled for the `Humanoid`. */
	SetStateEnabled(state: EnumInput<Enum.HumanoidStateType>, enabled: boolean): void;
	/** Lowers the `Humanoid.Health` of the `Humanoid` by the given _amount_ if it is not protected by a `ForceField`. */
	TakeDamage(amount: number): void;
	/** Unequips any `Tool` currently equipped by the `Humanoid`. */
	UnequipTools(): void;
	/** @deprecated This deprecated method is a variant of `Humanoid:LoadAnimation()`. `Animator:LoadAnimation()` should be used instead. */
	loadAnimation(animation: Animation): AnimationTrack;
	/** @deprecated This deprecated method is a variant of `Humanoid:TakeDamage()`, which should be used instead. */
	takeDamage(amount: number): void;
	/** Fires when an `AnimationTrack` begins playing on the `Humanoid`. @deprecated */
	readonly AnimationPlayed: RBXScriptSignal<(animationTrack: AnimationTrack) => void>;
	/** Fires when a `HumanoidDescription` has finished being applied to the `Humanoid`. */
	readonly ApplyDescriptionFinished: RBXScriptSignal<(description: HumanoidDescription) => void>;
	/** Fires when the speed at which a `Humanoid` is climbing changes. */
	readonly Climbing: RBXScriptSignal<(speed: number) => void>;
	/** Fired when a status is added to the Humanoid. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	readonly CustomStatusAdded: RBXScriptSignal<(status: string) => void>;
	/** Fired when a status is removed from the Humanoid. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	readonly CustomStatusRemoved: RBXScriptSignal<(status: string) => void>;
	/** Fires when the `Humanoid` dies. */
	readonly Died: RBXScriptSignal<() => void>;
	/** Fires when the `Humanoid` enters or leaves the `FallingDown` `HumanoidStateType`. */
	readonly FallingDown: RBXScriptSignal<(active: boolean) => void>;
	/** Fires when the `Humanoid` enters or leaves the `Freefall` `HumanoidStateType`. */
	readonly FreeFalling: RBXScriptSignal<(active: boolean) => void>;
	/** Fires when the `Humanoid` enters or leaves the `GettingUp` `HumanoidStateType`. */
	readonly GettingUp: RBXScriptSignal<(active: boolean) => void>;
	/** Fires when the `Humanoid.Health` changes (or when the `Humanoid.MaxHealth` is set). */
	readonly HealthChanged: RBXScriptSignal<(health: number) => void>;
	/** Fires when the `Humanoid` enters and leaves the `Jumping` `HumanoidStateType`. */
	readonly Jumping: RBXScriptSignal<(active: boolean) => void>;
	/** Fires when the `Humanoid` finishes walking to a goal declared by `Humanoid:MoveTo()`. */
	readonly MoveToFinished: RBXScriptSignal<(reached: boolean) => void>;
	/** Fires when the `Humanoid` enters or leaves the `PlatformStanding` `HumanoidStateType`. */
	readonly PlatformStanding: RBXScriptSignal<(active: boolean) => void>;
	/** Fires when the `Humanoid` enters or leaves the `Ragdoll` `HumanoidStateType`. */
	readonly Ragdoll: RBXScriptSignal<(active: boolean) => void>;
	/** Fires when the speed at which a `Humanoid` is running changes. */
	readonly Running: RBXScriptSignal<(speed: number) => void>;
	/** Fired when a `Humanoid` either sits in a `Seat` or `VehicleSeat` or gets up. */
	readonly Seated: RBXScriptSignal<(active: boolean, currentSeatPart: BasePart | undefined) => void>;
	/** Fires when the state of the `Humanoid` is changed. */
	readonly StateChanged: RBXScriptSignal<(old: Enum.HumanoidStateType, new_: Enum.HumanoidStateType) => void>;
	/** Fires when `Humanoid:SetStateEnabled()` is called on the `Humanoid`. */
	readonly StateEnabledChanged: RBXScriptSignal<(state: Enum.HumanoidStateType, isEnabled: boolean) => void>;
	/** Fired when a status is added to the Humanoid. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	readonly StatusAdded: RBXScriptSignal<(status: Status) => void>;
	/** Fired when a status is removed from the Humanoid. @deprecated This item is deprecated, as it was a part of the unfinished RbxStatus library which would have allowed you to add conditions to a Humanoid. Do not use it for new work. */
	readonly StatusRemoved: RBXScriptSignal<(status: Status) => void>;
	/** Fires when the `Humanoid` enters or leaves the `StrafingNoPhysics` `HumanoidStateType`. */
	readonly Strafing: RBXScriptSignal<(active: boolean) => void>;
	/** Fires when the speed at which a `Humanoid` is swimming in `Terrain` water changes. */
	readonly Swimming: RBXScriptSignal<(speed: number) => void>;
	/** Fires when one of the humanoid's limbs come in contact with another `BasePart`. */
	readonly Touched: RBXScriptSignal<(touchingPart: BasePart, humanoidPart: BasePart) => void>;
}
/** A `Controller` held within `ControllerService` that translates player input into movement for the user's character `Humanoid`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HumanoidController) */
interface HumanoidController extends Controller {
	readonly _nominal_HumanoidController: unique symbol;
}
/** Describes the appearance of a Humanoid character including body parts, accessories, colors, scales, animations, and emotes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HumanoidDescription) */
interface HumanoidDescription extends Instance {
	readonly _nominal_HumanoidDescription: unique symbol;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to its back (such as capes). */
	BackAccessory: string;
	/** Determines the factor by which the shape of a `Humanoid` is interpolated from the standard R15 body shape (0) to a taller and more slender body type (1). */
	BodyTypeScale: number;
	/** When this description is `applied` to a `Humanoid`, this determines the `Animation.AnimationId` to play when its `state` is `Climbing`. */
	ClimbAnimation: number;
	/** Determines by what factor the depth (back-to-front distance) of a `Humanoid` is scaled. */
	DepthScale: number;
	/** Determines the asset ID of the Face to be applied to the `Humanoid`. */
	Face: number;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to the front of its face (such as glasses). */
	FaceAccessory: string;
	/** When this description is `applied` to a `Humanoid`, this determines the `Animation.AnimationId` to play when its `state` is `Freefall`. */
	FallAnimation: number;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to front of its torso (such as medals or ties). */
	FrontAccessory: string;
	/** Determines the `Graphic` used by a `ShirtGraphic`. */
	GraphicTShirt: number;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to its head resembling hair. */
	HairAccessory: string;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to its head. */
	HatAccessory: string;
	/** Determines the asset ID of the Head to be applied to the `Humanoid`. */
	Head: number;
	/** Determines the `BodyColors.HeadColor3` and `BodyColors.HeadColor` of a `Humanoid` when `applied`. */
	HeadColor: Color3;
	/** Determines by what factor the Head object of a `Humanoid` is scaled, as well as any accessories attached to it. */
	HeadScale: number;
	/** Determines by what factor the height (top-to-bottom distance) of a `Humanoid` is scaled, as well as all accessories not attached to its head. */
	HeightScale: number;
	/** When this description is `applied` to a `Humanoid`, this determines the `Animation.AnimationId` to play when its `state` is `Running` at a speed near zero. */
	IdleAnimation: number;
	/** When this description is `applied` to a `Humanoid`, this determines the `Animation.AnimationId` to play when its `state` is `Jumping`. */
	JumpAnimation: number;
	/** Determines the asset ID of the LeftArm to be applied to the `Humanoid`. */
	LeftArm: number;
	/** Determines the `BodyColors.LeftArmColor3` and `BodyColors.LeftArmColor` of a `Humanoid` when applied. */
	LeftArmColor: Color3;
	/** Determines the asset ID of the LeftLeg to be applied to the `Humanoid`. */
	LeftLeg: number;
	/** Determines the `BodyColors.LeftLegColor3` and `BodyColors.LeftLegColor` of a `Humanoid` when applied. */
	LeftLegColor: Color3;
	/** When this description is `applied` to a `Humanoid`, this determines the asset ID of the mood animation that gives the character's face its persistent expression. */
	MoodAnimation: number;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to its neck (such as scarves or necklaces). */
	NeckAccessory: string;
	/** Determines the `PantsTemplate` used by a `Pants` instance. */
	Pants: number;
	/** Determines how wide (0) or narrow (1) a `Humanoid` rig is. */
	ProportionScale: number;
	/** Determines the asset ID of the RightArm to be applied to the `Humanoid`. */
	RightArm: number;
	/** Determines the `BodyColors.RightArmColor3` and `BodyColors.RightArmColor` of a Humanoid when applied. */
	RightArmColor: Color3;
	/** Determines the asset ID of the RightLeg to be applied to the `Humanoid`. */
	RightLeg: number;
	/** Determines the `BodyColors.RightLegColor3` and `BodyColors.RightLegColor` of a Humanoid when applied. */
	RightLegColor: Color3;
	/** When this description is `applied` to a `Humanoid`, this determines the `Animation.AnimationId` to play when its `state` is `Running` at a moderate speed. */
	RunAnimation: number;
	/** Determines the `ShirtTemplate` used by a `Shirt` instance. */
	Shirt: number;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to its shoulders (such as shoulder-mounted critters). */
	ShouldersAccessory: string;
	/** When `true`, disables facial animations on a Dynamic Head, displaying a static mood pose instead. Defaults to `false`. */
	StaticFacialAnimation: boolean;
	/** When this description is `applied` to a `Humanoid`, this determines the `Animation.AnimationId` to play when its `state` is `Swimming`. */
	SwimAnimation: number;
	/** Determines the asset ID of the Torso to be applied to the `Humanoid`. */
	Torso: number;
	/** Determines the `BodyColors.TorsoColor3` and `BodyColors.TorsoColor` of a Humanoid when applied. */
	TorsoColor: Color3;
	/** When `true`, applying this description also applies avatar rules: its `AvatarRules` child if it has one, or the experience's Avatar Settings. `Player:LoadCharacterWithHumanoidDescriptionAsync()` applies avatar rules either way. Defaults to `false`. */
	UseAvatarSettings: boolean;
	/** A comma-separated list of asset IDs that will be added as `Accessories` to a `Humanoid` rig when `applied`, usually those attached to its waist (such as belts). */
	WaistAccessory: string;
	/** When this description is `applied` to a `Humanoid`, this determines the `Animation.AnimationId` to play when its `state` is `Running` at a low speed. */
	WalkAnimation: number;
	/** Determines by what factor the width (left-to-right distance) of a `Humanoid` is scaled, as well as all accessories not attached to its head. */
	WidthScale: number;
	/** Adds the emote to the description given a name and its asset ID. */
	AddEmote(name: string, assetId: number): void;
	/** Returns a table of an avatar's current accessories. */
	GetAccessories(includeRigidAccessories: boolean): AccessoriesInfo[];
	/** Returns a dictionary of emotes that have been `added` or `set` to this description. */
	GetEmotes(): EmoteDictionary;
	/** Returns an array of tables describing the equipped emotes that have been `set`. */
	GetEquippedEmotes(): EquippedEmotes;
	/** Removes any emotes that have been added under the given name. */
	RemoveEmote(name: string): void;
	/** Accepts a table that sets the accessories and related properties for an avatar. */
	SetAccessories(accessories: readonly AccessoriesInfo[], includeRigidAccessories: boolean): void;
	/** Sets all of the emotes on this description. */
	SetEmotes(emotes: ReadonlyMap<string, readonly number[]> | Record<string, readonly number[]>): void;
	/** Sets the currently equipped emotes given an array of emote names. */
	SetEquippedEmotes(equippedEmotes: readonly string[] | readonly EquippedEmote[]): void;
	/** Fires when emotes are added, removed or set on this description. */
	readonly EmotesChanged: RBXScriptSignal<(newEmotes: EmoteDictionary) => void>;
	/** Fires when the equipped emotes are `set` on this description. */
	readonly EquippedEmotesChanged: RBXScriptSignal<(newEquippedEmotes: EquippedEmotes) => void>;
}
/** Stores the joint mapping, T-pose, and per-joint properties for a 22-joint bipedal character rig. Joints may be `AnimationConstraint`, `Motor6D`, or `Bone` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/HumanoidRigDescription) */
interface HumanoidRigDescription extends Instance {
	readonly _nominal_HumanoidRigDescription: unique symbol;
	/** The chest joint instance in the rig hierarchy. */
	Chest: Instance | undefined;
	/** Maximum rotation limit per axis for the chest joint. */
	ChestRangeMax: Vector3;
	/** Minimum rotation limit per axis for the chest joint. */
	ChestRangeMin: Vector3;
	/** Volume sphere diameter for the chest joint. */
	ChestSize: number;
	/** T-pose alignment transform for the chest joint. */
	ChestTposeAdjustment: CFrame;
	/** The head base joint instance in the rig hierarchy. */
	HeadBase: Instance | undefined;
	/** Maximum rotation limit per axis for the head base joint. */
	HeadBaseRangeMax: Vector3;
	/** Minimum rotation limit per axis for the head base joint. */
	HeadBaseRangeMin: Vector3;
	/** Volume sphere diameter for the head base joint. */
	HeadBaseSize: number;
	/** T-pose alignment transform for the head base joint. */
	HeadBaseTposeAdjustment: CFrame;
	/** The left ankle joint instance in the rig hierarchy. */
	LeftAnkle: Instance | undefined;
	/** Maximum rotation limit per axis for the left ankle joint. */
	LeftAnkleRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left ankle joint. */
	LeftAnkleRangeMin: Vector3;
	/** Volume sphere diameter for the left ankle joint. */
	LeftAnkleSize: number;
	/** T-pose alignment transform for the left ankle joint. */
	LeftAnkleTposeAdjustment: CFrame;
	/** The left clavicle joint instance in the rig hierarchy. */
	LeftClavicle: Instance | undefined;
	/** Maximum rotation limit per axis for the left clavicle joint. */
	LeftClavicleRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left clavicle joint. */
	LeftClavicleRangeMin: Vector3;
	/** Volume sphere diameter for the left clavicle joint. */
	LeftClavicleSize: number;
	/** T-pose alignment transform for the left clavicle joint. */
	LeftClavicleTposeAdjustment: CFrame;
	/** The left elbow joint instance in the rig hierarchy. */
	LeftElbow: Instance | undefined;
	/** Maximum rotation limit per axis for the left elbow joint. */
	LeftElbowRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left elbow joint. */
	LeftElbowRangeMin: Vector3;
	/** Volume sphere diameter for the left elbow joint. */
	LeftElbowSize: number;
	/** T-pose alignment transform for the left elbow joint. */
	LeftElbowTposeAdjustment: CFrame;
	/** The left hip joint instance in the rig hierarchy. */
	LeftHip: Instance | undefined;
	/** Maximum rotation limit per axis for the left hip joint. */
	LeftHipRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left hip joint. */
	LeftHipRangeMin: Vector3;
	/** Volume sphere diameter for the left hip joint. */
	LeftHipSize: number;
	/** T-pose alignment transform for the left hip joint. */
	LeftHipTposeAdjustment: CFrame;
	/** The left knee joint instance in the rig hierarchy. */
	LeftKnee: Instance | undefined;
	/** Maximum rotation limit per axis for the left knee joint. */
	LeftKneeRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left knee joint. */
	LeftKneeRangeMin: Vector3;
	/** Volume sphere diameter for the left knee joint. */
	LeftKneeSize: number;
	/** T-pose alignment transform for the left knee joint. */
	LeftKneeTposeAdjustment: CFrame;
	/** The left shoulder joint instance in the rig hierarchy. */
	LeftShoulder: Instance | undefined;
	/** Maximum rotation limit per axis for the left shoulder joint. */
	LeftShoulderRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left shoulder joint. */
	LeftShoulderRangeMin: Vector3;
	/** Volume sphere diameter for the left shoulder joint. */
	LeftShoulderSize: number;
	/** T-pose alignment transform for the left shoulder joint. */
	LeftShoulderTposeAdjustment: CFrame;
	/** The left toe base joint instance in the rig hierarchy. */
	LeftToeBase: Instance | undefined;
	/** Maximum rotation limit per axis for the left toe base joint. */
	LeftToeBaseRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left toe base joint. */
	LeftToeBaseRangeMin: Vector3;
	/** Volume sphere diameter for the left toe base joint. */
	LeftToeBaseSize: number;
	/** T-pose alignment transform for the left toe base joint. */
	LeftToeBaseTposeAdjustment: CFrame;
	/** The left wrist joint instance in the rig hierarchy. */
	LeftWrist: Instance | undefined;
	/** Maximum rotation limit per axis for the left wrist joint. */
	LeftWristRangeMax: Vector3;
	/** Minimum rotation limit per axis for the left wrist joint. */
	LeftWristRangeMin: Vector3;
	/** Volume sphere diameter for the left wrist joint. */
	LeftWristSize: number;
	/** T-pose alignment transform for the left wrist joint. */
	LeftWristTposeAdjustment: CFrame;
	/** The neck joint instance in the rig hierarchy. */
	Neck: Instance | undefined;
	/** Maximum rotation limit per axis for the neck joint. */
	NeckRangeMax: Vector3;
	/** Minimum rotation limit per axis for the neck joint. */
	NeckRangeMin: Vector3;
	/** Volume sphere diameter for the neck joint. */
	NeckSize: number;
	/** T-pose alignment transform for the neck joint. */
	NeckTposeAdjustment: CFrame;
	/** Offset of the rig origin from the character model's primary part. */
	OriginOffset: CFrame;
	/** The right ankle joint instance in the rig hierarchy. */
	RightAnkle: Instance | undefined;
	/** Maximum rotation limit per axis for the right ankle joint. */
	RightAnkleRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right ankle joint. */
	RightAnkleRangeMin: Vector3;
	/** Volume sphere diameter for the right ankle joint. */
	RightAnkleSize: number;
	/** T-pose alignment transform for the right ankle joint. */
	RightAnkleTposeAdjustment: CFrame;
	/** The right clavicle joint instance in the rig hierarchy. */
	RightClavicle: Instance | undefined;
	/** Maximum rotation limit per axis for the right clavicle joint. */
	RightClavicleRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right clavicle joint. */
	RightClavicleRangeMin: Vector3;
	/** Volume sphere diameter for the right clavicle joint. */
	RightClavicleSize: number;
	/** T-pose alignment transform for the right clavicle joint. */
	RightClavicleTposeAdjustment: CFrame;
	/** The right elbow joint instance in the rig hierarchy. */
	RightElbow: Instance | undefined;
	/** Maximum rotation limit per axis for the right elbow joint. */
	RightElbowRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right elbow joint. */
	RightElbowRangeMin: Vector3;
	/** Volume sphere diameter for the right elbow joint. */
	RightElbowSize: number;
	/** T-pose alignment transform for the right elbow joint. */
	RightElbowTposeAdjustment: CFrame;
	/** The right hip joint instance in the rig hierarchy. */
	RightHip: Instance | undefined;
	/** Maximum rotation limit per axis for the right hip joint. */
	RightHipRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right hip joint. */
	RightHipRangeMin: Vector3;
	/** Volume sphere diameter for the right hip joint. */
	RightHipSize: number;
	/** T-pose alignment transform for the right hip joint. */
	RightHipTposeAdjustment: CFrame;
	/** The right knee joint instance in the rig hierarchy. */
	RightKnee: Instance | undefined;
	/** Maximum rotation limit per axis for the right knee joint. */
	RightKneeRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right knee joint. */
	RightKneeRangeMin: Vector3;
	/** Volume sphere diameter for the right knee joint. */
	RightKneeSize: number;
	/** T-pose alignment transform for the right knee joint. */
	RightKneeTposeAdjustment: CFrame;
	/** The right shoulder joint instance in the rig hierarchy. */
	RightShoulder: Instance | undefined;
	/** Maximum rotation limit per axis for the right shoulder joint. */
	RightShoulderRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right shoulder joint. */
	RightShoulderRangeMin: Vector3;
	/** Volume sphere diameter for the right shoulder joint. */
	RightShoulderSize: number;
	/** T-pose alignment transform for the right shoulder joint. */
	RightShoulderTposeAdjustment: CFrame;
	/** The right toe base joint instance in the rig hierarchy. */
	RightToeBase: Instance | undefined;
	/** Maximum rotation limit per axis for the right toe base joint. */
	RightToeBaseRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right toe base joint. */
	RightToeBaseRangeMin: Vector3;
	/** Volume sphere diameter for the right toe base joint. */
	RightToeBaseSize: number;
	/** T-pose alignment transform for the right toe base joint. */
	RightToeBaseTposeAdjustment: CFrame;
	/** The right wrist joint instance in the rig hierarchy. */
	RightWrist: Instance | undefined;
	/** Maximum rotation limit per axis for the right wrist joint. */
	RightWristRangeMax: Vector3;
	/** Minimum rotation limit per axis for the right wrist joint. */
	RightWristRangeMin: Vector3;
	/** Volume sphere diameter for the right wrist joint. */
	RightWristSize: number;
	/** T-pose alignment transform for the right wrist joint. */
	RightWristTposeAdjustment: CFrame;
	/** The root joint instance in the rig hierarchy. */
	Root: Instance | undefined;
	/** Maximum rotation limit per axis for the root joint. */
	RootRangeMax: Vector3;
	/** Minimum rotation limit per axis for the root joint. */
	RootRangeMin: Vector3;
	/** Volume sphere diameter for the root joint. */
	RootSize: number;
	/** T-pose alignment transform for the root joint. */
	RootTposeAdjustment: CFrame;
	/** The spine joint instance in the rig hierarchy. */
	Spine: Instance | undefined;
	/** Maximum rotation limit per axis for the spine joint. */
	SpineRangeMax: Vector3;
	/** Minimum rotation limit per axis for the spine joint. */
	SpineRangeMin: Vector3;
	/** Volume sphere diameter for the spine joint. */
	SpineSize: number;
	/** T-pose alignment transform for the spine joint. */
	SpineTposeAdjustment: CFrame;
	/** The waist joint instance in the rig hierarchy. */
	Waist: Instance | undefined;
	/** Maximum rotation limit per axis for the waist joint. */
	WaistRangeMax: Vector3;
	/** Minimum rotation limit per axis for the waist joint. */
	WaistRangeMin: Vector3;
	/** Volume sphere diameter for the waist joint. */
	WaistSize: number;
	/** T-pose alignment transform for the waist joint. */
	WaistTposeAdjustment: CFrame;
	/** Returns the joint instance associated with the given name string. */
	GetJointFromName(name: string): Instance | undefined;
	/** Returns the full set of 22 standard joint names in hierarchy order. */
	GetJointNames(): string[];
	/** Returns the 15 joint names used by R15 rigs. */
	GetR15JointNames(): string[];
	/** Returns the 6 joint names used by R6 rigs. */
	GetR6JointNames(): string[];
}
/** Specifies a control to generate a procedural animation pose using Inverse Kinematics. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/IKControl) */
interface IKControl extends Instance {
	readonly _nominal_IKControl: unique symbol;
	/** The last part that you are interested in moving your character. For example, the upper arm. Must be an ancestor of `EndEffector` and be a `BasePart` or a `Bone` in your character. */
	ChainRoot: Instance | undefined;
	/** Toggles the control on and off. True by default. */
	Enabled: boolean;
	/** The part that you are interested in moving to reach the `Target`. For example, the hand of your character. Must be a descendant of `ChainRoot` and be a `BasePart` or a `Bone` in your character. */
	EndEffector: Instance | undefined;
	/** An additional offset applied on top of the `EndEffector` in its local space to change where it moves. */
	EndEffectorOffset: CFrame;
	/** An additional offset applied on top of the `Target` to change where the `EndEffector` moves. */
	Offset: CFrame;
	/** An optional instance that determines which way the chain bends. You can use this to specify which way an elbow or knee bends. */
	Pole: Instance | undefined;
	/** Specifies the order in which controls are solved. Higher values have higher priority. */
	Priority: number;
	/** Specifies the average number of seconds that it takes for the `EndEffector` to smoothly reach the `Target`. */
	SmoothTime: number;
	/** The object that the `EndEffector` reaches for or points at. It can be anything that has a position in the world, such as `BasePart`, `Attachment`, `Bone`, or `Motor6D`. */
	Target: Instance | undefined;
	/** Specifies how the solver satisfies this control. */
	Type: Enum.IKControlType;
	/** Specifies the weight of the IK control target. Should be in the [0, 1] range. */
	Weight: number;
	/** Returns the number of segments in the IK chain between the `ChainRoot` and the `EndEffector`. */
	GetChainCount(): number;
	/** Returns the total length, in studs, of the IK chain between the `ChainRoot` and the `EndEffector`. */
	GetChainLength(): number;
	/** Returns the `CFrame` of the chain node at the given index, relative to its parent node in the chain. */
	GetNodeLocalCFrame(index: number): CFrame;
	/** Returns the world-space `CFrame` of the chain node at the given index. */
	GetNodeWorldCFrame(index: number): CFrame;
	/** Returns the world-space target `CFrame` the solver aims for before `SmoothTime` smoothing is applied. */
	GetRawFinalTarget(): CFrame;
	/** Returns the world-space target `CFrame` the solver aims for after `SmoothTime` smoothing is applied. */
	GetSmoothedFinalTarget(): CFrame;
}
/** Internal Studio-only base interface for a Studio bridge service. Declares no scriptable members. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ILegacyStudioBridge) */
interface ILegacyStudioBridge extends Instance {
	readonly _nominal_ILegacyStudioBridge: unique symbol;
}
/** A 2D user interface element that displays an interactive image. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ImageButton) */
interface ImageButton extends GuiButton {
	readonly _nominal_ImageButton: unique symbol;
	/** A texture ID that will be used when the `ImageButton` is being hovered. */
	HoverImage: string;
	/** The image content that will be used when the `ImageButton` is being hovered. Only supports asset URIs. */
	HoverImageContent: Content;
	/** The image content displayed by the `ImageButton` element. Reads and writes to `ImageContent`. */
	Image: string;
	/** Determines how a rendered image will be colorized. */
	ImageColor3: Color3;
	/** The image content displayed by the UI element. Supports asset URIs and `EditableImage` objects. */
	ImageContent: Content;
	/** The offset in pixels of the sub-area of an image to be displayed. */
	ImageRectOffset: Vector2;
	/** Determines the size in pixels of the sub-area of an image to be displayed. */
	ImageRectSize: Vector2;
	/** Determines the transparency of the rendered image. */
	ImageTransparency: number;
	/** Indicates whether the Image has finished loading from the Roblox website. */
	readonly IsLoaded: boolean;
	/** A texture ID that will be used when an `ImageButton` is being pressed. */
	PressedImage: string;
	/** The image content that will be used when an `ImageButton` is being pressed. Only supports asset URIs. */
	PressedImageContent: Content;
	/** Selects the image resampling mode for the button. */
	ResampleMode: Enum.ResamplerMode;
	/** Determines how an image will scale if displayed in a UI element whose size differs from the source image. */
	ScaleType: Enum.ScaleType;
	/** Sets the slice boundaries of a 9-sliced image. */
	SliceCenter: Rect;
	/** Scales the 9-slice edges by the specified ratio. */
	SliceScale: number;
	/** Sets the tiling scale of the ImageButton. */
	TileSize: UDim2;
}
/** An image handle that can be adorned to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ImageHandleAdornment) */
interface ImageHandleAdornment extends HandleAdornment {
	readonly _nominal_ImageHandleAdornment: unique symbol;
	/** Determines whether to render both faces of polygons in the adornment. */
	DoubleSided: boolean;
	/** Image to draw for the adornment. */
	Image: string;
	/** The image content displayed by this adornment. */
	ImageContent: Content;
	/** Size of the image in studs. */
	Size: Vector2;
}
/** A 2D user interface element that displays a single non-interactive image. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ImageLabel) */
interface ImageLabel extends GuiLabel {
	readonly _nominal_ImageLabel: unique symbol;
	/** The image content displayed by the UI element. Reads and writes to `ImageContent`. */
	Image: string;
	/** Determines how a rendered image will be colorized. */
	ImageColor3: Color3;
	/** The image content displayed by the UI element. Supports asset URIs and `EditableImage` objects. */
	ImageContent: Content;
	/** The offset in pixels of the sub-area of an image to be displayed. */
	ImageRectOffset: Vector2;
	/** Determines the size in pixels of the sub-area of an image to be displayed. */
	ImageRectSize: Vector2;
	/** Determines the transparency of the rendered image. */
	ImageTransparency: number;
	/** Indicates whether the image has finished loading from Roblox. */
	readonly IsLoaded: boolean;
	/** Selects the image resampling mode for the label. */
	ResampleMode: Enum.ResamplerMode;
	/** Determines how an image will scale if displayed in a UI element whose size differs from the source image. */
	ScaleType: Enum.ScaleType;
	/** Sets the slice boundaries of a 9-sliced image. */
	SliceCenter: Rect;
	/** Scales the 9-slice edges by the specified ratio. */
	SliceScale: number;
	/** Sets the tiling size of the `ImageLabel`. */
	TileSize: UDim2;
}
/** Builds signed incremental patches for hot-reloading a running client from script changes detected by a separate file watcher. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/IncrementalPatchBuilder) */
interface IncrementalPatchBuilder extends Instance {
	readonly _nominal_IncrementalPatchBuilder: unique symbol;
	/** Whether each script in the patch is tagged with a `FilePath` attribute recording its on-disk source path. */
	AddPathsToBundle: boolean;
	/** The interval, in seconds, used to debounce rebuilds so that rapid script changes are coalesced into a single patch build. */
	BuildDebouncePeriod: number;
	/** Whether the serialized patch is written with high-compression settings. */
	HighCompression: boolean;
	/** Whether a completed build is serialized into a signed binary patch. */
	SerializePatch: boolean;
	/** Whether per-chunk compression is skipped so that the patch is compressed at the file level instead. */
	UseFileLevelCompressionInsteadOfChunk: boolean;
	/** Whether per-chunk compression of the patch uses the Zstandard algorithm. */
	ZstdCompression: boolean;
}
/** Defines a gameplay action mechanic. These actions are then mapped to hardware inputs using `InputBinding`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InputAction) */
interface InputAction extends Instance {
	readonly _nominal_InputAction: unique symbol;
	/** Localized display name for this action. */
	DisplayName: string;
	/** Determines if the `InputAction` is enabled or not. */
	Enabled: boolean;
	/** The `InputBinding` best matching the player's current input device. */
	readonly PreferredBinding: InputBinding | undefined;
	/** Specifies what type of input value the action is expecting. */
	Type: Enum.InputActionType;
	/** Updates the `InputAction` to the given state and fires the appropriate signals. @deprecated Use `InputBinding:Fire()` with a `Scriptable` binding instead. */
	Fire(state: InputActionState): void;
	/** Returns the current state of the `InputAction`. */
	GetState(): InputActionState;
	/** Fires only when the `InputAction.Type` is set to `Bool` on a state transition from `false` to `true`. */
	readonly Pressed: RBXScriptSignal<() => void>;
	/** Fires only when the `InputAction.Type` is set to `Bool` on a state transition from `true` to `false`. */
	readonly Released: RBXScriptSignal<() => void>;
	/** Fires for all `InputActionType` types whenever the state changes, except if the state attempts to transition to the same state. */
	readonly StateChanged: RBXScriptSignal<(value: InputActionState) => void>;
}
/** A `GuiObject` that automatically displays the keybinding for an action as text or an image. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InputActionLabel) */
interface InputActionLabel extends GuiObject {
	readonly _nominal_InputActionLabel: unique symbol;
	/** Determines the font used to render text. */
	FontFace: Font;
	/** Determines how rendered label images will be colorized. */
	ImageColor3: Color3;
	/** Determines the transparency of rendered label images. */
	ImageTransparency: number;
	/** The `InputAction` whose preferred binding this label displays. */
	InputAction: InputAction | undefined;
	/** Read-only. The resolved image content currently being displayed. */
	readonly ResolvedImageContent: Content;
	/** The resolved key name string currently being displayed. */
	readonly ResolvedText: string;
	/** Determines the color of rendered text. */
	TextColor3: Color3;
	/** Determines the line height of text in offsets. */
	TextSize: number;
	/** Determines the transparency of rendered text. */
	TextTransparency: number;
	/** Determines if text wraps to multiple lines within the label's space. */
	TextWrapped: boolean;
	/** Determines the horizontal alignment of rendered text. */
	TextXAlignment: Enum.TextXAlignment;
	/** Determines the vertical alignment of rendered text. */
	TextYAlignment: Enum.TextYAlignment;
}
/** Defines which hardware binding should trigger the parent `InputAction`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InputBinding) */
interface InputBinding extends Instance {
	readonly _nominal_InputBinding: unique symbol;
	/** Specifies an alternate `KeyCode` for dispatching directionally "backward" inputs to the parent `InputAction`. */
	Backward: Enum.KeyCode;
	/** Specifies how the binding normalizes composite directional input to a maximum magnitude of `1`. */
	ClampMagnitudeToOne: boolean;
	/** Custom image asset to display for this binding. */
	DisplayImage: Content;
	/** Custom display text for this binding. */
	DisplayName: string;
	/** Specifies an alternate `KeyCode` for dispatching directionally "down" inputs to the parent `InputAction`. */
	Down: Enum.KeyCode;
	/** Specifies an alternate `KeyCode` for dispatching directionally "forward" inputs to the parent `InputAction`. */
	Forward: Enum.KeyCode;
	/** Specifies the `KeyCode` which triggers the parent `InputAction`. */
	KeyCode: Enum.KeyCode;
	/** Specifies an alternate `KeyCode` for dispatching directionally "left" inputs to the parent `InputAction`. */
	Left: Enum.KeyCode;
	PointerIndex: number;
	/** Numerical value above which to fire an `InputAction` with a `Type` of `Bool`. */
	PressedThreshold: number;
	/** Specifies a primary `KeyCode` that must be pressed for the binding to activate. */
	PrimaryModifier: Enum.KeyCode;
	/** Numerical value below which to fire an `InputAction` with a `Type` of `Bool`. */
	ReleasedThreshold: number;
	/** Numerical value to configure scaling for more precise thumbstick aiming. */
	ResponseCurve: number;
	/** Specifies an alternate `KeyCode` for dispatching directionally "right" inputs to the parent `InputAction`. */
	Right: Enum.KeyCode;
	/** Scalar multiplier applied uniformly to all components of a directional `InputAction`'s output. */
	Scale: number;
	/** Specifies a secondary `KeyCode` that must be pressed for the binding to activate. */
	SecondaryModifier: Enum.KeyCode;
	/** Determines whether this binding is triggered by hardware input or programmatically via `Fire()`. */
	Type: Enum.InputBindingType;
	/** Connects a `GuiButton` to a boolean action. */
	UIButton: GuiButton | undefined;
	/** Specifies a `GuiButton` that must be active for the binding to activate. */
	UIModifier: GuiButton | undefined;
	/** Specifies an alternate `KeyCode` for dispatching directionally "up" inputs to the parent `InputAction`. */
	Up: Enum.KeyCode;
	/** Per-component scale applied to the output of a `Direction2D` action. */
	Vector2Scale: Vector2;
	/** Per-component scale applied to the output of a `Direction3D` action. */
	Vector3Scale: Vector3;
	/** Programmatically updates the parent `InputAction` state through this binding. */
	Fire(state: InputActionState): void;
}
/** Collection of actions which holds related actions and defines how they interact with other contexts/actions. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InputContext) */
interface InputContext extends Instance {
	readonly _nominal_InputContext: unique symbol;
	/** Determines if this `InputContext` is enabled or not. */
	Enabled: boolean;
	/** The priority level at which the context should be run. */
	Priority: number;
	/** Determines whether input bindings of lower priority will be processed. */
	Sink: boolean;
}
/** An object created when an input begins that describes a particular user input. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InputObject) */
interface InputObject extends Instance {
	readonly _nominal_InputObject: unique symbol;
	/** A `Vector3` describing the delta between input movements. */
	Delta: Vector3;
	/** Contains an Enum that describes the kind of input used. */
	KeyCode: Enum.KeyCode;
	/** A `Vector3` describing the positional value of this input. */
	Position: Vector3;
	/** Describes the state of an input being performed, following a specific flow depending on the `UserInputType`. */
	UserInputState: Enum.UserInputState;
	/** Describes the kind of input being performed (mouse, keyboard, gamepad, touch, etc.). */
	UserInputType: Enum.UserInputType;
	/** Returns whether the passed in modifier key is down. */
	IsModifierKeyDown(modifierKey: EnumInput<Enum.ModifierKey>): boolean;
}
/** Used to insert assets from the Roblox website. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InsertService) */
interface InsertService extends Instance {
	readonly _nominal_InsertService: unique symbol;
	/** Indicates whether ''Free Models'' can be inserted into the game. @deprecated This item was never released. Do not use it in new work. */
	AllowInsertFreeModels: boolean;
	/** Deprecated. Accepts an asset ID for InsertService approval; calling it has no effect. @deprecated This item is deprecated. Do not use it for new work. */
	ApproveAssetId(assetId: number): void;
	/** Deprecated. Accepts an asset version ID for InsertService approval; calling it has no effect. @deprecated This item is deprecated. Do not use it for new work. */
	ApproveAssetVersionId(assetVersionId: number): void;
	/** Creates a new `MeshPart` with specified fidelity values. @yields */
	CreateMeshPartAsync(meshId: string, collisionFidelity: EnumInput<Enum.CollisionFidelity>, renderFidelity: EnumInput<Enum.RenderFidelity>): MeshPart;
	/** @yields @deprecated This item is deprecated. Do not use it for new work. */
	GetBaseCategories(): unknown[];
	/** Returns an array of dictionaries, containing information about various Roblox approved sets. @yields @deprecated Sets have been removed from Roblox. */
	GetBaseSets(): SetInfo[];
	/** Returns the most recently uploaded models in the specified category. @yields @deprecated Sets have been removed from Roblox. */
	GetCollection(categoryId: number): CollectionInfo[];
	/** Retrieves a list of free Decals from the Catalog. @yields @deprecated Use `GetFreeDecalsAsync()` instead. */
	GetFreeDecals(searchText: string, pageNum: number): FreeSearchResult[];
	/** Retrieves a list of free Decals from the Catalog. @yields */
	GetFreeDecalsAsync(searchText: string, pageNum: number): FreeSearchResult[];
	/** Retrieves a list of Free Models from the Catalog. @yields @deprecated Use `GetFreeModelsAsync()` instead. */
	GetFreeModels(searchText: string, pageNum: number): FreeSearchResult[];
	/** Retrieves a list of Free Models from the Catalog. @yields */
	GetFreeModelsAsync(searchText: string, pageNum: number): FreeSearchResult[];
	/** Returns the latest AssetVersionId of an asset for assets created by the place creator. Can be used in combination with `InsertService:LoadAssetVersion()` to load the latest version of a model, even if it gets updated while the game is running. @yields */
	GetLatestAssetVersionAsync(assetId: number): number;
	/** @yields @deprecated This item is deprecated. Do not use it for new work. */
	GetUserCategories(userId: User | number): unknown[];
	/** Returns an array of dictionaries, containing information about sets owned by the user. @yields @deprecated Sets have been removed from Roblox. */
	GetUserSets(userId: User | number): SetInfo[];
	/** Inserts `Instance` into `Workspace`. @deprecated This function has been superseded by `InsertService:LoadAsset()` which should be used in all new work. */
	Insert(instance: Instance): void;
	/** Returns a `Model` containing the asset. @yields */
	LoadAsset(assetId: number): Model;
	/** Returns a model inserted into `InsertService` containing the asset with the given assetVersionId. @yields */
	LoadAssetVersion(assetVersionId: number): Model;
	/** @yields @deprecated This function is a deprecated variant of `InsertService:LoadAsset()` which should be used instead. */
	loadAsset(assetId: number): Model;
}
/** `Instance` is the base class for all classes in the Roblox class hierarchy which can be part of the `DataModel` tree. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Instance) */
interface Instance extends RBXObject {
	readonly _nominal_Instance: unique symbol;
	/** Determines if an `Instance` and its descendants can be cloned using `Instance:Clone()`, and can be saved/published. */
	Archivable: boolean;
	/** The set of capabilities allowed to be used for scripts inside this container. */
	Capabilities: SecurityCapabilities;
	/** A non-unique identifier of the `Instance`. */
	Name: string;
	/** Determines the hierarchical parent of the `Instance`. */
	Parent: Instance | undefined;
	/** When enabled, the instance can only access abilities in its `Capabilities` list. */
	Sandboxed: boolean;
	/** @deprecated This deprecated property is a variant of `Instance.Archivable` which should be used instead. */
	archivable: boolean;
	/** Applies a tag to the instance. */
	AddTag(tag: string): void;
	/** This method destroys all of an instance's children. */
	ClearAllChildren(): void;
	/** Create a copy of an instance and all its descendants, ignoring instances that are not `Archivable`. */
	Clone<T extends Instance>(this: T): T;
	/** Sets the `Instance.Parent` property to `nil`, locks the `Instance.Parent` property, disconnects all connections, and calls `Destroy()` on all children. */
	Destroy(): void;
	/** Returns the first ancestor of the `Instance` whose `Instance.Name` is equal to the given name. */
	FindFirstAncestor(name: string): Instance | undefined;
	/** Returns the first ancestor of the `Instance` whose `Object.ClassName` is equal to the given className. */
	FindFirstAncestorOfClass<T extends keyof Instances>(className: T): Instances[T] | undefined;
	/** Returns the first ancestor of the `Instance` for whom `Object:IsA()` returns true for the given className. */
	FindFirstAncestorWhichIsA<T extends keyof Instances>(className: T): Instances[T] | undefined;
	/** Returns the first child of the `Instance` found with the given name. */
	FindFirstChild(name: string | number, recursive?: boolean): Instance | undefined;
	/** Returns the first child of the `Instance` whose `ClassName` is equal to the given class name. */
	FindFirstChildOfClass<T extends keyof Instances>(className: T): Instances[T] | undefined;
	/** Returns the first child of the `Instance` for whom `Object:IsA()` returns true for the given className. */
	FindFirstChildWhichIsA<T extends keyof Instances>(className: T, recursive?: boolean): Instances[T] | undefined;
	/** Returns the first descendant found with the given `Instance.Name`. */
	FindFirstDescendant(name: string): Instance | undefined;
	/** Returns the `Actor` associated with the Instance, if any. */
	GetActor(): Actor | undefined;
	/** Returns the value which has been assigned to the given attribute name. */
	GetAttribute(attribute: string): AttributeValue | undefined;
	/** Returns an event that fires when the given attribute changes. */
	GetAttributeChangedSignal(attribute: string): RBXScriptSignal<() => void>;
	/** Returns a dictionary of the instance's attributes. */
	GetAttributes(): Map<string, AttributeValue>;
	/** Returns an array containing all of the instance's children. */
	GetChildren(): Instance[];
	/** Returns an array containing all of the descendants of the instance. */
	GetDescendants(): Instance[];
	/** Returns a string describing the instance's ancestry. */
	GetFullName(): string;
	/** Returns the styled or explicitly modified value of the specified property, or else the default property value if it hasn't been styled/modified. */
	GetStyled(name: string, selector?: string): unknown;
	/** Returns an event that fires when the given style property changes on the instance. */
	GetStyledPropertyChangedSignal(property: string): RBXScriptSignal<() => void>;
	/** Gets an array of all tags applied to the instance. */
	GetTags(): string[];
	/** Check whether the instance has a given tag. */
	HasTag(tag: string): boolean;
	/** Returns true if an `Instance` is an ancestor of the given descendant. */
	IsAncestorOf(descendant: Instance): boolean;
	/** Returns `true` if an `Instance` is a descendant of the given ancestor. */
	IsDescendantOf(ancestor: Instance): boolean;
	/** Returns `true` if the value stored in the specified property is not equal to the code-instantiated default. */
	IsPropertyModified(property: string): boolean;
	/** Returns an array containing all descendants of the instance that match the `selector` string. */
	QueryDescendants<T extends keyof Instances>(selector: T): Instances[T][];
	QueryDescendants(selector: string): Instance[];
	/** Sets the object's `Parent` to `nil`, and does the same for all its descendants. @deprecated This item is deprecated in favor of `Instance:Destroy()` and `Instance:ClearAllChildren()`. If you must remove an object from the game, and wish to use the object later, set its `Parent` property to `nil` instead of using this method. */
	Remove(): void;
	/** Removes a tag from the instance. */
	RemoveTag(tag: string): void;
	/** Resets a property to its default value. */
	ResetPropertyToDefault(property: string): void;
	/** Sets the attribute with the given name to the given value. */
	SetAttribute(attribute: string, value: AttributeValue | undefined): void;
	/** Returns the child of the `Instance` with the given name. If the child does not exist, it will yield the current thread until it does. */
	WaitForChild(name: string | number): Instance;
	WaitForChild(name: string | number, timeOut: number): Instance | undefined;
	/** @deprecated This deprecated function is a variant of `Instance:Clone()` which should be used instead. */
	clone<T extends Instance>(this: T): T;
	/** @deprecated This deprecated function is a variant of `Instance:Destroy()` which should be used instead. */
	destroy(): void;
	/** @deprecated This deprecated function is a variant of `Instance:FindFirstChild()` which should be used instead. */
	findFirstChild(name: string, recursive?: boolean): Instance | undefined;
	/** @deprecated This deprecated function is a variant of `Instance:GetChildren()` which should be used instead. */
	getChildren(): Instance[];
	/** @deprecated This deprecated function is a variant of `Instance:IsDescendantOf()` which should be used instead. */
	isDescendantOf(ancestor: Instance): boolean;
	/** @deprecated This deprecated function is a variant of `Instance:Remove()` which has also been deprecated. Neither function should be used in new work. */
	remove(): void;
	/** Fires when the `Instance.Parent` property of this object or one of its ancestors is changed. */
	readonly AncestryChanged: RBXScriptSignal<(child: Instance, parent: Instance | undefined) => void>;
	/** Fires whenever an attribute is changed on the `Instance`. */
	readonly AttributeChanged: RBXScriptSignal<(attribute: string) => void>;
	/** Fires after an object is parented to this `Instance`. */
	readonly ChildAdded: RBXScriptSignal<(child: Instance) => void>;
	/** Fires after a child is removed from this `Instance`. */
	readonly ChildRemoved: RBXScriptSignal<(child: Instance) => void>;
	/** Fires after a descendant is added to the `Instance`. */
	readonly DescendantAdded: RBXScriptSignal<(descendant: Instance) => void>;
	/** Fires immediately before a descendant of the `Instance` is removed. */
	readonly DescendantRemoving: RBXScriptSignal<(descendant: Instance) => void>;
	/** Fires immediately before (or is deferred until after) the instance is destroyed via `Instance:Destroy()`. */
	readonly Destroying: RBXScriptSignal<() => void>;
	/** Fires whenever any style property is changed on the instance, including when a property is set to `nil`. */
	readonly StyledPropertiesChanged: RBXScriptSignal<() => void>;
	/** @deprecated This deprecated event is a variant of `Instance.ChildAdded` which should be used instead. */
	readonly childAdded: RBXScriptSignal<(child: Instance) => void>;
}
/** A base class for all objects that adorn `Instance` classes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InstanceAdornment) */
interface InstanceAdornment extends GuiBase3d {
	readonly _nominal_InstanceAdornment: unique symbol;
	/** Which `Instance` to adorn. */
	Adornee: Instance | undefined;
}
/** A service for interacting with file sync from a plugin. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InstanceFileSyncService) */
interface InstanceFileSyncService extends Instance {
	readonly _nominal_InstanceFileSyncService: unique symbol;
}
/** An IntConstrainedValue is used to store a value which can never be less than MinValue and can never be more than MaxValue. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/IntConstrainedValue) @deprecated The IntConstrainedValue object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
interface IntConstrainedValue extends ValueBase {
	readonly _nominal_IntConstrainedValue: unique symbol;
	/** Hold an `Integer` value between `IntConstrainedValue.MinValue` and `IntConstrainedValue.MaxValue`. Replaced by `IntConstrainedValue.Value`, but still functional. @deprecated The IntConstrainedValue object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	ConstrainedValue: number;
	/** The highest number that the `IntConstrainedValue.Value` property can be. @deprecated The IntConstrainedValue object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	MaxValue: number;
	/** The lowest number that the `IntConstrainedValue.Value` property can be. @deprecated The IntConstrainedValue object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	MinValue: number;
	/** Used to hold an integer value between `IntConstrainedValue.MinValue` and `IntConstrainedValue.MaxValue`. @deprecated The IntConstrainedValue object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	Value: number;
	/** Fired whenever the Value of the IntConstrainedValue is changed. @deprecated The IntConstrainedValue object has been deprecated as developers can now use the `math.clamp()` function to constrain values. */
	readonly Changed: RBXScriptSignal<(value: number) => void>;
	/** @deprecated This deprecated event is a variant of `IntConstrainedValue.Changed` which has also been deprecated. Neither event should be used in new work. */
	readonly changed: RBXScriptSignal<(value: number) => void>;
}
/** A container object for a single integer. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/IntValue) */
interface IntValue extends ValueBase {
	readonly _nominal_IntValue: unique symbol;
	/** Used to hold an integer. */
	Value: number;
	/** Fires whenever the `IntValue.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: number) => void>;
	/** @deprecated This deprecated event is a variant of `IntValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: number) => void>;
}
/** A service that lets you decide how your experience responds to the device trust level of each player. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/IntegrityService) */
interface IntegrityService extends Instance {
	readonly _nominal_IntegrityService: unique symbol;
	/** Decides whether a player can stay in the server once their device trust level is available. */
	EvaluatePlayerDeviceTrust: ((player: Player, measures: PlayerDeviceTrustMeasures) => PlayerDeviceTrustResult | undefined) | undefined;
}
/** Result of parts that have been intersected into a single solid model. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/IntersectOperation) */
interface IntersectOperation extends PartOperation {
	readonly _nominal_IntersectOperation: unique symbol;
}
/** A special version of `Pages` that contains information about a specific category of a user's inventory. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/InventoryPages) */
interface InventoryPages<T = unknown> extends Pages<T> {
	readonly _nominal_InventoryPages: unique symbol;
}
/** The base class for joints. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/JointInstance) */
interface JointInstance extends Instance {
	readonly _nominal_JointInstance: unique symbol;
	/** Determines if the joint is currently active in the world. */
	readonly Active: boolean;
	/** Determines how the offset point is attached to `JointInstance.Part0`. */
	C0: CFrame;
	/** Subtracted from the `C0` property to create an offset point for `Part1`. */
	C1: CFrame;
	/** Sets whether the joint is active or not. */
	Enabled: boolean;
	/** The first `BasePart` that the joint connects. */
	Part0: BasePart | undefined;
	/** The second `BasePart` that the joint connects. */
	Part1: BasePart | undefined;
	/** @deprecated This deprecated property is a variant of `Part1` which should be used instead. */
	part1: BasePart | undefined;
}
/** A service that stores joints created by surface connections. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/JointsService) @deprecated This service has been deprecated in favor of constraints which should be used for surface connections instead */
interface JointsService extends Instance {
	readonly _nominal_JointsService: unique symbol;
	/** Will remove any 'create joints' that were made visible via the `JointsService:ShowPermissibleJoints()` method. */
	ClearJoinAfterMoveJoints(): void;
	/** Updates all visible joints for the parts assigned by the `JointsService:SetJoinAfterMoveTarget()` and `JointsService:SetJoinAfterMoveInstance()` methods. */
	CreateJoinAfterMoveJoints(): void;
	/** Sets the PVInstance that will be connected with the target PVInstance specified by `JointsService:SetJoinAfterMoveTarget()`. */
	SetJoinAfterMoveInstance(joinInstance: Instance): void;
	/** Sets the PVInstance that will be connected with the PVInstance specified by `JointsService:SetJoinAfterMoveInstance()`. */
	SetJoinAfterMoveTarget(joinTarget: Instance): void;
	/** When used it will visibly display a potential surface connection between the two `BasePart`, which were set with `JointsService:SetJoinAfterMoveTarget()` and `JointsService:SetJoinAfterMoveInstance()`. */
	ShowPermissibleJoints(): void;
}
/** Service that maintains keyboard state, `TextBox` focus, and clipboard access; scripts read keyboard input through `UserInputService` instead. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/KeyboardService) */
interface KeyboardService extends Instance {
	readonly _nominal_KeyboardService: unique symbol;
}
/** A Keyframe holds the `Poses` applied to joints in a `Model` at a given point of time in an animation. `Keyframes` are interpolated between during animation playback. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Keyframe) */
interface Keyframe extends Instance {
	readonly _nominal_Keyframe: unique symbol;
	/** The `Keyframe` time position (in seconds) in an animation. This determines the time at which the `Poses` inside the keyframe will be shown. */
	Time: number;
	/** Adds a `KeyframeMarker` to the `Keyframe` by parenting it to the keyframe. */
	AddMarker(marker: Instance): void;
	/** Adds a `Pose` to the `Keyframe` by parenting it to the keyframe. */
	AddPose(pose: Instance): void;
	/** Returns an array containing all `KeyframeMarkers` that have been added to the `Keyframe`. */
	GetMarkers(): KeyframeMarker[];
	/** Returns an array containing all `Poses` that have been added to a `Keyframe`. */
	GetPoses(): Pose[];
	/** Removes a `KeyframeMarker` from the `Keyframe` by settings its `Instance.Parent` to `nil`. */
	RemoveMarker(marker: Instance): void;
	/** Removes a `Pose` from the `Keyframe` by setting its `Instance.Parent` to `nil`. */
	RemovePose(pose: Instance): void;
}
/** An instance meant to represent an event that will eventually be fired when a `Keyframe` is hit. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/KeyframeMarker) */
interface KeyframeMarker extends Instance {
	readonly _nominal_KeyframeMarker: unique symbol;
	/** A value that is specified for a `KeyframeMarker`. */
	Value: string;
}
/** This object stores all of the `Keyframes` and other data for the animation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/KeyframeSequence) */
interface KeyframeSequence extends AnimationClip {
	readonly _nominal_KeyframeSequence: unique symbol;
	/** Adds a `Keyframe` to the `KeyframeSequence` by parenting it to the `KeyframeSequence`. */
	AddKeyframe(keyframe: Instance): void;
	/** Returns an array that contains all `Keyframes` contained in a `KeyframeSequence`. */
	GetKeyframes(): Keyframe[];
	/** This method removes a `Keyframe` from the `KeyframeSequence` by setting its parent to `nil`. */
	RemoveKeyframe(keyframe: Instance): void;
}
/** Provides functions to load and preview `KeyframeSequence`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/KeyframeSequenceProvider) @deprecated This service is deprecated and does not support the newer `AnimationClip`. It's recommended to use `AnimationClipProvider` instead. */
interface KeyframeSequenceProvider extends Instance {
	readonly _nominal_KeyframeSequenceProvider: unique symbol;
	/** This function returns an `InventoryPages` object which can be used to iterate over animations owned by a specific user. @yields @deprecated */
	GetAnimations(userId: User | number): InventoryPages;
	/** This function returns an `InventoryPages` object which can be used to iterate over animations owned by a specific user. @yields */
	GetAnimationsAsync(userId: User | number): InventoryPages;
	/** Returns a KeyframeSequence based on the specified assetId asynchronously. @yields */
	GetKeyframeSequenceAsync(assetId: string): KeyframeSequence;
	/** Generates a temporary asset ID from a `KeyframeSequence` that can be used for localized testing of an animation. Generates an _active://_ URL. */
	RegisterActiveKeyframeSequence(keyframeSequence: Instance): string;
	/** Generates a temporary asset ID from a `KeyframeSequence` that can be used for localized testing of an animation. Generates a hash. */
	RegisterKeyframeSequence(keyframeSequence: Instance): string;
}
/** The base class of 2D UI containers which render `GuiObjects` in layers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LayerCollector) */
interface LayerCollector extends GuiBase2d {
	readonly _nominal_LayerCollector: unique symbol;
	/** Toggles the visibility of this `LayerCollector`. */
	Enabled: boolean;
	/** Determines if the `LayerCollector` resets (deletes itself and re-clones into the player's `PlayerGui`) every time the player's character respawns. */
	ResetOnSpawn: boolean;
	/** Controls how `GuiObject.ZIndex` behaves on all descendants of this `LayerCollector`. */
	ZIndexBehavior: Enum.ZIndexBehavior;
	/** @deprecated This method should not be used for new work. */
	GetLayoutNodeTree(): object;
}
/** Light is a root class for dynamic lighting related objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Light) */
interface Light extends Instance {
	readonly _nominal_Light: unique symbol;
	/** Sets how bright the emitted light is, defaults to 1. */
	Brightness: number;
	/** The color of the emitted light. */
	Color: Color3;
	/** If set to true, light will be emitted from the source object. */
	Enabled: boolean;
	/** If set to true, will project shadows if light is blocked by an obstacle. */
	Shadows: boolean;
}
/** The `Lighting` service controls global lighting in an experience. It includes a range of adjustable properties that you can use to change how lighting appears and interacts with other objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Lighting) */
interface Lighting extends Instance {
	readonly _nominal_Lighting: unique symbol;
	/** The lighting hue applied to areas that are occluded from the sky, such as indoor areas. */
	Ambient: Color3;
	/** The intensity of illumination in the place. */
	Brightness: number;
	/** A numerical representation (in hours) of the current time of day used by `Lighting`. */
	ClockTime: number;
	/** The hue represented in light reflected in the opposite surfaces to those facing the sun or moon. */
	ColorShift_Bottom: Color3;
	/** The hue represented in light reflected from surfaces facing the sun or moon. */
	ColorShift_Top: Color3;
	/** Ambient light that is derived from the environment. */
	EnvironmentDiffuseScale: number;
	/** Specular light derived from environment. */
	EnvironmentSpecularScale: number;
	/** The exposure compensation value. */
	ExposureCompensation: number;
	/** A `Color3` value giving the hue of `Lighting` fog. */
	FogColor: Color3;
	/** The depth from the `Workspace.CurrentCamera`, in studs, at which fog will be completely opaque. */
	FogEnd: number;
	/** The depth from the `Workspace.CurrentCamera`, in studs, at which fog begins to show. */
	FogStart: number;
	/** The geographic latitude, in degrees, of the scene, influencing the result of `Lighting` time on the position of the sun and moon. */
	GeographicLatitude: number;
	/** Toggles voxel-based dynamic lighting for the place. */
	GlobalShadows: boolean;
	/** The artistic intent behind lighting in the experience. */
	LightingStyle: Enum.LightingStyle;
	/** The lighting hue applied to outdoor areas. */
	OutdoorAmbient: Color3;
	/** Determines whether outlines are enabled or disabled in a place. @deprecated This item is no longer supported as the outlines feature was removed from the Roblox platform. */
	Outlines: boolean;
	/** Indicates whether you prefer lighting/shading quality or view distance to scale down first. */
	PrioritizeLightingQuality: boolean;
	/** This is supposed to change the color of player shadows, but currently doesn't do anything. @deprecated This item is deprecated and has no current functionality. Do not use it for new work. */
	ShadowColor: Color3;
	/** Controls how blurry the shadows are. */
	ShadowSoftness: number;
	/** A 24-hour string representation of the current time of day used by `Lighting`. */
	TimeOfDay: string;
	/** Returns the number of minutes that have passed after midnight for the purposes of lighting. */
	GetMinutesAfterMidnight(): number;
	/** Returns a `Vector3` representing the direction of the moon. */
	GetMoonDirection(): Vector3;
	/** Returns the moon's current phase. @deprecated There is currently no way to change the moon's phase, and thus this method should not be used. */
	GetMoonPhase(): number;
	/** Returns a `Vector3` representing the direction of the sun. */
	GetSunDirection(): Vector3;
	/** Sets `TimeOfDay` and `ClockTime` to the given number of minutes after midnight. */
	SetMinutesAfterMidnight(minutes: number): void;
	/** @deprecated This method is a deprecated variant of `Lighting:GetMinutesAfterMidnight()` which should be used instead. */
	getMinutesAfterMidnight(): number;
	/** @deprecated This method is a deprecated variant of `Lighting:SetMinutesAfterMidnight()` which should be used instead. */
	setMinutesAfterMidnight(minutes: number): void;
	/** This event fires when a `Lighting` property is changed or a `Sky` is added or removed from `Lighting`. */
	readonly LightingChanged: RBXScriptSignal<(skyChanged: boolean) => void>;
}
/** Applies a force along the theoretical line connecting its two `Attachments`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LineForce) */
interface LineForce extends Constraint {
	readonly _nominal_LineForce: unique symbol;
	/** Whether force is applied at the center of mass of the parent assembly. */
	ApplyAtCenterOfMass: boolean;
	/** When `true`, the force magnitude is multiplied by the inverse square of the distance. */
	InverseSquareLaw: boolean;
	/** The magnitude of the force. */
	Magnitude: number;
	/** Maximum absolute force that can be applied. */
	MaxForce: number;
	/** Enables an equal and opposite reaction force on the parent of `Attachment1`. */
	ReactionForceEnabled: boolean;
}
/** A line-shaped handle that can be adorned to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LineHandleAdornment) */
interface LineHandleAdornment extends HandleAdornment {
	readonly _nominal_LineHandleAdornment: unique symbol;
	/** Length of the line. */
	Length: number;
	/** Thickness of the line in pixels. */
	Thickness: number;
}
/** Applies force on an assembly to maintain a constant linear velocity. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LinearVelocity) */
interface LinearVelocity extends Constraint {
	readonly _nominal_LinearVelocity: unique symbol;
	/** Determines how the constraint force will be limited. */
	ForceLimitMode: Enum.ForceLimitMode;
	/** Determines if the constraint force will be limited or if the physics solver can apply an unlimited force to achieve the target velocity. */
	ForceLimitsEnabled: boolean;
	/** The normalized `Vector3` direction for constraining the velocity along a line. */
	LineDirection: Vector3;
	/** Float value of the velocity when `VelocityConstraintMode` is set to `Line`. */
	LineVelocity: number;
	/** Maximum force along each axis that the constraint can apply to achieve the vector velocity. Only used if `ForceLimitsEnabled` is `true`, `ForceLimitMode` is `PerAxis`, and `VelocityConstraintMode` is `Vector`. */
	MaxAxesForce: Vector3;
	/** Maximum magnitude of the force vector the constraint can apply. */
	MaxForce: number;
	/** Maximum force along each axis that the constraint can apply to achieve the plane velocity. Only used if `ForceLimitsEnabled` is `true`, `ForceLimitMode` is `PerAxis`, and `VelocityConstraintMode` is `Plane`. */
	MaxPlanarAxesForce: Vector2;
	/** `Vector2` value of the velocity in each tangent direction of the plane. */
	PlaneVelocity: Vector2;
	/** The primary axis in the plane, when `VelocityConstraintMode` is set to `Plane`. */
	PrimaryTangentAxis: Vector3;
	/** Determines whether an equal and opposite reaction force is also applied to the assembly of `Attachment1` when `RelativeTo` is `Attachment1`. */
	ReactionForceEnabled: boolean;
	/** Sets the `ActuatorRelativeTo` property for the constraint. */
	RelativeTo: Enum.ActuatorRelativeTo;
	/** The secondary axis in the plane, when `VelocityConstraintMode` is set to `Plane`. */
	SecondaryTangentAxis: Vector3;
	/** `Vector3` velocity value when `VelocityConstraintMode` is set to `Vector`. */
	VectorVelocity: Vector3;
	/** The mode of the constraint. */
	VelocityConstraintMode: Enum.VelocityConstraintMode;
}
/** An object that contains and runs Luau code on the client (player's device) instead of the server. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LocalScript) */
interface LocalScript extends Script {
	readonly _nominal_LocalScript: unique symbol;
}
/** Handles automated translation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LocalizationService) */
interface LocalizationService extends Instance {
	readonly _nominal_LocalizationService: unique symbol;
	/** The locale ID used for localizing core and internal features. */
	readonly RobloxLocaleId: string;
	/** The locale ID that the local player has set for their operating system. */
	readonly SystemLocaleId: string;
	/** Returns a list of `LocalizationTable` objects used for localizing core scripts. */
	GetCorescriptLocalizations(): LocalizationTable[];
	/** Returns country/region code string according to player's client IP geolocation. @yields */
	GetCountryRegionForPlayerAsync(player: Player): string;
	/** Gets all entries used for automated localization. */
	GetTableEntries(instance?: Instance): LocalizationEntry[][];
	/** Yields until the cloud `LocalizationTable` for the argument locale has been loaded - if available. Returns a `Translator` instance to be used for translations for the provided locale. @yields */
	GetTranslatorForLocaleAsync(locale: string): Translator;
	/** Returns a `Translator` to be used for translations using the locale data loaded. @deprecated This function has been deprecated by `LocalizationService:GetTranslatorForPlayerAsync()`, which functions similarly except that it yields until the cloud table has loaded. Please use it in new work instead. */
	GetTranslatorForPlayer(player: Player): Translator;
	/** Yields until the cloud `LocalizationTable` for the player's locale has been loaded - if available. Returns a `Translator` instance to be used for translations for the provided locale. @yields */
	GetTranslatorForPlayerAsync(player: Player): Translator;
}
/** A LocalizationTable is a database of translations. It contains source strings and translations for various languages. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LocalizationTable) */
interface LocalizationTable extends Instance {
	readonly _nominal_LocalizationTable: unique symbol;
	/** The default IETF tag to use if the ''languageKey'' parameter is excluded from the `LocalizationTable:GetString()` method. @deprecated This item has been superseded by `LocalizationTable.SourceLocaleId` which should be used in all new work. */
	DevelopmentLanguage: string;
	/** The object that is being targeted for localization by this table. Localization is applied to it and all of it's descendants. @deprecated This item is deprecated. Do not use it for new work. */
	Root: Instance | undefined;
	/** The locale of source strings. */
	SourceLocaleId: string;
	/** Returns the contents of the `LocalizationTable` serialized as a JSON string. @deprecated This item has been superseded by `LocalizationTable:GetEntries()` which should be used in all new work. */
	GetContents(): string;
	/** Returns an array of dictionaries, where each dictionary represents an entry of localization data. */
	GetEntries(): LocalizationEntry[];
	/** Returns a translation based on the specified language and key. @deprecated This item has been superseded by `LocalizationTable:GetTranslator()` which should be used in all new work. */
	GetString(targetLocaleId: string, key: string): string;
	/** Returns a `Translator` for entries in this LocalizationTable, in the specified locale. */
	GetTranslator(localeId: string): Translator;
	/** Removes an entry from the LocalizationTable, using the specified `key`, `source`, and `context` to narrow down the specific entry to be removed. */
	RemoveEntry(key: string, source: string, context: string): void;
	/** Removes a single language translation from the LocalizationTable, using the provided `key`, `source`, `context`, and `localeId` to narrow down the specific entry to be removed. */
	RemoveEntryValue(key: string, source: string, context: string, localeId: string): void;
	/** Deprecated in favor of `LocalizationTable:RemoveEntry()`. @deprecated This item has been superseded by `LocalizationTable:RemoveEntry()` which should be used in all new work */
	RemoveKey(key: string): void;
	/** Removes all translations from the LocalizationTable with the specified localeId. */
	RemoveTargetLocale(localeId: string): void;
	/** Sets the contents of the LocalizationTable, via the legacy JSON format. @deprecated This item has been superseded by `LocalizationTable:SetEntries()` which should be used in all new work */
	SetContents(contents: string): void;
	/** Sets the contents of the LocalizationTable. */
	SetEntries(entries: readonly LocalizationEntryInput[]): void;
	/** Sets the translation `text` for the `targetLocaleId` locale on the entry identified by `key`, creating the entry if it doesn't exist. @deprecated This item has been superseded by `LocalizationTable:SetEntries()` which should be used in all new work. */
	SetEntry(key: string, targetLocaleId: string, text: string): void;
	/** Sets the Context field of a LocalizationTable entry to `newContext`, using the specified `key`, `source`, and `context` to narrow down the entry that will have this change applied. */
	SetEntryContext(key: string, source: string, context: string, newContext: string): void;
	/** Sets the Example field of a LocalizationTable entry to `example`, using the specified `key`, `source`, and `context` to narrow down the entry that will have this change applied. */
	SetEntryExample(key: string, source: string, context: string, example: string): void;
	/** Sets the Key field of a LocalizationTable entry to `newKey`, using the specified `key`, `source`, and `context` to narrow down the entry that will have this change applied. */
	SetEntryKey(key: string, source: string, context: string, newKey: string): void;
	/** Sets the Source field of a LocalizationTable entry to `newSource`, using the specified `key`, `source`, and `context` to narrow down the entry that will have this change applied. */
	SetEntrySource(key: string, source: string, context: string, newSource: string): void;
	/** Sets the text of the specified localeId in a LocalizationTable entry, using the specified `key`, `source`, and `context` to narrow down the entry that will have this change applied. */
	SetEntryValue(key: string, source: string, context: string, localeId: string, text: string): void;
}
/** A service that allows you to read outputted text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LogService) */
interface LogService extends Instance {
	readonly _nominal_LogService: unique symbol;
	/** Clears Roblox Studio's Output window. */
	ClearOutput(): void;
	/** Logs a message at the `MessageType.MessageError` level and throws a structured error with optional context. */
	Error(message: string, context?: LogContext): void;
	/** Returns a table of tables, each with the message string, message type, and timestamp of a message that the client displays in the Output window. */
	GetLogHistory(): LogInfo[];
	/** Returns the log history of another participant's client, or of the server, during a Team Test session. @yields */
	GetLogHistoryAsync(user: User | number): LogInfo[];
	/** Returns a top-level `Logger` with the given name, creating it if it does not already exist. */
	GetLogger(name: string): Logger;
	/** Logs a message at the `MessageType.MessageInfo` level with optional structured context. */
	Info(message: string, context?: LogContext): void;
	/** Logs a message at the specified level with optional structured context. */
	Log(messageType: EnumInput<Enum.MessageType>, message: string, context?: LogContext): void;
	/** Logs a message at the `MessageType.MessageOutput` level with optional structured context. */
	Output(message: string, context?: LogContext): void;
	/** Logs a message at the `MessageType.MessageWarning` level with optional structured context. */
	Warn(message: string, context?: LogContext): void;
	/** Fires when the client outputs text. */
	readonly MessageOut: RBXScriptSignal<(message: string, messageType: Enum.MessageType, context: Map<string, unknown> | undefined) => void>;
}
/** A named logger that emits structured log entries scoped to a hierarchical path. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Logger) */
interface Logger extends RBXObject {
	readonly _nominal_Logger: unique symbol;
	/** The dot-joined path of this logger from the root logger. */
	readonly FullPath: string;
	/** The name segment of this logger within its parent. */
	readonly Name: string;
	/** Logs a message at the `MessageType.MessageError` level with optional structured context. */
	Error(message: string, context?: LogContext): void;
	/** Returns a child logger with the given name, creating it if it does not already exist. */
	GetLogger(name: string): Logger;
	/** Logs a message at the `MessageType.MessageInfo` level with optional structured context. */
	Info(message: string, context?: LogContext): void;
	/** Logs a message at the specified level with optional structured context. */
	Log(messageType: EnumInput<Enum.MessageType>, message: string, context?: LogContext): void;
	/** Logs a message at the `MessageType.MessageOutput` level with optional structured context. */
	Output(message: string, context?: LogContext): void;
	/** Logs a message at the `MessageType.MessageWarning` level with optional structured context. */
	Warn(message: string, context?: LogContext): void;
	/** Fires when a message is logged through this logger or any of its descendants. */
	readonly MessageOut: RBXScriptSignal<(message: string, messageType: Enum.MessageType, context: Map<string, unknown> | undefined) => void>;
}
/** An internal service whose functionality is not available to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LoginService) */
interface LoginService extends Instance {
	readonly _nominal_LoginService: unique symbol;
}
/** Settings related to how the engine handles Luau, its dialect of Lua. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LuaSettings) */
interface LuaSettings extends Instance {
	readonly _nominal_LuaSettings: unique symbol;
}
/** The base class for all objects which contain Luau code. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LuaSourceContainer) */
interface LuaSourceContainer extends Instance {
	readonly _nominal_LuaSourceContainer: unique symbol;
}
/** An internal service, which is responsible for retrieving HTTP data from websites. Used by a range of services, including `MarketplaceService`, `InsertService` and `HttpService`. Its functions cannot be accessed by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/LuaWebService) */
interface LuaWebService extends Instance {
	readonly _nominal_LuaWebService: unique symbol;
}
/** A service that runs in-engine machine learning inference by loading model bundles and creating inference sessions. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MLService) */
interface MLService extends Instance {
	readonly _nominal_MLService: unique symbol;
	/** Creates an `MLSession` for the model bundle identified by the given asset ID. @yields */
	CreateSessionAsync(assetId: string): MLSession;
}
/** A machine-learning inference session that wraps a single loaded model and runs it through `MLSession:ForwardAsync()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MLSession) */
interface MLSession extends RBXObject {
	readonly _nominal_MLSession: unique symbol;
	/** Runs the session's model on the given input and asynchronously returns the model's output. @yields */
	ForwardAsync(data: ReadonlyMap<string, TensorInput> | Record<string, TensorInput>): Map<string, Tensor>;
}
/** Describes the appearance of a makeup item for the `HumanoidDescription`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MakeupDescription) */
interface MakeupDescription extends Instance {
	readonly _nominal_MakeupDescription: unique symbol;
	/** The asset ID that should be applied when applying this `MakeupDescription`. */
	AssetId: number;
	/** A reference to the `Instance` that should be used when applying this `MakeupDescription`. */
	Instance: Instance | undefined;
	/** The `MakeupType` of the makeup item referred to by this description. */
	MakeupType: Enum.MakeupType;
	/** The layering sort order for the makeup item. */
	Order: number;
	/** Returns the applied makeup `Instance`. */
	GetAppliedInstance(): Instance | undefined;
}
/** ManualGlue is a joint created in a similar manner to the `ManualWeld` class. It functions identically to the `Glue` class. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ManualGlue) @deprecated */
interface ManualGlue extends ManualSurfaceJointInstance {
	readonly _nominal_ManualGlue: unique symbol;
}
/** ManualSurfaceJointInstance is the base class for `ManualGlue` and `ManualWeld`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ManualSurfaceJointInstance) @deprecated */
interface ManualSurfaceJointInstance extends JointInstance {
	readonly _nominal_ManualSurfaceJointInstance: unique symbol;
}
/** Holds two parts together and functions identically to `Weld`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ManualWeld) @deprecated */
interface ManualWeld extends ManualSurfaceJointInstance {
	readonly _nominal_ManualWeld: unique symbol;
}
/** Represents a list of strings markers in chronological order. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MarkerCurve) */
interface MarkerCurve extends Instance {
	readonly _nominal_MarkerCurve: unique symbol;
	/** Returns the number of markers in the MarkerCurve. */
	readonly Length: number;
	/** Returns the time and string value of the marker at the provided index. */
	GetMarkerAtIndex(index: number): object;
	/** Returns the time and string value of all markers in the MarkerCurve. */
	GetMarkers(): object[];
	/** Inserts a marker with the provided string value at the provided time. */
	InsertMarkerAtTime(time: number, marker: string): [added: boolean, index: number];
	/** Remove several markers in the MarkerCurve starting at the provided index. */
	RemoveMarkerAtIndex(startingIndex: number, count?: number): number;
}
/** The service responsible for in-experience transactions. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MarketplaceService) */
interface MarketplaceService extends Instance {
	readonly _nominal_MarketplaceService: unique symbol;
	/** Registers a callback to process receipts of a specific type. */
	BindReceiptHandler(transactionType: EnumInput<Enum.ReceiptType>, handler: (receiptInfo: BoundReceiptInfo) => Enum.ReceiptDecision, filter?: readonly number[]): RBXScriptConnection;
	/** Returns a `Pages` object which contains information for all of the current experience's developer products. @yields */
	GetDeveloperProductsAsync(): Pages<DeveloperProductInfo>;
	/** Returns the product information of an asset using its asset ID. @yields @deprecated This method has been superseded by `GetProductInfoAsync()`. */
	GetProductInfo(assetId: number, infoType?: Enum.InfoType.Asset): AssetProductInfo;
	GetProductInfo(productId: number, infoType: Enum.InfoType.Product): DeveloperProductInfo;
	GetProductInfo(passId: number, infoType: Enum.InfoType.GamePass): GamePassProductInfo;
	GetProductInfo(id: number, infoType: EnumInput<Enum.InfoType>): ProductInfo;
	/** Returns the product information of an asset using its asset ID. @yields */
	GetProductInfoAsync(assetId: number, infoType?: Enum.InfoType.Asset): AssetProductInfo;
	GetProductInfoAsync(productId: number, infoType: Enum.InfoType.Product): DeveloperProductInfo;
	GetProductInfoAsync(passId: number, infoType: Enum.InfoType.GamePass): GamePassProductInfo;
	GetProductInfoAsync(id: number, infoType: EnumInput<Enum.InfoType>): ProductInfo;
	/** Returns the subscription details for the given user for the Roblox Subscription ecosystem. @yields */
	GetRobloxSubscriptionDetailsAsync(user: Player): RobloxSubscriptionDetails;
	/** Returns the product information of a subscription for the given `subscriptionId`. @yields */
	GetSubscriptionProductInfoAsync(subscriptionId: string): SubscriptionInfo;
	/** Returns a table that contains the details of the user's subscription for a given `subscriptionId`. @yields */
	GetUserSubscriptionDetailsAsync(user: Player, subscriptionId: string): UserSubscriptionDetails;
	/** Returns an `Array` that contains up to one year of the user's subscription payment history for the given `subscriptionId`. @yields */
	GetUserSubscriptionPaymentHistoryAsync(user: Player, subscriptionId: string): UserSubscriptionPaymentHistory[];
	/** Returns a `table` that contains the subscription status of the user for the given `subscriptionId`. @yields */
	GetUserSubscriptionStatusAsync(user: Player, subscriptionId: string): UserSubscriptionStatus;
	/** Returns the regionalized price levels of users, representing the recommended price for an item in each user's regional market. @yields */
	GetUsersPriceLevelsAsync(userIds: readonly number[]): PriceLevelInfo[];
	/** Opens a personalized in-game Shop for the given player. */
	OpenShop(player: Player): void;
	/** Returns whether the given user has the given asset. @yields @deprecated This method has been superseded by `PlayerOwnsAssetAsync()`. */
	PlayerOwnsAsset(player: Player, assetId: number): boolean;
	/** Returns whether the given user has the given asset. @yields */
	PlayerOwnsAssetAsync(player: Player, assetId: number): boolean;
	/** Returns whether the given player owns the given bundle. @yields @deprecated This method has been superseded by `PlayerOwnsBundleAsync()`. */
	PlayerOwnsBundle(player: Player, bundleId: number): boolean;
	/** Returns whether the given player owns the given bundle. @yields */
	PlayerOwnsBundleAsync(player: Player, bundleId: number): boolean;
	/** Prompts a user to purchase multiple avatar items with the given `assetId` or `bundleId`. */
	PromptBulkPurchase(player: Player, lineItems: readonly PromptBulkPurchaseItem[], options: object): void;
	/** Prompts a user to purchase a bundle with the given `bundleId`. */
	PromptBundlePurchase(player: Player, bundleId: number): void;
	/** Prompts a user to cancel a subscription for the given `subscriptionId`. */
	PromptCancelSubscription(user: Player, subscriptionId: string): void;
	/** Prompts a user to purchase a pass with the given `gamePassId`. */
	PromptGamePassPurchase(player: Player, gamePassId: number): void;
	/** Prompts a user to purchase Roblox Premium. @deprecated This method has been superseded by `PromptRobloxSubscriptionPurchase()`. */
	PromptPremiumPurchase(player: Player): void;
	/** Prompts a user to purchase a developer product with the given `productId`. */
	PromptProductPurchase(player: Player, productId: number, equipIfPurchased?: boolean, currencyType?: EnumInput<Enum.CurrencyType>): void;
	/** Prompts a user to purchase an item with the given `assetId`. Does not work for USD Creator Store purchases. */
	PromptPurchase(player: Player, assetId: number, equipIfPurchased?: boolean, currencyType?: EnumInput<Enum.CurrencyType>): void;
	/** Prompts a user to purchase a Roblox Plus subscription. */
	PromptRobloxSubscriptionPurchase(user: Player): void;
	/** Initiates a Robux transfer from the sender to another user. @yields */
	PromptRobuxTransferAsync(sender: Player, receiverUserId: number, amount: number): string;
	/** Prompts a user to purchase a subscription for the given `subscriptionId`. */
	PromptSubscriptionPurchase(user: Player, subscriptionId: string): void;
	/** Prompts a user to purchase a VIP server for the current experience. */
	PromptVIPServerPurchase(player: Player): void;
	/** Takes a list of product IDs and returns a personalized ordered list of those products. @yields */
	RankProductsAsync(productIdentifiers: readonly MarketplaceProductIdentifier[]): RankedItem[];
	/** - Takes an array of `InfoType` and returns up to 50 items representing the products a user is most likely to engage with and purchase. @yields */
	RecommendTopProductsAsync(infoTypes: readonly Enum.InfoType[]): RankedItem[];
	/** Returns true if the player with the given `UserId` owns the pass with the given `gamePassId`. @yields */
	UserOwnsGamePassAsync(userId: User | number, gamePassId: number): boolean;
	/** Fires when a purchase prompt for bulk avatar items is closed. */
	readonly PromptBulkPurchaseFinished: RBXScriptSignal<(player: Player, status: Enum.MarketplaceBulkPurchasePromptStatus, results: PromptBulkPurchaseFinishedResults) => void>;
	/** Fires when a bundle purchase prompt closes. */
	readonly PromptBundlePurchaseFinished: RBXScriptSignal<(player: Player, bundleId: number, wasPurchased: boolean) => void>;
	/** Fires when a purchase prompt for a pass is closed. */
	readonly PromptGamePassPurchaseFinished: RBXScriptSignal<(player: Player, gamePassId: number, wasPurchased: boolean) => void>;
	/** Fires when a purchase prompt for Roblox Premium is closed. */
	readonly PromptPremiumPurchaseFinished: RBXScriptSignal<() => void>;
	/** Fires when a purchase prompt for a developer product is closed. Do not use this event to process purchases. */
	readonly PromptProductPurchaseFinished: RBXScriptSignal<(userId: number, productId: number, isPurchased: boolean) => void>;
	/** Fires when a purchase prompt for an affiliate gear sale or other asset is closed. Does not fire for developer product or pass prompts. */
	readonly PromptPurchaseFinished: RBXScriptSignal<(player: Player, assetId: number, isPurchased: boolean) => void>;
	/** Fires when a purchase prompt for Roblox Plus is closed. */
	readonly PromptRobloxSubscriptionPurchaseFinished: RBXScriptSignal<(user: Player, didTryPurchasing: boolean) => void>;
	/** Fires when a purchase prompt for a subscription is closed. */
	readonly PromptSubscriptionPurchaseFinished: RBXScriptSignal<(user: Player, subscriptionId: string, didTryPurchasing: boolean) => void>;
	/** A callback to process receipts of developer product purchases. */
	ProcessReceipt: ((receiptInfo: ReceiptInfo) => Enum.ProductPurchaseDecision) | undefined;
}
/** The service responsible for managing custom matchmaking data. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MatchmakingService) */
interface MatchmakingService extends Instance {
	readonly _nominal_MatchmakingService: unique symbol;
	/** Retrieves the value of a specific server attribute. */
	GetServerAttribute(name: string): LuaTuple<[value: ServerAttributeValue | undefined, errorMessage: string | undefined]>;
	/** Initiates the server attribute schema and its values to test in Studio. */
	InitializeServerAttributesForStudio(serverAttributes: ReadonlyMap<string, ServerAttributeValue> | Record<string, ServerAttributeValue>): LuaTuple<[success: boolean, errorMessage: string | undefined]>;
	/** Assigns a value to a specific server attribute. */
	SetServerAttribute(name: string, value: ServerAttributeValue): LuaTuple<[success: boolean, errorMessage: string | undefined]>;
}
/** The game service responsible for managing materials. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MaterialService) */
interface MaterialService extends Instance {
	readonly _nominal_MaterialService: unique symbol;
	/** Get the override `MaterialVariant` name of specified Material type. */
	GetBaseMaterialOverride(material: EnumInput<Enum.Material>): string;
	/** Get the effective MaterialVariant reference given a name and Material. */
	GetMaterialVariant(material: EnumInput<Enum.Material>, name: string): MaterialVariant | undefined;
	/** Set a `MaterialVariant` name that overrides a built-in material. */
	SetBaseMaterialOverride(material: EnumInput<Enum.Material>, name: string): void;
}
/** Represent a variant of a Material. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MaterialVariant) */
interface MaterialVariant extends Instance {
	readonly _nominal_MaterialVariant: unique symbol;
	/** Determines how the alpha channel of the `MaterialVariant.ColorMap` is used. */
	AlphaMode: Enum.AlphaMode;
	/** Category Material this variant belongs to. */
	readonly BaseMaterial: Enum.Material;
	/** Determines the physical properties of parts whose material resolves to this variant. */
	CustomPhysicalProperties: PhysicalProperties;
	/** Determines the strength of emissive contribution. */
	EmissiveStrength: number;
	/** Determines the tinting color for emissive contribution. */
	EmissiveTint: Color3;
	/** Determines texture tiling method. */
	MaterialPattern: Enum.MaterialPattern;
	/** Determines the scale of textures. */
	StudsPerTile: number;
}
/** Represents a live binding created by `Bind()` on `MemStorageService` that runs a callback whenever a memory-storage key changes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MemStorageConnection) */
interface MemStorageConnection extends Instance {
	readonly _nominal_MemStorageConnection: unique symbol;
}
/** Provides access to a hash map within `MemoryStoreService`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MemoryStoreHashMap) */
interface MemoryStoreHashMap extends Instance {
	readonly _nominal_MemoryStoreHashMap: unique symbol;
	/** Retrieves the value of a key in the hash map. @yields */
	GetAsync<T = unknown>(key: string): T | undefined;
	/** Returns a `MemoryStoreHashMapPages` object for enumerating through items in the hash map. @yields */
	ListItemsAsync(count: number): MemoryStoreHashMapPages;
	/** Removes an item from the hash map. @yields */
	RemoveAsync(key: string): void;
	/** Sets the value of a key in the hash map. @yields */
	SetAsync(key: string, value: unknown, expiration: number): boolean;
	/** Retrieves the value of a key from a hash map and lets you update it to a new value. @yields */
	UpdateAsync<Old = unknown, New = Old>(key: string, transformFunction: (oldValue: Old | undefined) => New | undefined, expiration: number): New | undefined;
}
/** A special type of `Pages` object whose pages contain key-value pairs from a `MemoryStoreHashMap`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MemoryStoreHashMapPages) */
interface MemoryStoreHashMapPages extends Pages<{ key: string; value: unknown }> {
	readonly _nominal_MemoryStoreHashMapPages: unique symbol;
}
/** Provides access to a queue within MemoryStore. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MemoryStoreQueue) */
interface MemoryStoreQueue extends Instance {
	readonly _nominal_MemoryStoreQueue: unique symbol;
	/** Adds an item to the queue. @yields */
	AddAsync(value: unknown, expiration: number, priority?: number): void;
	/** Gets the size of the queue. @yields */
	GetSizeAsync(excludeInvisible?: boolean): number;
	/** Reads one or more items from the queue. @yields */
	ReadAsync<T = unknown>(count: number, allOrNothing?: boolean, waitTimeout?: number): LuaTuple<[items: T[], id: string]>;
	/** Removes an item or items previously read from the queue. @yields */
	RemoveAsync(id: string): void;
}
/** Exposes methods to access specific primitives within MemoryStore. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MemoryStoreService) */
interface MemoryStoreService extends Instance {
	readonly _nominal_MemoryStoreService: unique symbol;
	/** Returns a `MemoryStoreHashMap` instance for the provided name. */
	GetHashMap(name: string): MemoryStoreHashMap;
	/** Returns a `MemoryStoreQueue` instance for the provided name. */
	GetQueue(name: string, invisibilityTimeout?: number): MemoryStoreQueue;
	/** Returns a `MemoryStoreSortedMap` instance for the provided name. */
	GetSortedMap(name: string): MemoryStoreSortedMap;
}
/** Provides access to a sorted map within `MemoryStoreService`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MemoryStoreSortedMap) */
interface MemoryStoreSortedMap extends Instance {
	readonly _nominal_MemoryStoreSortedMap: unique symbol;
	/** Retrieves the value and sort key of a key in the sorted map. @yields */
	GetAsync<T = unknown>(key: string): LuaTuple<[value: T | undefined, sortKey: number | string | undefined]>;
	/** Retrieves items within a sorted range of keys and sort keys. @yields */
	GetRangeAsync(direction: EnumInput<Enum.SortDirection>, count: number, exclusiveLowerBound?: SortedMapBound, exclusiveUpperBound?: SortedMapBound): SortedMapItem[];
	/** Gets the size of the sorted map. @yields */
	GetSizeAsync(): number;
	/** Removes the provided key from the sorted map. @yields */
	RemoveAsync(key: string): void;
	/** Sets the value of a key. @yields */
	SetAsync(key: string, value: unknown, expiration: number, sortKey?: number | string): boolean;
	/** Retrieves the value and sort key of a key from a sorted map and updates it with a new value and sort key. @yields */
	UpdateAsync<Old = unknown, New = Old>(key: string, transformFunction: (oldValue: Old | undefined, oldSortKey: number | string | undefined) => LuaTuple<[value: New | undefined]> | LuaTuple<[value: New | undefined, sortKey: number | string | undefined]>, expiration: number): LuaTuple<[value: New | undefined, sortKey: number | string | undefined]>;
	UpdateAsync<Old = unknown, New = Old>(key: string, transformFunction: (oldValue: Old | undefined, oldSortKey: number | string | undefined) => New | undefined, expiration: number): LuaTuple<[value: New | undefined, sortKey: number | string | undefined]>;
}
/** An internal Roblox service that is responsible for fetching, parsing and caching meshes. This service cannot be used by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MeshContentProvider) */
interface MeshContentProvider extends CacheableContentProvider {
	readonly _nominal_MeshContentProvider: unique symbol;
}
/** A form of `BasePart` that includes a physically simulated custom mesh. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MeshPart) */
interface MeshPart extends TriangleMeshPart {
	readonly _nominal_MeshPart: unique symbol;
	/** Determines whether to render both faces of polygons in the mesh. */
	DoubleSided: boolean;
	/** Deprecated legacy flag associated with the part's `JointOffset`. @deprecated This property is deprecated and should not be used in new work. */
	readonly HasJointOffset: boolean;
	/** Indicates whether the mesh currently applied to the `MeshPart` contains skinning (bone and joint) data. */
	readonly HasSkinnedMesh: boolean;
	/** Deprecated. An offset once used to position a skinned mesh's joints. @deprecated This property is deprecated and should not be used in new work. */
	readonly JointOffset: Vector3;
	/** The mesh that is displayed on the `MeshPart`. Supports asset URIs and `EditableMesh` objects. */
	readonly MeshContent: Content;
	/** The asset URIs of the mesh that is displayed on the `MeshPart`. Reads and writes to `MeshContent`. */
	readonly MeshId: string;
	/** The level of detail used to render the `MeshPart`. */
	RenderFidelity: Enum.RenderFidelity;
	/** The texture applied to the `MeshPart`. Supports asset URIs and `EditableImage` objects. */
	TextureContent: Content;
	/** The texture applied to the `MeshPart`. Reads and writes to `TextureContent`. */
	TextureID: string;
	/** Overwrites the `MeshContent`, `TextureContent`, and collision geometry properties of this `MeshPart` from the given source `meshPart`. */
	ApplyMesh(meshPart: Instance): void;
}
/** Fills the entire screen with a semi-transparent grey background, with centered text in the middle of the screen. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Message) @deprecated With the introduction of Roblox's GUI features hints have been deprecated and `TextLabels` should be used instead for new work. The `TextLabel` object offers a wide range of features for displaying and customizing text that messages do not. */
interface Message extends Instance {
	readonly _nominal_Message: unique symbol;
	/** Sets the text of a `Message` or `Hint`. @deprecated `Messages` and `Hints` have been deprecated; `TextLabels` should be used instead in new work. */
	Text: string;
}
/** Allows servers of the same experience to communicate with each other. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MessagingService) */
interface MessagingService extends Instance {
	readonly _nominal_MessagingService: unique symbol;
	/** Invokes the supplied callback whenever a message is pushed to the topic. @yields */
	PublishAsync(topic: string, message: unknown): void;
	/** Begins listening to the given topic. @yields */
	SubscribeAsync(topic: string, callback: (message: TopicMessage) => void): RBXScriptConnection;
}
/** Models are container objects, meaning they group objects together. They are best used to hold collections of `BaseParts` and have a number of functions that extend their functionality. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Model) */
interface Model extends PVInstance {
	readonly _nominal_Model: unique symbol;
	/** Sets the level of detail on the model for experiences with instance streaming enabled. */
	LevelOfDetail: Enum.ModelLevelOfDetail;
	/** Controls the model streaming behavior on `Models` when instance streaming is enabled. */
	ModelStreamingMode: Enum.ModelStreamingMode;
	/** The primary part of the `Model`, or `nil` if not explicitly set. */
	PrimaryPart: BasePart | undefined;
	/** Determines where the pivot of a `Model` which does not have a set `Model.PrimaryPart` is located. */
	WorldPivot: CFrame;
	/** Sets this model to be persistent for the specified player. `ModelStreamingMode` must be set to `PersistentPerPlayer` for behavior to be changed as a result of addition. */
	AddPersistentPlayer(playerInstance?: Player): void;
	/** Breaks connections between `BaseParts`, including surface connections with any adjacent parts, `WeldConstraints` and all `Welds` and other `JointInstances`. @deprecated */
	BreakJoints(): void;
	/** Returns a description of a volume that contains all parts of a Model. */
	GetBoundingBox(): LuaTuple<[orientation: CFrame, size: Vector3]>;
	/** Returns the size of the smallest bounding box that contains all of the `BaseParts` in the `Model`, aligned with the `Model.PrimaryPart` if it is set. */
	GetExtentsSize(): Vector3;
	/** This value historically returned the CFrame of a central position in the model. @deprecated This function has been deprecated as it did not provide reliable results. You can instead use `Model:GetPrimaryPartCFrame()` to retrieve the `CFrame` of the model's primary part. */
	GetModelCFrame(): CFrame;
	/** Returns the Vector3 size of the Model. @deprecated This item is deprecated. Do not use it for new work. Developers can instead use `Model.GetExtentsSize`. */
	GetModelSize(): Vector3;
	/** Returns all the `Player` objects that this model object is persistent for. Behavior varies based on whether this method is called from a `Script` or a `LocalScript`. */
	GetPersistentPlayers(): Player[];
	/** Returns the `CFrame` of the model's `Model.PrimaryPart`. This function will throw an error if no primary part exists for the `Model`. @deprecated */
	GetPrimaryPartCFrame(): CFrame;
	/** Returns the canonical scale of the model, which defaults to 1 for newly created models and will change as it is scaled via `Model:ScaleTo()`. */
	GetScale(): number;
	/** Goes through all `BaseParts` in the `Model`. If any part's side has a SurfaceType that can make a joint it will create a joint with any adjacent parts. @deprecated This joint type has been deprecated. Don't use it for new work. Use `WeldConstraints` and `HingeConstraints` instead. */
	MakeJoints(): void;
	/** Moves the `PrimaryPart` to the given position. If a primary part has not been specified, the root part of the model will be used. */
	MoveTo(position: Vector3): void;
	/** Makes this model no longer persistent for the specified player. `ModelStreamingMode` must be set to `PersistentPerPlayer` for behavior to be changed as a result of removal. */
	RemovePersistentPlayer(playerInstance?: Player): void;
	/** Resets the rotation of the model's parts to the previously set identity rotation, which is done through the `Model:SetIdentityOrientation()` method. @deprecated This function has been deprecated; it remains to prevent legacy scripts from throwing errors, but it does nothing when called. */
	ResetOrientationToIdentity(): void;
	/** Sets the scale factor of the model, adjusting the sizing and location of all descendant Instances such that they have that scale factor relative to their initial sizes and locations when scale factor was 1. */
	ScaleTo(newScaleFactor: number): void;
	/** Sets the identity rotation of the given model, allowing you to reset the rotation of the entire model later, through the use of the `ResetOrientationToIdentity` method. @deprecated This function has been deprecated; it remains to prevent legacy scripts from throwing errors, but it does nothing when called. */
	SetIdentityOrientation(): void;
	/** Sets the `BasePart.CFrame` of the model's `Model.PrimaryPart`. All other parts in the model will also be moved and will maintain their orientation and offset respective to the `Model.PrimaryPart`. @deprecated */
	SetPrimaryPartCFrame(cframe: CFrame): void;
	/** Shifts a `Model` by the given `Vector3` offset, preserving the model's orientation. If another `BasePart` or `Terrain` already exists at the new position then the `Model` will overlap said object. */
	TranslateBy(delta: Vector3): void;
	/** @deprecated This deprecated function is a variant of `Model:BreakJoints()` which should be used instead. */
	breakJoints(): void;
	/** @deprecated This deprecated function is a variant of `Model:MakeJoints()` which should be used instead. */
	makeJoints(): void;
	/** @deprecated This item has been superseded by `Model:MoveTo()` which should be used in all new work */
	move(location: Vector3): void;
	/** @deprecated This deprecated function is a variant of `Model:MoveTo()` which should be used instead. */
	moveTo(location: Vector3): void;
}
/** Server-side service for submitting player captures to content moderation review and receiving the results asynchronously. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ModerationService) */
interface ModerationService extends Instance {
	readonly _nominal_ModerationService: unique symbol;
	/** Registers a server-side processor, ordered by `priority`, that is invoked for each moderation review event on reviewable content. */
	BindReviewableContentEventProcessor(priority: number, callback: (event: ReviewableContentEvent) => boolean): RBXScriptConnection;
	/** Registers user-generated captures for moderation review and triggers the owning clients to upload them, returning the reviewable-content ID. @yields */
	CreateReviewableContentAsync(config: CreateReviewableContentParams): string;
	/** Returns an opaque key that identifies a screenshot or video capture for use with `CreateReviewableContentAsync()`. */
	CreateReviewableContentKey(content: Content): string;
}
/** A script type that runs once when `LuaGlobals.require()` is called with it. Returns exactly one value, usually a table of functions, to used by other scripts. Useful for compartmentalizing code. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ModuleScript) */
interface ModuleScript extends LuaSourceContainer {
	readonly _nominal_ModuleScript: unique symbol;
	/** Used to store a URL that points to an online script source. Binds the online code to the script's `Script.Source`. @deprecated This property is now replaced by packages which has greater functionality. */
	LinkedSource: string;
	/** The code to be executed. */
	Source: string;
}
/** Makes a movable `JointInstance` between two parts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Motor) */
interface Motor extends JointInstance {
	readonly _nominal_Motor: unique symbol;
	/** Displays the current rotation of the motor in radians. */
	CurrentAngle: number;
	/** The desired angle to turn the motor to in radians. */
	DesiredAngle: number;
	/** The maximum velocity the motor can use to reach `Motor.DesiredAngle` measured in radians per physics frame (1/60th of a second). */
	MaxVelocity: number;
	/** Sets `Motor.DesiredAngle` of the motor. */
	SetDesiredAngle(value: number): void;
}
/** Creates an animatable joint between two `BaseParts`. Superseded by `AnimationConstraint` for avatar/character rigs. Motor6D is no longer used by default for player characters when `AvatarJointUpgrade` is enabled. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Motor6D) */
interface Motor6D extends Motor {
	readonly _nominal_Motor6D: unique symbol;
	/** Describes the current animation offset of the `Motor6D` joint. */
	Transform: CFrame;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MotorFeature) @deprecated A MotorFeature is an unused type of surface joint. It should not be used for new work. */
interface MotorFeature extends Feature {
	readonly _nominal_MotorFeature: unique symbol;
}
/** Legacy object that contains members useful for pointer input. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Mouse) */
interface Mouse extends Instance {
	readonly _nominal_Mouse: unique symbol;
	/** The `CFrame` of the mouse's position in 3D space. */
	readonly Hit: CFrame;
	/** The content ID of the image used as the `Mouse` icon. */
	Icon: string;
	/** The content of the image used as the `Mouse` icon. Only supports asset URIs. */
	IconContent: Content;
	/** A `CFrame` positioned at the `Workspace.CurrentCamera` and oriented toward the mouse's 3D position. */
	readonly Origin: CFrame;
	/** The object in 3D space the `mouse` is pointing to. */
	readonly Target: BasePart | undefined;
	/** Determines an object (and its descendants) to be ignored when determining `Mouse.Hit` and `Mouse.Target`. */
	TargetFilter: Instance | undefined;
	/** Indicates the `NormalId` of the `BasePart` surface at which the mouse is pointing. */
	readonly TargetSurface: Enum.NormalId;
	/** A `Ray` directed towards the mouse's world position, originating from the `Workspace.CurrentCamera` world position. */
	readonly UnitRay: Ray;
	/** Describes the width of the game window in pixels. */
	readonly ViewSizeX: number;
	/** Describes the height of the game window in pixels. */
	readonly ViewSizeY: number;
	/** Describes the X (horizontal) component of the mouse's position on the screen. */
	readonly X: number;
	/** Describes the Y (vertical) component of the mouse's screen position. */
	readonly Y: number;
	/** @deprecated This property is a deprecated variant of `Mouse.Hit` which should be used instead. */
	readonly hit: CFrame;
	/** @deprecated This property is a deprecated variant of `Mouse.Target` which should be used instead. */
	readonly target: BasePart | undefined;
	/** Fires when the left mouse button is pressed. */
	readonly Button1Down: RBXScriptSignal<() => void>;
	/** Fires when the left mouse button is released. */
	readonly Button1Up: RBXScriptSignal<() => void>;
	/** Fires when the right mouse button is pressed. */
	readonly Button2Down: RBXScriptSignal<() => void>;
	/** Fired when the right mouse button is released. */
	readonly Button2Up: RBXScriptSignal<() => void>;
	/** Fired during every heartbeat that the mouse isn't being passed to another mouse event. */
	readonly Idle: RBXScriptSignal<() => void>;
	/** Fires when a Key is pressed. @deprecated Mouse events have been superseded by `UserInputService` which should be used in all new work. */
	readonly KeyDown: RBXScriptSignal<(key: string) => void>;
	/** Fires when a Key is released. @deprecated Mouse events have been superseded by `UserInputService` which should be used in all new work. */
	readonly KeyUp: RBXScriptSignal<(key: string) => void>;
	/** Fired when the mouse is moved. */
	readonly Move: RBXScriptSignal<() => void>;
	/** Fires when the mouse wheel is scrolled backwards. */
	readonly WheelBackward: RBXScriptSignal<() => void>;
	/** Fires when the mouse wheel is scrolled forwards. */
	readonly WheelForward: RBXScriptSignal<() => void>;
	/** @deprecated This event is a deprecated variant of `Mouse.KeyDown` which has also been deprecated. Neither event should be used in new work. */
	readonly keyDown: RBXScriptSignal<(key: string) => void>;
}
/** Engine service that manages mouse cursor rendering, mouse lock behavior, the cursor-icon stack, delta sensitivity, and mouse position, delta, and button tracking. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/MouseService) */
interface MouseService extends Instance {
	readonly _nominal_MouseService: unique symbol;
}
/** Result of a part that has been negated for use in solid modeling. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NegateOperation) */
interface NegateOperation extends PartOperation {
	readonly _nominal_NegateOperation: unique symbol;
}
/** A service that manages a network connection's properties server. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NetworkClient) */
interface NetworkClient extends NetworkPeer {
	readonly _nominal_NetworkClient: unique symbol;
	/** Fired when the client successfully connects to a server. Returns a string showing the server's IP and port, and the client's `ClientReplicator`. */
	readonly ConnectionAccepted: RBXScriptSignal<(peer: string, replicator: ClientReplicator) => void>;
	/** Fired if the client fails to connect to the server. */
	readonly ConnectionFailed: RBXScriptSignal<(peer: string, code: number) => void>;
}
/** The NetworkMarker is used to tell the client when the server has finished loading the world for the client. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NetworkMarker) */
interface NetworkMarker extends Instance {
	readonly _nominal_NetworkMarker: unique symbol;
	/** Fired when the server has finished replicating the world to the client. */
	readonly Received: RBXScriptSignal<() => void>;
}
/** The `NetworkPeer` object is the most basic class of the network objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NetworkPeer) */
interface NetworkPeer extends Instance {
	readonly _nominal_NetworkPeer: unique symbol;
}
/** An object which handles the replication of other objects either from the server to the client, or from the client to the server. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NetworkReplicator) */
interface NetworkReplicator extends Instance {
	readonly _nominal_NetworkReplicator: unique symbol;
	/** Returns the player that is connected to the NetworkReplicator. */
	GetPlayer(): Player | undefined;
}
/** A server-side service that manages all `NetworkReplicator` instances and handles incoming client connections. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NetworkServer) */
interface NetworkServer extends NetworkPeer {
	readonly _nominal_NetworkServer: unique symbol;
	/** Encrypts a string with the session key of the connection belonging to the player with the given `playerId`, returning the ciphertext. */
	EncryptStringForPlayerId(toEncrypt: string, playerId: number): string;
}
/** Settings related to networked engine behaviors. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NetworkSettings) */
interface NetworkSettings extends Instance {
	readonly _nominal_NetworkSettings: unique symbol;
	/** Whether the client routes HTTP traffic through the proxy configured by `NetworkSettings.HttpProxyURL`. */
	readonly HttpProxyEnabled: boolean;
	/** The address of the proxy server used when `NetworkSettings.HttpProxyEnabled` is `true`. */
	readonly HttpProxyURL: string;
	/** Simulates additional network latency in the network receiving path. */
	IncomingReplicationLag: number;
	/** Prints diagnostic information about data sent on connect. */
	PrintJoinSizeBreakdown: boolean;
	/** Whether debug messages will be printed to the output pertaining to physics replication errors. */
	PrintPhysicsErrors: boolean;
	/** Whether debug information is printed to the output regarding the replication of instances when `Workspace.StreamingEnabled` is set to `true`. */
	PrintStreamInstanceQuota: boolean;
	/** Special facility to help catch bugs related to how your experience loads. */
	RandomizeJoinInstanceOrder: boolean;
	/** Whether regions of space that are being streamed to the client will be outlined in red. */
	RenderStreamedRegions: boolean;
	/** Whether a label will be shown above each player character's head, showing the current animation being played. */
	ShowActiveAnimationAsset: boolean;
}
/** An instance used to prevent collisions between two specific parts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NoCollisionConstraint) */
interface NoCollisionConstraint extends Instance {
	readonly _nominal_NoCollisionConstraint: unique symbol;
	/** Determines whether the two linked `BaseParts` will collide with each other. */
	Enabled: boolean;
	/** The second `BasePart` that the constraint connects. */
	Part0: BasePart | undefined;
	/** The first `BasePart` that the constraint connects. */
	Part1: BasePart | undefined;
}
/** Holds the value applied to a specific FACS control. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NumberPose) */
interface NumberPose extends PoseBase {
	readonly _nominal_NumberPose: unique symbol;
	/** The value that will be applied to the FACS control corresponding to the `NumberPose`. */
	Value: number;
}
/** A container object for a single double-precision floating point number. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/NumberValue) */
interface NumberValue extends ValueBase {
	readonly _nominal_NumberValue: unique symbol;
	/** Used to hold a double value. */
	Value: number;
	/** Fires whenever the `NumberValue.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: number) => void>;
	/** @deprecated This event is a deprecated variant of `NumberValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: number) => void>;
}
/** `Object` is the base class for all classes in the Roblox class hierarchy. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Object) */
interface RBXObject {
	readonly _nominal_Object: unique symbol;
	/** A read-only string representing the class this `Object` belongs to. */
	readonly ClassName: string;
	/** @deprecated This deprecated property is a variant of `Object.ClassName` which should be used instead. */
	readonly className: string;
	/** Get an event that fires when a given property of the object changes. */
	GetPropertyChangedSignal<T extends RBXObject>(this: T, property: PropertyNames<T>): RBXScriptSignal<() => void>;
	/** Returns true if an object's class matches or inherits from a given class. */
	IsA<T extends keyof Objects>(className: T): this is Objects[T];
	/** @deprecated This deprecated function is a variant of `Object:IsA()` which should be used instead. */
	isA(className: string): boolean;
	/** Fires immediately after a property of the object changes, with some limitations. */
	readonly Changed: RBXScriptSignal<(property: any) => void>;
}
/** A container object for a reference to another instance. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ObjectValue) */
interface ObjectValue extends ValueBase {
	readonly _nominal_ObjectValue: unique symbol;
	/** Holds a reference to an instance. */
	Value: Instance | undefined;
	/** Fires whenever the `ObjectValue.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: Instance | undefined) => void>;
	/** @deprecated This event is a deprecated variant of `ObjectValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: Instance | undefined) => void>;
}
/** Deprecated Open Cloud API surface for in-experience cloud operations such as user notifications. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/OpenCloudApiV1) @deprecated This class is deprecated and should not be used for new work. Use `HttpService` instead and see the In-experience HTTP requests guide. */
interface OpenCloudApiV1 extends Instance {
	readonly _nominal_OpenCloudApiV1: unique symbol;
	/** Creates and returns an `OpenCloudModel` container for a registered model type name. @deprecated This method is deprecated. Do not use it for new work. */
	CreateModel(name: string): OpenCloudModel;
	/** Deprecated method that attempted to send a user notification via Open Cloud; always errors. @yields @deprecated This method is deprecated. Do not use it for new work. */
	CreateUserNotificationAsync(user: string, userNotification: OpenCloudModel): OpenCloudModel;
}
/** Deprecated. Do not use for new work; prefer `HttpService` for in-experience HTTP requests. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/OpenCloudService) @deprecated This class is deprecated and should not be used for new work. Use `HttpService` instead and see the In-experience HTTP requests guide. */
interface OpenCloudService extends Instance {
	readonly _nominal_OpenCloudService: unique symbol;
	/** Returns an `OpenCloudApiV1` object. Always raises an error. @deprecated This method is deprecated. Do not use it for new work. */
	GetApiV1(): OpenCloudApiV1;
	/** Deprecated. Dispatches a named Open Cloud call and returns its result. @yields @deprecated This method is deprecated. Do not use it for new work. */
	InvokeAsync(version: string, methodName: string, arguments: ReadonlyMap<string, unknown> | Record<string, unknown>, headers?: ReadonlyMap<string, unknown> | Record<string, unknown>): object;
}
/** A GlobalDataStore that also allows for ordered data store entries. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/OrderedDataStore) */
interface OrderedDataStore extends GlobalDataStore {
	readonly _nominal_OrderedDataStore: unique symbol;
	/** Returns a `DataStorePages` object. @yields */
	GetSortedAsync(ascending: boolean, pagesize: number, minValue?: number, maxValue?: number): DataStorePages;
}
/** The `OutfitPages` class is used in the case of iterating over a user's outfits. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/OutfitPages) */
interface OutfitPages extends Pages<OutfitInfo> {
	readonly _nominal_OutfitPages: unique symbol;
}
/** An abstract class of which the inheritors can be adorned to objects of the `PVInstance` class. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PVAdornment) */
interface PVAdornment extends GuiBase3d {
	readonly _nominal_PVAdornment: unique symbol;
	/** The `PVInstance` which this `PVAdornment` is attached to. */
	Adornee: PVInstance | undefined;
}
/** Abstract class for all objects that have a physical location in the world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PVInstance) */
interface PVInstance extends Instance {
	readonly _nominal_PVInstance: unique symbol;
	/** Gets the pivot of a `PVInstance`. */
	GetPivot(): CFrame;
	/** Transforms the `PVInstance` along with all of its descendant `PVInstances` such that the pivot is now located at the specified `CFrame`. */
	PivotTo(targetCFrame: CFrame): void;
}
/** Links a `DataModel` instance to a corresponding asset in the cloud. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PackageLink) */
interface PackageLink extends Instance {
	readonly _nominal_PackageLink: unique symbol;
	/** Engine-managed name of the package's root instance as it was last published, kept as a baseline for detecting local name changes. */
	readonly DefaultName: string;
	/** Read-only `Content` URL for the model asset backing this package. */
	readonly PackageContent: Content;
	/** The ID of the asset this package corresponds to. */
	readonly PackageId: string;
	/** Engine-managed serialized snapshot of the attributes on the package's root instance as it was last published, kept as a baseline for detecting local attribute changes. */
	readonly SerializedDefaultAttributes: string;
	/** Refers to a revision of a specific package. */
	readonly VersionNumber: number;
}
/** Manages Roblox Studio packages, tracking their metadata and versions and handling updates to package contents. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PackageService) */
interface PackageService extends Instance {
	readonly _nominal_PackageService: unique symbol;
}
/** An abstract class for pages objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Pages) */
interface Pages<T = unknown> extends Instance {
	readonly _nominal_Pages: unique symbol;
	/** Whether or not the current page is the last page available. */
	readonly IsFinished: boolean;
	/** Iterates to the next page in the pages object, if possible. @yields */
	AdvanceToNextPageAsync(): void;
	/** Returns the items on the current page. The keys in the item are determined by the source of this object. */
	GetCurrentPage(): T[];
}
/** Displays a Pants texture from the Roblox website to display on a `Humanoid` rig. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Pants) */
interface Pants extends Clothing {
	readonly _nominal_Pants: unique symbol;
	/** Determines the texture of the `Pants`. */
	PantsTemplate: string;
	/** Specifies the asset URI of the pants texture. */
	PantsTemplateContent: Content;
}
/** A common type of `BasePart` that comes in different primitive shapes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Part) */
interface Part extends FormFactorPart {
	readonly _nominal_Part: unique symbol;
	/** Sets the overall shape of the object. */
	Shape: Enum.PartType;
}
/** An abstract class for GUI elements that are adorned to (displayed as attached to) objects deriving from `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PartAdornment) */
interface PartAdornment extends GuiBase3d {
	readonly _nominal_PartAdornment: unique symbol;
	/** Sets the object to adorn to. */
	Adornee: BasePart | undefined;
}
/** An abstract class that all parts based on solid modeling inherit from. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PartOperation) */
interface PartOperation extends TriangleMeshPart {
	readonly _nominal_PartOperation: unique symbol;
	/** The level of detail used to render the solid modeled part. */
	RenderFidelity: Enum.RenderFidelity;
	/** An angle in degrees which affects the smooth shading of a solid modeled part. */
	SmoothingAngle: number;
	/** The number of polygons in this solid model. */
	readonly TriangleCount: number;
	/** Sets whether the `PartOperation` can be recolored using inherited color properties. */
	UsePartColor: boolean;
	/** Substitutes the geometry of this `PartOperation` with the geometry of another `PartOperation`. */
	SubstituteGeometry(source: Instance): void;
}
/** An internal service which cannot be used by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PartOperationAsset) */
interface PartOperationAsset extends Instance {
	readonly _nominal_PartOperationAsset: unique symbol;
}
/** A special object that emits customizable 2D particles into the world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter) */
interface ParticleEmitter extends Instance {
	readonly _nominal_ParticleEmitter: unique symbol;
	/** Determines the global-axis acceleration of all active particles, measured in studs per second squared. */
	Acceleration: Vector3;
	/** Scales the light emitted from the emitter when `ParticleEmitter.LightInfluence` is `0`. */
	Brightness: number;
	/** Determines the color of all active particles over their individual lifetimes. */
	Color: ColorSequence;
	/** Determines the rate at which particles will lose half their speed through exponential decay. */
	Drag: number;
	/** Determines the face of the object that particles emit from. */
	EmissionDirection: Enum.NormalId;
	/** Determines if particles emit from the emitter. */
	Enabled: boolean;
	/** Determines whether the flipbook frames are blended between. */
	FlipbookBlendFrames: boolean;
	/** Determines how fast the flipbook texture animates in frames per second. */
	FlipbookFramerate: NumberRange;
	/** The error message to display if the `Texture` is incompatible for a flipbook. */
	FlipbookIncompatible: string;
	/** Determines the layout of the flipbook texture. */
	FlipbookLayout: Enum.ParticleFlipbookLayout;
	/** Determines the type of the flipbook animation. */
	FlipbookMode: Enum.ParticleFlipbookMode;
	/** Defines the number of horizontal frames in a custom flipbook layout. */
	FlipbookSizeX: number;
	/** Defines the number of vertical frames in a custom flipbook layout. */
	FlipbookSizeY: number;
	/** Determines whether the animation starts at a random frame chosen per particle instead of always starting at frame zero. */
	FlipbookStartRandom: boolean;
	/** Defines a random range of ages for newly emitted particles. */
	Lifetime: NumberRange;
	/** Determines how much particles' colors are blended with the colors behind them. */
	LightEmission: number;
	/** Determines how much particles are influenced by the environmental light. */
	LightInfluence: number;
	/** Determines a multiplier for `ParticleEmitter.Transparency` that is only visible to the local client. */
	LocalTransparencyModifier: number;
	/** Determines whether the particles rigidly move with the part they're being emitted from. */
	LockedToPart: boolean;
	/** Specifies how to orient particles. */
	Orientation: Enum.ParticleOrientation;
	/** Determines the number of particles emitted per second. */
	Rate: number;
	/** Determines the range of angular speeds of emitted particles, measured in degrees per second. */
	RotSpeed: NumberRange;
	/** Determines the range of rotations in degrees for newly emitted particles. */
	Rotation: NumberRange;
	/** Sets the shape of the emitter to either a box, sphere, cylinder, or disc. */
	Shape: Enum.ParticleEmitterShape;
	/** Sets whether particles emit outward only, inward only, or in both directions. */
	ShapeInOut: Enum.ParticleEmitterShapeInOut;
	/** Influences particle emission from cylinder, disc, sphere, and box shapes. */
	ShapePartial: number;
	/** Sets particle emission to either volumetric or surface-only emission. */
	ShapeStyle: Enum.ParticleEmitterShapeStyle;
	/** Determines the world size over individual particles' lifetimes. */
	Size: NumberSequence;
	/** Determines a random range of velocities (minimum to maximum) at which new particles will emit, measured in studs per second. */
	Speed: NumberRange;
	/** Determines the angles at which particles may be randomly emit, measured in degrees. */
	SpreadAngle: Vector2;
	/** Allows for non-uniform scaling of particles, curve-controlled over their lifetime. */
	Squash: NumberSequence;
	/** Determines the image rendered on particles. */
	Texture: string;
	/** The image rendered on particles. Supports asset URIs. */
	TextureContent: Content;
	/** Value between `0` and `1` that controls the speed of the particle effect. */
	TimeScale: number;
	/** Determines the transparency of particles over their individual lifetimes. */
	Transparency: NumberSequence;
	/** Determines how much of the parent's velocity is inherited by particles when emitted. */
	VelocityInheritance: number;
	/** Determines how offset a particle can be fired from the local emitter direction of its parent. @deprecated This property has been superseded by `ParticleEmitter.SpreadAngle` which should be used in all new work. */
	VelocitySpread: number;
	/** Whether emitted particles follow the `Workspace.GlobalWind` vector. */
	WindAffectsDrag: boolean;
	/** Determines the forward-backward render position of particles; used to control what particles render on top/bottom. */
	ZOffset: number;
	/** Clears all particles that have been emitted. */
	Clear(): void;
	/** Emits a given number of particles. */
	Emit(particleCount?: number): void;
}
/** A special object that emits customizable 2D particles from a `GuiObject`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter2D) */
interface ParticleEmitter2D extends Instance {
	readonly _nominal_ParticleEmitter2D: unique symbol;
	/** Determines the canvas-axis acceleration of all active particles, measured in offset units per second squared. */
	Acceleration: Vector2;
	/** Determines the blending of particle colors with the colors behind them. */
	Blend: number;
	/** Scales the brightness of all active particles. */
	Brightness: number;
	/** Determines the color of all active particles over their individual lifetimes. */
	Color: ColorSequence;
	/** Determines the rate at which particles will lose half their speed through exponential decay. */
	Drag: number;
	/** Determines the canvas-space angle, in degrees, that particles are emitted towards. */
	EmissionAngle: number;
	/** Determines whether particles emit from a single point or from the bounds of the parent `GuiObject`. */
	EmissionMode: Enum.ParticleEmitter2DEmissionMode;
	/** Determines the scalar translation of the particle emission region from the center of the parent `GuiObject`. */
	EmissionOffset: Vector2;
	/** Determines the size of the particle emission region, in addition to the `GuiObject` parent's bounds. */
	EmissionSpread: Vector2;
	/** Determines if particles emit from the emitter. */
	Enabled: boolean;
	/** Determines whether the flipbook frames are blended between. */
	FlipbookBlendFrames: boolean;
	/** Determines how fast the flipbook texture animates in frames per second. */
	FlipbookFramerate: NumberRange;
	/** Determines the layout of the flipbook texture. */
	FlipbookLayout: Enum.ParticleFlipbookLayout;
	/** Determines the type of the flipbook animation. */
	FlipbookMode: Enum.ParticleFlipbookMode;
	/** Defines the number of horizontal frames in a custom flipbook layout. */
	FlipbookSizeX: number;
	/** Defines the number of vertical frames in a custom flipbook layout. */
	FlipbookSizeY: number;
	/** Determines whether the animation starts at a random frame chosen per particle instead of always starting at frame zero. */
	FlipbookStartRandom: boolean;
	/** Defines a random range of ages for newly emitted particles. */
	Lifetime: NumberRange;
	/** Determines how much particles are influenced by environmental light. Has no effect on emitters that render on top of the UI. */
	LightInfluence: number;
	/** Determines whether the particles rigidly move with the `GuiObject` they're being emitted from. */
	LockedToParent: boolean;
	/** Determines the number of particles emitted per second. */
	Rate: number;
	/** Determines the range of angular speeds of emitted particles, measured in degrees per second. */
	RotSpeed: NumberRange;
	/** Determines the range of rotations in degrees for newly emitted particles. */
	Rotation: NumberRange;
	/** Determines the half-size, in offset units, over individual particles' lifetimes. */
	Size: NumberSequence;
	/** Determines a random range of velocities (minimum to maximum) at which new particles will emit, measured in offset units per second. */
	Speed: NumberRange;
	/** Determines the angle, in degrees, over which particles may be randomly emitted around `ParticleEmitter2D.EmissionAngle`. */
	SpreadAngle: number;
	/** Allows for non-uniform scaling of particles, curve-controlled over their lifetime. */
	Squash: NumberSequence;
	/** The image rendered on particles. Supports asset URIs. */
	TextureContent: Content;
	/** Value between `0` and `1` that controls the speed of the particle effect. */
	TimeScale: number;
	/** Determines the transparency of particles over their individual lifetimes. */
	Transparency: NumberSequence;
	/** Determines the render order of particles relative to other `ParticleEmitter2D` objects on the same parent `GuiObject`. */
	ZIndex: number;
	/** Clears all particles that have been emitted. */
	Clear(): void;
	/** Emits a given number of particles. */
	Emit(particleCount?: number): void;
}
/** Stores the result of paths created by `PathfindingService:CreatePath()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Path) */
interface Path extends Instance {
	readonly _nominal_Path: unique symbol;
	/** The `PathStatus` of the generated `Path`. */
	readonly Status: Enum.PathStatus;
	/** Checks if a path is blocked starting at a specific waypoint. @yields @deprecated This function has been superseded by the `Blocked` event which you can connect to a `Path` object and should be used instead. This lets you detect if the path becomes blocked at any time during its existence. */
	CheckOcclusionAsync(start: number): number;
	/** Computes a `Path` from a start position to an end position. @yields */
	ComputeAsync(start: Vector3, finish: Vector3): void;
	/** Returns a table of `Path` instances. @deprecated This item has been superseded by `GetWaypoints()` which should be used in all new work instead. */
	GetPointCoordinates(): Vector3[];
	/** Returns an array of points in the path. */
	GetWaypoints(): PathWaypoint[];
	/** Fires when the computed path becomes blocked. */
	readonly Blocked: RBXScriptSignal<(blockedWaypointIdx: number) => void>;
	/** Fires when a computed path that was blocked becomes unblocked. */
	readonly Unblocked: RBXScriptSignal<(unblockedWaypointIdx: number) => void>;
}
/** Represents a 2D cubic spline path that renders a stroked curve under any `GuiObject`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Path2D) */
interface Path2D extends GuiBase {
	readonly _nominal_Path2D: unique symbol;
	/** Connects the first and last control points when enabled. */
	Closed: boolean;
	/** Determines the color of the `Path2D`. */
	Color3: Color3;
	/** Determines how thick the `Path2D` path is. */
	Thickness: number;
	/** Determines if the `Path2D` path is rendered or not. */
	Visible: boolean;
	/** Determines the order in which a `Path2D` path renders relative to other GUIs. */
	ZIndex: number;
	/** Returns the bounding size for the `Path2D`. */
	GetBoundingRect(): Rect;
	/** Returns the `Path2DControlPoint` for a given index. */
	GetControlPoint(index: number): Path2DControlPoint;
	/** Returns all the `Path2DControlPoints` for the `Path2D`. */
	GetControlPoints(): Path2DControlPoint[];
	/** Returns the length of the `Path2D`. */
	GetLength(): number;
	/** Returns the maximum allowed number of control points. */
	GetMaxControlPoints(): number;
	/** Returns the position at a given value in parameter space. */
	GetPositionOnCurve(t: number): UDim2;
	/** Returns the position at a given value in arc length space. */
	GetPositionOnCurveArcLength(t: number): UDim2;
	/** Returns the tangent at a given value in parameter space. */
	GetTangentOnCurve(t: number): Vector2;
	/** Returns the tangent at a given value in arc length space. */
	GetTangentOnCurveArcLength(t: number): Vector2;
	/** Inserts a new control point at a given index. */
	InsertControlPoint(index: number, point: Path2DControlPoint): void;
	/** Removes a control at the given index. */
	RemoveControlPoint(index: number): void;
	/** Sets all the control points to the specified array, replacing all existing points with new ones. */
	SetControlPoints(controlPoints: readonly Path2DControlPoint[]): void;
	/** Updates a control point at the given index. */
	UpdateControlPoint(index: number, point: Path2DControlPoint): void;
	/** Fires any time control points change. */
	readonly ControlPointChanged: RBXScriptSignal<() => void>;
}
/** Connects two locations which otherwise by default are unconnected. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PathfindingLink) */
interface PathfindingLink extends Instance {
	readonly _nominal_PathfindingLink: unique symbol;
	/** The originating attachment of the link. */
	Attachment0: Attachment | undefined;
	/** The landing attachment of the link. */
	Attachment1: Attachment | undefined;
	/** Enables a path to traverse a link in both directions. The default value is `true`. */
	IsBidirectional: boolean;
	/** A classifying string to add additional information about the link. */
	Label: string;
}
/** Modifiers used to represent space that has a higher or lower cost to be traversed when creating paths using `PathfindingService`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PathfindingModifier) */
interface PathfindingModifier extends Instance {
	readonly _nominal_PathfindingModifier: unique symbol;
	/** The name of the navigation area inside or on top of the parts enclosed by the modifier. */
	Label: string;
	/** Determines if the parts enclosed by the modifier are traversable, even if they would normally be collided with. */
	PassThrough: boolean;
}
/** Used to find logical paths between two points. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PathfindingService) */
interface PathfindingService extends Instance {
	readonly _nominal_PathfindingService: unique symbol;
	/** Sets the percent of a voxel has to be occupied to be considered empty. Defaults to 0.16. @deprecated This property is deprecated, since the legacy pathfinding system using it has since been removed. Do not use it for new work. */
	EmptyCutoff: number;
	/** Computes and returns a `Path` between two `Vector3s`. If the given MaxDistance is greater than 512, an error will be thrown. (MaxDistance is too large). @yields @deprecated This item has been superseded by `PathfindingService:FindPathAsync()` which should be used in all new work instead. */
	ComputeRawPathAsync(start: Vector3, finish: Vector3, maxDistance: number): Path;
	/** Computes and returns a smooth `Path` between two `Vector3s`. @yields @deprecated This item has been superseded by `PathfindingService:FindPathAsync()` which should be used in all new work instead. */
	ComputeSmoothPathAsync(start: Vector3, finish: Vector3, maxDistance: number): Path;
	/** Creates a `Path` object based on the given agent parameters. */
	CreatePath(agentParameters?: AgentParameters): Path;
	/** Finds a `Path` between the two provided points. @yields @deprecated This function has been superseded by the sequential method of calling `PathfindingService:CreatePath()` followed by `Path`. This lets you create a `Path` object using various custom parameters and then compute or re-compute a path on the same object if any dynamic changes within the place block the path. */
	FindPathAsync(start: Vector3, finish: Vector3): Path;
}
/** Service that provides methods for creating and managing collision groups, which control whether sets of `BaseParts` collide with each other. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PhysicsService) @deprecated This service has been deprecated in favor of per-world collision group configuration through `WorldRoot` which should be used for collision group management. Existing `PhysicsService` calls will forward to `Workspace`. */
interface PhysicsService extends Instance {
	readonly _nominal_PhysicsService: unique symbol;
	/** Returns whether the part is in the collision group. @deprecated This method has been deprecated. It's recommended that you query a part's collision group through its `CollisionGroup` property. */
	CollisionGroupContainsPart(name: string, part: BasePart): boolean;
	/** Sets the collision status between two groups. @deprecated This method has been superseded by `WorldRoot:CollisionGroupSetCollidable()` which should be used for all new work. */
	CollisionGroupSetCollidable(name1: string, name2: string, collidable: boolean): void;
	/** Returns whether the two groups will collide. @deprecated This method has been superseded by `WorldRoot:CollisionGroupsAreCollidable()` which should be used for all new work. */
	CollisionGroupsAreCollidable(name1: string, name2: string): boolean;
	/** Creates a new collision group with the given name, and returns the ID of the created group. @deprecated This method has been superseded by `RegisterCollisionGroup()` which should be used for all new work. */
	CreateCollisionGroup(name: string): number;
	/** Returns the ID of the collision group with the specified name. @deprecated This method has been deprecated. It's recommended that you query collision groups by name through a part's `CollisionGroup` property. */
	GetCollisionGroupId(name: string): number | undefined;
	/** Returns the name of the group with the corresponding ID. @deprecated This method has been deprecated. It's recommended that you query collision groups by name through a part's `CollisionGroup` property. */
	GetCollisionGroupName(name: number): string;
	/** Returns a table with info on all of the place's collision groups. @deprecated This method has been superseded by `GetRegisteredCollisionGroups()` which should be used for all new work. */
	GetCollisionGroups(): NumberedCollisionGroupInfo[];
	/** Returns the maximum number of collision groups. @deprecated This method has been superseded by `WorldRoot:GetMaxCollisionGroups()` which should be used for all new work. */
	GetMaxCollisionGroups(): number;
	/** Returns a table with info on all of the place's collision groups. @deprecated This method has been superseded by `WorldRoot:GetRegisteredCollisionGroups()` which should be used for all new work. */
	GetRegisteredCollisionGroups(): CollisionGroupInfo[];
	/** Checks if a collision group is registered. @deprecated This method has been superseded by `WorldRoot:IsCollisionGroupRegistered()` which should be used for all new work. */
	IsCollisionGroupRegistered(name: string): boolean;
	/** Registers a new collision group with the given name. @deprecated This method has been superseded by `WorldRoot:RegisterCollisionGroup()` which should be used for all new work. */
	RegisterCollisionGroup(name: string): void;
	/** Removes the collision group with the given name. @deprecated This method has been superseded by `UnregisterCollisionGroup()` which should be used for all new work. */
	RemoveCollisionGroup(name: string): void;
	/** Renames specified collision group. @deprecated This method has been superseded by `WorldRoot:RenameCollisionGroup()` which should be used for all new work. */
	RenameCollisionGroup(from: string, to: string): void;
	/** Sets the collision group of a part. @deprecated This method has been deprecated. It's recommended that you set a part's collision group by name through its `CollisionGroup` property. */
	SetPartCollisionGroup(part: BasePart, name: string): void;
	/** Unregisters the collision group for the given name. @deprecated This method has been superseded by `WorldRoot:UnregisterCollisionGroup()` which should be used for all new work. */
	UnregisterCollisionGroup(name: string): void;
}
/** Lets you view debugging features in Roblox's physics engine, found under the Physics tab in Studio's settings menu. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PhysicsSettings) */
interface PhysicsSettings extends Instance {
	readonly _nominal_PhysicsSettings: unique symbol;
}
/** Adjusts the pitch of a sound without changing its playback speed. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PitchShiftSoundEffect) */
interface PitchShiftSoundEffect extends SoundEffect {
	readonly _nominal_PitchShiftSoundEffect: unique symbol;
	/** The percentage to shift the original pitch. */
	Octave: number;
}
/** A service that reads and sets temporary rollout settings that stage engine behavior changes in a place. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PlaceSettings) */
interface PlaceSettings extends Instance {
	readonly _nominal_PlaceSettings: unique symbol;
	/** Returns the names of the rollout settings that can currently be read and set. */
	GetActiveRollouts(): string[];
	/** Returns the current value of the named rollout setting. */
	GetRolloutState(rolloutName: string): unknown;
	/** Sets the value of the named rollout setting. */
	SetRolloutState(rolloutName: string, state: unknown): void;
}
/** Constrains Attachment0 and Attachment1 such that both points lie in a plane with origin at Attachment0's position and unit normal vector equal to Attachment0's primary axis. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Plane) @deprecated */
interface Plane extends PlaneConstraint {
	readonly _nominal_Plane: unique symbol;
}
/** Moves its attachments into a position/orientation along a plane whose normal vector is the primary axis of `Attachment0`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PlaneConstraint) */
interface PlaneConstraint extends Constraint {
	readonly _nominal_PlaneConstraint: unique symbol;
}
/** Historically a form of `Seat` that wouldn't place the player in a sitting pose. This object is no longer create-able and cannot be used by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Platform) @deprecated Historically a form of `Seat` that wouldn't place the player in a sitting pose. This object is no longer create-able and cannot be used by developers. */
interface Platform extends Part {
	readonly _nominal_Platform: unique symbol;
}
/** An object that represents a presently connected client to the experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Player) */
interface Player extends Instance {
	readonly _nominal_Player: unique symbol;
	/** Describes the player's account age in days. */
	readonly AccountAge: number;
	/** Indicates whether the player has completed an age verification check. */
	readonly AgeChecked: Enum.AgeCheckStatus;
	/** Determines whether the character of a player using a mobile device will automatically jump upon hitting an obstacle. */
	AutoJumpEnabled: boolean;
	/** The maximum distance the player's camera is allowed to zoom out. */
	CameraMaxZoomDistance: number;
	/** The minimum distance the player's camera is allowed to zoom in. */
	CameraMinZoomDistance: number;
	/** Changes the camera's mode to either first or third person. */
	CameraMode: Enum.CameraMode;
	/** Determines whether the character's appearance will be loaded when the player spawns. If `false`, the player will spawn with a default appearance. */
	CanLoadCharacterAppearance: boolean;
	/** A `Model` controlled by the player that contains a `Humanoid`, body parts, scripts, and other objects. */
	Character: Model | undefined;
	/** The URL of the asset containing the character's appearance, clothing, and gear. @deprecated This item is deprecated. Do not use it for new work. */
	CharacterAppearance: string;
	/** Determines the user ID of the account whose character appearance is used for a player's `Character`. */
	CharacterAppearanceId: number;
	/** The total amount of data currently being stored in the player's cache on the current place. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	readonly DataComplexity: number;
	/** Indicates when the player's data is available to load. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	readonly DataReady: boolean;
	/** Sets how the default camera handles objects between the camera and the player. */
	DevCameraOcclusionMode: Enum.DevCameraOcclusionMode;
	/** Determines player's camera movement mode when using a device with a mouse and keyboard. */
	DevComputerCameraMode: Enum.DevComputerCameraMovementMode;
	/** Determines player's character movement mode when using a device with a mouse and keyboard. */
	DevComputerMovementMode: Enum.DevComputerMovementMode;
	/** Determines if the player can toggle mouse lock. */
	DevEnableMouseLock: boolean;
	/** Determines player's camera movement mode when using a touch-enabled device. */
	DevTouchCameraMode: Enum.DevTouchCameraMovementMode;
	/** Determines player's character movement mode when using a touch-enabled device. */
	DevTouchMovementMode: Enum.DevTouchMovementMode;
	/** The trust level of the player's device. */
	readonly DeviceTrustLevel: Enum.PlayerDeviceTrustLevel;
	/** The display name of the authenticated user associated with the `Player`. */
	DisplayName: string;
	/** Describes the user ID of the player who was followed into an experience by a player. */
	readonly FollowUserId: number;
	/** Controls the engine's instance streaming behavior for the player's camera view. */
	FrustumStreaming: Enum.FrustumStreamingMode;
	/** Whether player client-side gameplay is currently paused. */
	readonly GameplayPaused: boolean;
	/** Indicates whether the player has an active Roblox subscription. */
	readonly HasRobloxSubscription: boolean;
	/** Indicates if a player has a Verified badge. */
	HasVerifiedBadge: boolean;
	/** Sets the distance at which this player will see other players' health bars. */
	HealthDisplayDistance: number;
	/** This property shows the locale ID that the local player has set for their Roblox account. */
	readonly LocaleId: string;
	/** Describes the account's membership type. @deprecated This property is deprecated. Use `Player.HasRobloxSubscription` to check whether a player has an active Roblox subscription. */
	readonly MembershipType: Enum.MembershipType;
	/** Sets the distance at which this player will see other players' names. */
	NameDisplayDistance: number;
	/** Determines whether the player is on a specific team. */
	Neutral: boolean;
	/** A unique identifier of the party a `Player` belongs to. */
	readonly PartyId: string;
	/** Indicates whether the player's device has finished loading the experience. */
	readonly Presence: Enum.PlayerPresence;
	/** Sets the part to focus replication around. */
	ReplicationFocus: Instance | undefined;
	/** If set, the player will respawn at the given `SpawnLocation`. */
	RespawnLocation: SpawnLocation | undefined;
	/** Determines the `Team` with which the player is associated. */
	Team: Team | undefined;
	/** Determines the `Team` with which the player is associated with according to that team's `Team.TeamColor`. */
	TeamColor: BrickColor;
	/** The `User` representing this player's domain-scoped identity within the current experience. */
	readonly User: User;
	/** A unique identifying integer assigned to all user accounts. */
	UserId: number;
	/** @deprecated This property is a deprecated variant of `Player.UserId` which should be used instead. */
	userId: number;
	/** Adds an additional replication focus for the player. */
	AddReplicationFocus(part: BasePart): void;
	/** Clears the cached avatar appearance for the player, forcing a fresh fetch from the backend on the next respawn. */
	ClearCachedAvatarAppearance(): void;
	/** Removes all accessories and other character appearance objects from a player's `Character`. */
	ClearCharacterAppearance(): void;
	/** Returns the distance between the character's head and the given `Vector3`, or `0` if the player has no character. */
	DistanceFromCharacter(point: Vector3): number;
	/** Returns a dictionary containing the player's current camera state. */
	GetCameraState(): PlayerCameraState;
	/** Returns an array of friends in the same server. @yields */
	GetFriendsInServerAsync(): Player[];
	/** Returns a dictionary of friends in the universe (all of the places in the same experience). @yields */
	GetFriendsInUniverseAsync(): FriendInUniverseInfo[];
	/** Returns a dictionary of online friends. @yields @deprecated This method has been superseded by `GetFriendsOnlineAsync()`. */
	GetFriendsOnline(maxFriends?: number): FriendOnlineInfo[];
	/** Returns a dictionary of online friends. @yields */
	GetFriendsOnlineAsync(maxFriends?: number): FriendOnlineInfo[];
	/** Returns the user IDs of friends who have previously joined this experience. @yields */
	GetFriendsWhoPlayedAsync(): number[];
	/** Returns a dictionary containing information describing how the player joins the experience. */
	GetJoinData(): PlayerJoinInfo;
	/** Returns the mouse being used by the client. */
	GetMouse(): PlayerMouse;
	/** Returns the round-trip, isolated network latency in seconds. */
	GetNetworkPing(): number;
	/** Returns the player's rank in the group as an integer. @yields @deprecated This method has been superseded by `GetRankInGroupAsync()`. */
	GetRankInGroup(groupId: number): number;
	/** Returns the player's rank in the group as an integer. @yields @deprecated This method returns only the rank value of the member's highest public role. Use `GroupService:GetRolesInGroupAsync()` instead, which returns all public roles. */
	GetRankInGroupAsync(groupId: number): number;
	/** Returns the player's role in the group as a string, or `Guest` if the player isn't part of the group. @yields @deprecated This method has been superseded by `GetRoleInGroup()`. */
	GetRoleInGroup(groupId: number): string;
	/** Returns the player's role in the group as a string, or `Guest` if the player isn't part of the group. @yields @deprecated This method returns only the member's highest public role. Use `GroupService:GetRolesInGroupAsync()` instead, which returns all public roles. */
	GetRoleInGroupAsync(groupId: number): string;
	/** Returns whether or not the appearance of the player's character has loaded. */
	HasAppearanceLoaded(): boolean;
	/** Returns whether a player is friends with the specified user. @yields @deprecated This function is obsolete because the "best friends" feature was removed. Use `Player:IsFriendsWithAsync()` instead. */
	IsBestFriendsWith(userId: User | number): boolean;
	/** Checks whether a player is a friend of the user with the given @yields @deprecated This method has been superseded by the `Player:IsFriendsWithAsync()` method which should be used for new work. */
	IsFriendsWith(userId: User | number): boolean;
	/** Checks whether a player is a friend of the user with the given `Player.UserId`. @yields */
	IsFriendsWithAsync(userId: User | number): boolean;
	/** Checks whether a player is a member of a group with the given ID. @yields @deprecated This method has been superseded by `IsInGroupAsync()`. */
	IsInGroup(groupId: number): boolean;
	/** Checks whether a player is a member of a group with the given ID. @yields */
	IsInGroupAsync(groupId: number): boolean;
	/** Returns whether the player meets the specified verification level. */
	IsVerified(level?: EnumInput<Enum.VerifiedLevel>): boolean;
	/** Forcibly disconnect a player from the experience, optionally providing a message. */
	Kick(message?: string): void;
	/** Returns a boolean value that was previously saved to the player with `Player:SaveBoolean()` with the same key. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	LoadBoolean(key: string): boolean;
	/** Creates a new character for the player, removing the old one. Also clears the player's `Backpack` and `PlayerGui`. @yields @deprecated This method has been superseded by `LoadCharacterAsync()`. */
	LoadCharacter(): void;
	/** Places the given instance either in the player's character, head, or StarterGear based on the instance's class. @deprecated This method is deprecated. Do not use it for new work. */
	LoadCharacterAppearance(assetInstance: Instance): void;
	/** Creates a new character for the player, removing the old one. Also clears the player's `Backpack` and `PlayerGui`. @yields */
	LoadCharacterAsync(): void;
	/** Spawns the player's character with an `AvatarRules` tree applied in place of the experience's Avatar Settings. @yields */
	LoadCharacterWithAvatarRulesAsync(avatarRules: AvatarRules | ReadonlyMap<string, unknown> | Record<string, unknown>): void;
	/** Spawns a player character with everything equipped in the passed in `HumanoidDescription`. @yields @deprecated This method has been superseded by `LoadCharacterWithHumanoidDescriptionAsync()`. */
	LoadCharacterWithHumanoidDescription(humanoidDescription: HumanoidDescription, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): void;
	/** Spawns a player character with everything equipped in the passed in `HumanoidDescription`. @yields */
	LoadCharacterWithHumanoidDescriptionAsync(humanoidDescription: HumanoidDescription, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): void;
	/** Returns an instance that was previously saved to the player with `Player:SaveInstance()` with the same key. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	LoadInstance(key: string): Instance | undefined;
	/** Returns a number value that was previously saved to the player. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	LoadNumber(key: string): number;
	/** Returns a string value that was previously saved to the player. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	LoadString(key: string): string;
	/** Causes the player's character to walk in the given direction until stopped, or interrupted by the player (by using their controls). */
	Move(walkDirection: Vector3, relativeToCamera?: boolean): void;
	/** Prompts the player to complete age verification. */
	PromptAgeCheck(): void;
	/** Removes a previously added replication focus. */
	RemoveReplicationFocus(part: BasePart): void;
	/** Requests that the server stream to the player around the specified location. @yields */
	RequestStreamAroundAsync(position: Vector3, timeOut?: number): void;
	/** Used to save a boolean value that can be loaded again at a later time using `Player:LoadBoolean()`. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	SaveBoolean(key: string, value: boolean): void;
	/** Saves an instance which can be loaded again at a later time. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	SaveInstance(key: string, value: Instance): void;
	/** Saves a number value that can be loaded again at a later time using. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	SaveNumber(key: string, value: number): void;
	/** Saves a string value that can be loaded again at a later time. @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	SaveString(key: string, value: string): void;
	/** Used to pause the script until the player's data is available to manipulate, or until a certain amount of time has elapsed without fetching the player's data. @yields @deprecated This item is deprecated, as it may have been used for a now obsolete data persistence method. Please save and load player data using `DataStoreService` for new work. */
	WaitForDataReady(): boolean;
	/** @yields @deprecated This method has been superseded by the `Player:IsFriendsWithAsync()` method which should be used for new work. */
	isFriendsWith(userId: User | number): boolean;
	/** @deprecated This deprecated function is a variant of `Player:LoadBoolean()` which has also been deprecated. Neither function should be used in new work. */
	loadBoolean(key: string): boolean;
	/** @deprecated This deprecated function is a variant of `Player:LoadInstance()` which has also been deprecated. Neither function should be used in new work. */
	loadInstance(key: string): Instance | undefined;
	/** @deprecated This deprecated function is a variant of `Player:LoadNumber()` which has also been deprecated. Neither function should be used in new work. */
	loadNumber(key: string): number;
	/** @deprecated This function is a deprecated variant of `Player:LoadString()` which has also been deprecated. Neither function should be used in new work. */
	loadString(key: string): string;
	/** @deprecated This function is a deprecated variant of `Player:SaveBoolean()` which has also been deprecated. Neither function should be used in new work. */
	saveBoolean(key: string, value: boolean): void;
	/** @deprecated This function is a deprecated variant of `Player:SaveInstance()` which has also been deprecated. Neither function should be used in new work. */
	saveInstance(key: string, value: Instance): void;
	/** @deprecated This function is a deprecated variant of `Player:SaveNumber()` which has also been deprecated. Neither function should be used in new work. */
	saveNumber(key: string, value: number): void;
	/** @deprecated This function is a deprecated variant of `Player:SaveString()` which has also been deprecated. Neither function should be used in new work. */
	saveString(key: string, value: string): void;
	/** @yields @deprecated This function is a deprecated variant of `Player:WaitForDataReady()` which has also been deprecated. Neither function should be used in new work. */
	waitForDataReady(): boolean;
	/** Fires when a player's character spawns or respawns. */
	readonly CharacterAdded: RBXScriptSignal<(character: Model) => void>;
	/** Fires when the full appearance of a `Character` has been inserted. */
	readonly CharacterAppearanceLoaded: RBXScriptSignal<(character: Model) => void>;
	/** Fires right before a player's character is removed. */
	readonly CharacterRemoving: RBXScriptSignal<(character: Model) => void>;
	/** Fires when a player chats in experience using Roblox's provided chat bar. */
	readonly Chatted: RBXScriptSignal<(message: string, recipient: Player | undefined) => void>;
	/** This event fires approximately two minutes after the engine classifies the player as idle. Time is the number of seconds that have elapsed since that point. */
	readonly Idled: RBXScriptSignal<(time: number) => void>;
	/** Fires when the teleport state of a player changes. */
	readonly OnTeleport: RBXScriptSignal<(teleportState: Enum.TeleportState, placeId: number, spawnName: string) => void>;
}
/** A container that holds a player's UI. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PlayerGui) */
interface PlayerGui extends BasePlayerGui {
	readonly _nominal_PlayerGui: unique symbol;
	/** Describes the player's current screen orientation. */
	readonly CurrentScreenOrientation: Enum.ScreenOrientation;
	/** Sets the preferred screen orientation mode for this player, if on a mobile device. */
	ScreenOrientation: Enum.ScreenOrientation;
	/** Overrides the default selection adornment used for gamepads. */
	SelectionImageObject: GuiObject | undefined;
	/** Returns the transparency of the Topbar. @deprecated */
	GetTopbarTransparency(): number;
	/** Sets the transparency of the top bar. @deprecated */
	SetTopbarTransparency(transparency: number): void;
	/** Fires when the transparency of the Topbar CoreGui changes. @deprecated */
	readonly TopbarTransparencyChangedSignal: RBXScriptSignal<(transparency: number) => void>;
}
/** Controls the built-in player list, the `CoreGui` element that displays the players currently in the experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PlayerListConfiguration) */
interface PlayerListConfiguration extends BaseCoreGuiConfiguration {
	readonly _nominal_PlayerListConfiguration: unique symbol;
	/** Determines whether the built-in player list is currently open. */
	Open: boolean;
}
/** The PlayerMouse behaves identically to the `Mouse` object that is obtained using `Tool.Equipped`. Both PlayerMouse and `Mouse` are legacy APIs, superseded by `UserInputService`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PlayerMouse) */
interface PlayerMouse extends Mouse {
	readonly _nominal_PlayerMouse: unique symbol;
}
/** A container for client-side scripts to be run inside `Player` objects within the `Players` service. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PlayerScripts) */
interface PlayerScripts extends Instance {
	readonly _nominal_PlayerScripts: unique symbol;
	/** Unregisters all `ComputerCameraMovementMode` enums from the game's settings menu. */
	ClearComputerCameraMovementModes(): void;
	/** Unregisters all `ComputerMovementMode` enums from the game's settings menu. */
	ClearComputerMovementModes(): void;
	/** Unregisters all `TouchCameraMovementMode` enums from the game's settings menu. */
	ClearTouchCameraMovementModes(): void;
	/** Unregisters all `TouchMovementMode` enums from the game's settings menu. */
	ClearTouchMovementModes(): void;
	/** Registers that a computer camera movement mode is available to be selected from the game menu. */
	RegisterComputerCameraMovementMode(cameraMovementMode: EnumInput<Enum.ComputerCameraMovementMode>): void;
	/** Registers that a computer movement mode is available to be selected from the game menu. */
	RegisterComputerMovementMode(movementMode: EnumInput<Enum.ComputerMovementMode>): void;
	/** Registers that a touch camera movement mode is available to be selected from the game menu. */
	RegisterTouchCameraMovementMode(cameraMovementMode: EnumInput<Enum.TouchCameraMovementMode>): void;
	/** Registers that a touch movement mode is available to be selected from the game menu. */
	RegisterTouchMovementMode(movementMode: EnumInput<Enum.TouchMovementMode>): void;
}
/** Provides a way to get additional information about a player's view. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PlayerViewService) */
interface PlayerViewService extends Instance {
	readonly _nominal_PlayerViewService: unique symbol;
	/** Returns a world space `CFrame` looking at the player's character. */
	GetDeviceCameraCFrame(player?: Player): CFrame;
}
/** A service that contains presently connected `Player` objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Players) */
interface Players extends Instance {
	readonly _nominal_Players: unique symbol;
	/** Enables or disables the three `Players` methods (`BanAsync()`, `UnbanAsync()`, and `GetBanHistoryAsync()`) that constitute the ban API. This property cannot be set through developer-facing Luau and must be set in Studio through the Players properties window. */
	BanningEnabled: boolean;
	/** Indicates whether or not bubble chat is enabled. It is set with the `Players:SetChatStyle()` method. */
	readonly BubbleChat: boolean;
	/** Indicates whether `characters` will respawn automatically. */
	CharacterAutoLoads: boolean;
	/** Indicates whether or not classic chat is enabled; set by the `Players:SetChatStyle()` method. */
	readonly ClassicChat: boolean;
	/** The `Player` that the `LocalScript` is running for. */
	readonly LocalPlayer: Player;
	/** The maximum number of players that can be in a server. */
	readonly MaxPlayers: number;
	/** Returns the number of people in the server at the current time. @deprecated This item is deprecated. Instead, of using this item, you should count the number of players returned by `Players:GetPlayers()`. */
	readonly NumPlayers: number;
	/** The preferred number of players for a server. */
	readonly PreferredPlayers: number;
	/** Controls the amount of time taken for a players character to respawn. */
	RespawnTime: number;
	/** Determines whether R15 character models play directional strafing and backpedaling animations instead of always turning to face their direction of movement. */
	UseStrafingAnimations: boolean;
	/** @deprecated This property is a deprecated variant of `Players.LocalPlayer` which should be used instead. */
	readonly localPlayer: Player;
	/** Returns the number of people in the server at the current time. @deprecated This property is a deprecated variant of `Players.NumPlayers` which has also been deprecated. Neither property should be used in new work. Instead, you should count the number of players returned by `Players:GetPlayers()`. */
	readonly numPlayers: number;
	/** Bans users from your experience, with options to specify duration, reason, whether the ban applies to the entire universe or just the current place, and more. This method is enabled and disabled by the `Players.BanningEnabled` property, which you can toggle in Studio. @yields */
	BanAsync(config: BanConfigType): void;
	/** Returns a character `Model` equipped with everything specified in the passed in `HumanoidDescription`. @yields @deprecated This method has been superseded by `CreateHumanoidModelFromDescriptionAsync()`. */
	CreateHumanoidModelFromDescription(description: HumanoidDescription, rigType: EnumInput<Enum.HumanoidRigType>, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): Model;
	/** Returns a character `Model` equipped with everything specified in the passed in `HumanoidDescription`. If `HumanoidDescription.UseAvatarSettings` is set to true, Avatar Settings in the experience will be applied to the returned model. @yields */
	CreateHumanoidModelFromDescriptionAsync(description: HumanoidDescription, rigType: EnumInput<Enum.HumanoidRigType>, assetTypeVerification?: EnumInput<Enum.AssetTypeVerification>): Model;
	/** Returns a character Model set-up with everything equipped to match the avatar of the user specified by the passed in userId. @yields @deprecated This method has been superseded by `CreateHumanoidModelFromUserIdAsync()`. */
	CreateHumanoidModelFromUserId(userId: User | number): Model;
	/** Returns a character Model set-up with everything equipped to match the avatar of the user specified by the passed in userId. @yields */
	CreateHumanoidModelFromUserIdAsync(userId: User | number): Model;
	/** Retrieves the ban and unban history of any user within the experience's universe. This method is enabled and disabled by the `Players.BanningEnabled` property, which you can toggle in Studio. @yields */
	GetBanHistoryAsync(userId: User | number): BanHistoryPages;
	/** Returns a `Model` containing the assets which the player is wearing, excluding gear. @yields @deprecated This method is deprecated. Do not use it for new work. */
	GetCharacterAppearanceAsync(userId: User | number): Model;
	/** Returns information about the character appearance of a given user. @yields */
	GetCharacterAppearanceInfoAsync(userId: User | number): CharacterAppearanceInfo;
	/** Returns a `FriendPages` object which contains information for all of the given player's friends. @yields */
	GetFriendsAsync(userId: User | number): FriendPages;
	/** Returns the HumanoidDescription for a specified outfit, which will be set with the parts/colors/Animations etc of the outfit. @yields @deprecated This method has been superseded by `GetHumanoidDescriptionFromOutfitIdAsync()`. */
	GetHumanoidDescriptionFromOutfitId(outfitId: number): HumanoidDescription;
	/** Returns the HumanoidDescription for a specified outfit, which will be set with the parts/colors/Animations etc of the outfit. @yields */
	GetHumanoidDescriptionFromOutfitIdAsync(outfitId: number): HumanoidDescription;
	/** Returns a HumanoidDescription which specifies everything equipped for the avatar of the user specified by the passed in userId. @yields @deprecated This method has been superseded by `GetHumanoidDescriptionFromUserIdAsync()`. */
	GetHumanoidDescriptionFromUserId(userId: User | number): HumanoidDescription;
	/** Returns a HumanoidDescription which specifies everything equipped for the avatar of the user specified by the passed in userId. @yields */
	GetHumanoidDescriptionFromUserIdAsync(userId: User | number): HumanoidDescription;
	/** Sends a query to the Roblox website for the username of an account with a given `UserId`. @yields */
	GetNameFromUserIdAsync(userId: User | number): string;
	/** Returns the `Player` with the given `UserId` if they are in-experience. */
	GetPlayerByUserId(userId: User | number): Player | undefined;
	/** Returns the `Player` whose `Player.Character` matches the given instance, or `nil` if one cannot be found. */
	GetPlayerFromCharacter(character: Instance | undefined): Player | undefined;
	/** Returns a table of all presently connected `Player` objects. */
	GetPlayers(): Player[];
	/** Returns the profile configuration of a user as a dictionary. @yields */
	GetProfileConfigurationFromUserIdAsync(userId: User | number): ProfileConfiguration;
	/** Sends a query to the Roblox website for the `userId` of an account with a given username. @yields */
	GetUserIdFromNameAsync(userName: string): number;
	/** Returns the content URL of a player thumbnail given the size and type, as well as a boolean describing if the image is ready to use. @yields */
	GetUserThumbnailAsync(userId: User | number, thumbnailType: EnumInput<Enum.ThumbnailType>, thumbnailSize: EnumInput<Enum.ThumbnailSize>): LuaTuple<[content: string, isReady: boolean]>;
	/** Unbans players banned from `Players:BanAsync()` or the User Restrictions Open Cloud API. This method is enabled and disabled by the `Players.BanningEnabled` property, which you can toggle in Studio. @yields */
	UnbanAsync(config: UnbanConfigType): void;
	/** @deprecated This function is a deprecated variant of `Players:GetPlayers()` which should be used instead. */
	getPlayers(): Player[];
	/** @deprecated This function is a deprecated variant of `Players:GetPlayerFromCharacter()` which should be used in new work. */
	playerFromCharacter(character: Model): Player | undefined;
	/** Returns a list of players in an experience. @deprecated This item has been superseded by `Players:GetPlayers()` which should be used in all new work. */
	players(): Player[];
	/** Fires when a player enters the experience. */
	readonly PlayerAdded: RBXScriptSignal<(player: Player) => void>;
	/** Fires when the experience server recognizes that a player's membership has changed. */
	readonly PlayerMembershipChanged: RBXScriptSignal<(player: Player) => void>;
	/** Fires when a player is about to leave the experience. */
	readonly PlayerRemoving: RBXScriptSignal<(player: Player, reason: Enum.PlayerExitReason) => void>;
	/** Fires when the experience server recognizes that the user's status for a certain subscription has changed. */
	readonly UserSubscriptionStatusChanged: RBXScriptSignal<(user: Player, subscriptionId: string) => void>;
}
/** The main object responsible for creating custom Studio widgets, toolbars, buttons, and other plugin UI elements. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Plugin) */
interface Plugin extends Instance {
	readonly _nominal_Plugin: unique symbol;
	/** Returns whether the user has enabled Collisions in Studio's toolbar. */
	readonly CollisionEnabled: boolean;
	/** Returns the grid snapping size the user has set in Studio. */
	readonly GridSize: number;
}
/** Represents a generic performable action in Roblox Studio that can optionally be bound to a keyboard shortcut. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginAction) */
interface PluginAction extends Instance {
	readonly _nominal_PluginAction: unique symbol;
	/** A string that uniquely identifies this action. */
	readonly ActionId: string;
	/** Determines whether the action can be assigned a keyboard shortcut in Studio. */
	readonly AllowBinding: boolean;
	/** The description of the action when viewing it from the keyboard shortcuts window in Roblox Studio. */
	readonly StatusTip: string;
	/** The text that is displayed when viewing this action in Roblox Studio. */
	readonly Text: string;
}
/** Declares a plugin's capabilities (the data models it targets and the permissions it requests) through a JSON manifest. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginCapabilities) */
interface PluginCapabilities extends Instance {
	readonly _nominal_PluginCapabilities: unique symbol;
}
/** Encapsulates a connection between the current data model and another for plugin communication. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginConnection) */
interface PluginConnection extends RBXObject {
	readonly _nominal_PluginConnection: unique symbol;
}
/** This service is used by plugins to communicate with other instances of themselves running in other data models. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginConnectionService) */
interface PluginConnectionService extends Instance {
	readonly _nominal_PluginConnectionService: unique symbol;
}
/** A service that holds the debuggable `Plugin` instances that are currently being debugged in Studio, parenting them into the data model. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginDebugService) */
interface PluginDebugService extends Instance {
	readonly _nominal_PluginDebugService: unique symbol;
	/** Loads a local plugin, or a cloud plugin the user can edit, as a debuggable plugin under this service. @yields */
	DebugPluginAsync(pluginId: string): void;
	/** Reloads a debugged plugin from its saved version, dropping its unsaved changes. @yields */
	DiscardPluginAsync(pluginId: string): void;
	/** Reruns a debugged plugin from its instances under this service, without saving them. @yields */
	ReloadPluginAsync(pluginId: string): void;
	/** Saves a debugged plugin's instances under this service to disk, and returns the file's new revision. @yields */
	SavePluginAsync(pluginId: string, expectedRevision?: string): LuaTuple<[string, string]>;
}
/** Provides information about an in-progress drag for the drag events that plugins can respond to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginDragEvent) */
interface PluginDragEvent extends Instance {
	readonly _nominal_PluginDragEvent: unique symbol;
	/** The data payload being transferred by the drag. */
	readonly Data: string;
	/** The MIME type describing the format of the dragged data, such as `text/plain`. */
	readonly MimeType: string;
	/** The position of the drag relative to the widget receiving it. */
	readonly Position: Vector2;
	/** A caller-defined string identifying the source of the drag. */
	readonly Sender: string;
}
/** An abstract base class for GUIs that display `GuiObjects` in Roblox Studio widgets. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginGui) */
interface PluginGui extends LayerCollector {
	readonly _nominal_PluginGui: unique symbol;
	/** The title that is displayed above the contents of the `PluginGui`. */
	Title: string;
	/** Binds a function that runs when the user closes the `PluginGui`. */
	BindToClose(function_?: () => void): void;
}
/** A service that stores `PluginGui` objects to be displayed in Roblox Studio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginGuiService) */
interface PluginGuiService extends Instance {
	readonly _nominal_PluginGuiService: unique symbol;
}
/** Studio service that manages installed plugins; not intended for creator scripts or plugins. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginManagementService) */
interface PluginManagementService extends Instance {
	readonly _nominal_PluginManagementService: unique symbol;
}
/** A deprecated singleton that was previously required to create plugins. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginManager) */
interface PluginManager extends Instance {
	readonly _nominal_PluginManager: unique symbol;
}
/** The singleton object returned by the global `PluginManager()` function, exposing a small set of legacy Studio plugin utilities. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginManagerInterface) */
interface PluginManagerInterface extends Instance {
	readonly _nominal_PluginManagerInterface: unique symbol;
}
/** A context menu that can be shown in Studio. Displays a list of `PluginActions` and supports submenus. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginMenu) */
interface PluginMenu extends Instance {
	readonly _nominal_PluginMenu: unique symbol;
	/** The icon to be displayed when used as a submenu. */
	Icon: string;
	/** The text to be displayed when used as a submenu. */
	Title: string;
}
/** The PluginMouse object gives `Plugins` access to the mouse. It works like the `Mouse` object and can be obtained using the plugin `Plugin:GetMouse()` method. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginMouse) */
interface PluginMouse extends Mouse {
	readonly _nominal_PluginMouse: unique symbol;
}
/** Service for inspecting, creating, deleting, installing, and uninstalling plugins. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginService) */
interface PluginService extends Instance {
	readonly _nominal_PluginService: unique symbol;
	/** Starts a new local plugin as an unsaved draft and returns its ID. @yields */
	CreatePluginAsync(name: string): string;
	/** Moves a local plugin's file to the trash and unloads the plugin. @yields */
	DeleteLocalPluginAsync(pluginId: string, expectedRevision: string): void;
	/** Returns the revision of a local plugin's file. @yields */
	GetLocalPluginRevisionAsync(pluginId: string): string;
	/** Installs a cloud plugin, or updates an installed one to its current published version. @yields */
	InstallCloudPluginAsync(assetId: number): void;
	/** Returns the IDs of the built-in plugins running in Edit mode. @yields */
	ListBuiltInPluginsAsync(): string[];
	/** Returns the IDs of the installed and enabled cloud plugins. @yields */
	ListCloudPluginsAsync(): string[];
	/** Returns the IDs of the plugins in the local plugins folder. @yields */
	ListLocalPluginsAsync(): string[];
	/** Uninstalls a cloud plugin and waits for it to unload. @yields */
	UninstallCloudPluginAsync(pluginId: string): void;
}
/** A toolbar created by `Plugin:CreateToolbar()` that groups `PluginToolbarButtons` in the Studio ribbon. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginToolbar) */
interface PluginToolbar extends Instance {
	readonly _nominal_PluginToolbar: unique symbol;
}
/** A button on a `PluginToolbar` in the Studio ribbon, created by `PluginToolbar:CreateButton()`, that fires `Click` when pressed. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PluginToolbarButton) */
interface PluginToolbarButton extends Instance {
	readonly _nominal_PluginToolbarButton: unique symbol;
	/** Determines whether the button can be clicked when the 3D viewport is hidden, such as when a `Script` is being edited in another tab. */
	ClickableWhenViewportHidden: boolean;
	/** Determines whether the button is clickable in general. */
	Enabled: boolean;
	/** Determines what icon should represent the button. */
	Icon: string;
}
/** A light source that emits illumination from a single point. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PointLight) */
interface PointLight extends Light {
	readonly _nominal_PointLight: unique symbol;
	/** The size of the area that the PointLight will illuminate. */
	Range: number;
}
/** This service controls the points award system used to showcase a player's achievements and participation throughout Roblox. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PointsService) @deprecated This class was once used to control an ancient achievement system since removed and deprecated. It and its members should not be used in new work. */
interface PointsService extends Instance {
	readonly _nominal_PointsService: unique symbol;
	/** Attempts to award the user with the specified `Player.UserId` the specified number of points. @yields @deprecated This function was once part of the `PointService` class used to control an ancient achievement system since removed and deprecated. It should not be used in new work. */
	AwardPoints(userId: number, amount: number): LuaTuple<[userId: number, awarded: number, total: number, unused: number]>;
	/** Returns the number of points the current game has available to award to players. @deprecated This function was once part of the `PointService` class used to control an ancient achievement system since removed and deprecated. It should not be used in new work. */
	GetAwardablePoints(): number;
	/** Returns the total number of points a player has in the current game. @yields @deprecated This function was once part of the `PointService` class used to control an ancient achievement system since removed and deprecated. It should not be used in new work. */
	GetGamePointBalance(userId: number): number;
	/** Returns the total number of points the given player has across all games. @yields @deprecated This function was once part of the `PointService` class used to control an ancient achievement system since removed and deprecated. It should not be used in new work. */
	GetPointBalance(userId: number): number;
	/** Fires when points have been successfully awarded to a player, while also passing along the updated balance of points the player has in the current game and all games. @deprecated This function was once part of the `PointService` class used to control an ancient achievement system since removed and deprecated. It should not be used in new work. */
	readonly PointsAwarded: RBXScriptSignal<(userId: number, pointsAwarded: number, userBalanceInGame: number, userTotalBalance: number) => void>;
}
/** Helps you query information regarding policy compliance for players around the world based on age range, location, and platform type. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PolicyService) */
interface PolicyService extends Instance {
	readonly _nominal_PolicyService: unique symbol;
	/** Determines if a user can see brand project assets inside your experience. @yields */
	CanViewBrandProjectAsync(player: Player, brandProjectId: string): boolean;
	/** Returns policy information about a player based on geolocation, age group, and platform. @yields */
	GetPolicyInfoForPlayerAsync(player: Player): PolicyInfo;
}
/** Holds the `CFrame` applied to the `Motor6D` connected to its associated `BasePart`. The part which is controlled depends on the name of the Pose. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Pose) */
interface Pose extends PoseBase {
	readonly _nominal_Pose: unique symbol;
	/** This `CFrame` applies to the `Motor6D` corresponding with the `Pose` when the `Motor6D.Transform` is changed. */
	CFrame: CFrame;
	/** @deprecated This property is deprecated. Use the `AnimationTrack:AdjustWeight()` function when blending multiple animations. */
	MaskWeight: number;
	/** Adds a sub `Pose` to the `Pose` by parenting it. */
	AddSubPose(pose: Instance): void;
	/** Returns an array containing all sub `Poses` that have been added to a `Pose`. */
	GetSubPoses(): Pose[];
	/** Removes a sub `Pose` from the `Pose` by parenting it to `nil`. */
	RemoveSubPose(pose: Instance): void;
}
/** Base class of all 'Pose Instance' objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PoseBase) */
interface PoseBase extends Instance {
	readonly _nominal_PoseBase: unique symbol;
	/** The easing direction to use to reach the next Pose's value. */
	EasingDirection: Enum.PoseEasingDirection;
	/** The easing style to use to reach the next Pose's value. */
	EasingStyle: Enum.PoseEasingStyle;
	/** @deprecated This property is deprecated. Use the `AnimationTrack:AdjustWeight()` function when blending multiple animations. */
	Weight: number;
}
/** Abstract base class for post-processing effects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PostEffect) */
interface PostEffect extends Instance {
	readonly _nominal_PostEffect: unique symbol;
	/** Toggles whether or not the PostEffect is enabled. */
	Enabled: boolean;
}
/** Constraint which creates a rigid joint between two `Attachments`, allowing them to slide along one axis but not rotate. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PrismaticConstraint) */
interface PrismaticConstraint extends SlidingBallConstraint {
	readonly _nominal_PrismaticConstraint: unique symbol;
}
/** Procedural models support edit-time procedural generation. Instead of manually constructing model content, a procedural model generates its contents automatically in response to parameter changes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ProceduralModel) */
interface ProceduralModel extends Model {
	readonly _nominal_ProceduralModel: unique symbol;
	/** Stores errors that the generator module might encounter during generation. */
	readonly GenerationError: string;
	/** A reference to a `ModuleScript` that contains code which defines how the `ProceduralModel` generates its contents in response to parameter changes. */
	Generator: ModuleScript | undefined;
	/** Defines the bounding volume used for generation. */
	Size: Vector3;
	/** Immediately runs any pending generation instead of waiting for the scheduled regeneration. */
	ForceGeneration(): boolean;
	/** Waits for generation to complete after making parameter changes. @yields */
	WaitForGenerationAsync(): boolean;
}
/** An internal engine service that generates collision geometry (physics data) for `MeshPart` and `PartOperation` instances that need new physics. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ProcessInstancePhysicsService) */
interface ProcessInstancePhysicsService extends Instance {
	readonly _nominal_ProcessInstancePhysicsService: unique symbol;
}
/** An object that lets you prompt players to interact with an object in the 3D world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ProximityPrompt) */
interface ProximityPrompt extends Instance {
	readonly _nominal_ProximityPrompt: unique symbol;
	/** The action text shown to the user. */
	ActionText: string;
	/** Whether the prompt's `ProximityPrompt.ActionText` and `ProximityPrompt.ObjectText` will be localized according to the `ProximityPrompt.RootLocalizationTable`. */
	AutoLocalize: boolean;
	/** Whether the prompt can be activated by clicking/tapping on the prompt UI. */
	ClickablePrompt: boolean;
	/** Whether or not this prompt should be shown. */
	Enabled: boolean;
	/** Used to customize which prompts can be shown at the same time. */
	Exclusivity: Enum.ProximityPromptExclusivity;
	/** The gamepad button the player should press to trigger the prompt. */
	GamepadKeyCode: Enum.KeyCode;
	/** The duration, in seconds, that the player must hold the button/key down to trigger the prompt. */
	HoldDuration: number;
	/** The key the player should press to trigger the prompt. */
	KeyboardKeyCode: Enum.KeyCode;
	/** The maximum distance a Player's `character` can be from the `ProximityPrompt` for the prompt to appear. */
	MaxActivationDistance: number;
	/** The maximum distance at which a lightweight indicator for the prompt is shown, hinting at a nearby interaction before the player is close enough to trigger it. */
	MaxIndicatorDistance: number;
	/** An optional property that determines the object name text shown to the user. */
	ObjectText: string;
	/** Whether the prompt is hidden if the path between the player's `Camera` and object parented to the `ProximityPrompt` is obstructed. */
	RequiresLineOfSight: boolean;
	/** A reference to a `LocalizationTable` to be used to apply automated localization to this prompt's `ProximityPrompt.ActionText` and `ProximityPrompt.ObjectText`. */
	RootLocalizationTable: LocalizationTable | undefined;
	/** The style of the prompt's UI. */
	Style: Enum.ProximityPromptStyle;
	/** The pixel offset applied to the prompt's UI. */
	UIOffset: Vector2;
	/** Fires a signal indicating that the user began pressing the prompt GUI button. */
	InputHoldBegin(): void;
	/** Fires a signal indicating that the user ended pressing the prompt GUI button. */
	InputHoldEnd(): void;
	/** Fires on the client when a lightweight indicator for the prompt is no longer shown. */
	readonly IndicatorHidden: RBXScriptSignal<() => void>;
	/** Fires on the client when a lightweight indicator for the prompt becomes visible. */
	readonly IndicatorShown: RBXScriptSignal<() => void>;
	/** Triggered when a player begins holding down the `key`/button connected to a prompt with a non-zero `ProximityPrompt.HoldDuration`. */
	readonly PromptButtonHoldBegan: RBXScriptSignal<(playerWhoTriggered: Player) => void>;
	/** Triggers when the player ends holding down the button on a prompt with a non-zero `ProximityPrompt.HoldDuration`. */
	readonly PromptButtonHoldEnded: RBXScriptSignal<(playerWhoTriggered: Player) => void>;
	/** Triggers when the `prompt` becomes hidden. */
	readonly PromptHidden: RBXScriptSignal<() => void>;
	/** Triggers when the `prompt` becomes visible. */
	readonly PromptShown: RBXScriptSignal<(inputType: Enum.ProximityPromptInputType) => void>;
	/** Triggers when `key`/button is released, for longer events where the user is required to hold down the button. */
	readonly TriggerEnded: RBXScriptSignal<(playerWhoTriggered: Player) => void>;
	/** Triggered when the prompt `key`/button is pressed, or after a specified amount of time holding the button, if `ProximityPrompt.HoldDuration` is used. */
	readonly Triggered: RBXScriptSignal<(playerWhoTriggered: Player) => void>;
}
/** Allows developers to interact with `ProximityPrompt` objects in a global way. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ProximityPromptService) */
interface ProximityPromptService extends Instance {
	readonly _nominal_ProximityPromptService: unique symbol;
	/** Whether `ProximityPrompts` are enabled, and therefore shown, in-experience. */
	Enabled: boolean;
	/** Maximum number of prompt indicators that can be visible at once. */
	MaxIndicatorsVisible: number;
	/** Maximum number of `ProximityPrompts` that will be shown to the player. */
	MaxPromptsVisible: number;
	/** Triggers client-side when a prompt's indicator becomes hidden. */
	readonly IndicatorHidden: RBXScriptSignal<(prompt: ProximityPrompt) => void>;
	/** Triggers client-side when a prompt's indicator becomes visible. */
	readonly IndicatorShown: RBXScriptSignal<(prompt: ProximityPrompt) => void>;
	/** Triggers when the player begins holding down the `KeyboardKeyCode` key/button on a prompt with a non-zero `HoldDuration`. */
	readonly PromptButtonHoldBegan: RBXScriptSignal<(prompt: ProximityPrompt, playerWhoTriggered: Player) => void>;
	/** Triggers when the player stops holding down the `KeyboardKeyCode` key/button on a prompt with a non-zero `HoldDuration`. */
	readonly PromptButtonHoldEnded: RBXScriptSignal<(prompt: ProximityPrompt, playerWhoTriggered: Player) => void>;
	/** Triggers client-side when a prompt becomes hidden. */
	readonly PromptHidden: RBXScriptSignal<(prompt: ProximityPrompt) => void>;
	/** Triggers client-side when a prompt becomes visible. */
	readonly PromptShown: RBXScriptSignal<(prompt: ProximityPrompt, inputType: Enum.ProximityPromptInputType) => void>;
	/** Triggers when the player stops holding down the `KeyboardKeyCode` key/button while triggering a prompt. */
	readonly PromptTriggerEnded: RBXScriptSignal<(prompt: ProximityPrompt, playerWhoTriggered: Player) => void>;
	/** Triggers when the user interacts with this prompt. */
	readonly PromptTriggered: RBXScriptSignal<(prompt: ProximityPrompt, playerWhoTriggered: Player) => void>;
}
/** A service that centralizes uploading assets to Roblox, including publishing cage mesh edits and creating assets or asset versions. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PublishService) */
interface PublishService extends Instance {
	readonly _nominal_PublishService: unique symbol;
}
/** A pyramid-shaped handle that can be adorned to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/PyramidHandleAdornment) */
interface PyramidHandleAdornment extends HandleAdornment {
	readonly _nominal_PyramidHandleAdornment: unique symbol;
	/** Determines whether to render both faces of polygons in the adornment. */
	DoubleSided: boolean;
	/** Height of the pyramid adornment. */
	Height: number;
	/** The `AdornShading` mode that controls shading and whether the pyramid draws through occluding geometry. */
	Shading: Enum.AdornShading;
	/** Number of sides for the pyramid adornment. */
	Sides: number;
	/** Size of the pyramid adornment's base. */
	Size: number;
}
/** A container object for a single Ray. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RayValue) */
interface RayValue extends ValueBase {
	readonly _nominal_RayValue: unique symbol;
	/** The stored Ray. */
	Value: Ray;
	/** Fired when `RayValue.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: Ray) => void>;
	/** @deprecated This event is a deprecated variant of `RayValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: Ray) => void>;
}
/** A special version of the `Pages` class returned by `GenerateItemListAsync`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RecommendationPages) */
interface RecommendationPages extends Pages<RecommendationItem> {
	readonly _nominal_RecommendationPages: unique symbol;
}
/** A service that provides an interface for you to manage and display personalized content recommendations. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RecommendationService) */
interface RecommendationService extends Instance {
	readonly _nominal_RecommendationService: unique symbol;
	/** Returns a paginated list of personalized recommendation items for the specified request configuration. @yields */
	GenerateItemListAsync(generateRecommendationItemListRequest: GenerateRecommendationItemListRequest): RecommendationPages;
	/** Retrieves a single registered recommendation item by its `ItemId`. @yields */
	GetRecommendationItemAsync(itemId: string): RecommendationItem;
	/** Logs a user action, such as a reaction or play, taken on a recommended item. */
	LogActionEvent(actionType: EnumInput<Enum.RecommendationActionType>, itemId: string, tracingId: string, actionEventDetails?: RecommendationActionEventDetails): void;
	/** Logs an impression event, such as a user viewing a recommended item. */
	LogImpressionEvent(impressionType: EnumInput<Enum.RecommendationImpressionType>, itemId: string, tracingId: string, impressionEventDetails?: RecommendationImpressionEventDetails): void;
	/** Logs a user preference signal, such as follow or mute, toward a user, universe, or custom content tag. */
	LogPreferenceEvent(preferenceType: EnumInput<Enum.RecommendationPreferenceType>, targetType: EnumInput<Enum.RecommendationPreferenceTargetType>, targetId: string, tracingId: string, itemId: string): void;
	/** Registers a new item on the server so it can be included in recommendations, returning the generated `ItemId` and `ReferenceId`. @yields */
	RegisterItemAsync(player: Player, registerRecommendationItemsRequest: RegisterRecommendationItemRequest): RegisteredRecommendationItem;
	/** Removes a registered item from the recommendation system by its `ItemId`. @yields */
	RemoveItemAsync(itemId: string): void;
	/** Updates the mutable attributes of an existing recommendation item. @yields */
	UpdateItemAsync(updateRecommendationItemRequest: UpdateRecommendationItemRequest): void;
}
/** A currently unused object whose functionality was split into `ReflectionMetadataClasses` and `ReflectionMetadataEnums`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadata) */
interface ReflectionMetadata extends Instance {
	readonly _nominal_ReflectionMetadata: unique symbol;
}
/** Acts as a `Folder` containing information about callbacks for a `ReflectionMetadataClass`, and should be parented to it. `ReflectionMetadataMembers` that are parented to this object will be perceived as callbacks under the class this is parented to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataCallbacks) */
interface ReflectionMetadataCallbacks extends Instance {
	readonly _nominal_ReflectionMetadataCallbacks: unique symbol;
}
/** Registers information about a class, and its members. Should be parented to `ReflectionMetadataClasses`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataClass) */
interface ReflectionMetadataClass extends ReflectionMetadataItem {
	readonly _nominal_ReflectionMetadataClass: unique symbol;
	/** A number index, which refers to a specific class icon. */
	ExplorerImageIndex: number;
	/** Determines how this class is sorted in the Explorer compared to other classes. */
	ExplorerOrder: number;
	/** Toggles whether or not this object can be inserted through the Advanced Objects menu. */
	Insertable: boolean;
	/** Sets the class that this class would prefer parenting to. */
	PreferredParent: string;
}
/** An internal object which cannot be used by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataClasses) */
interface ReflectionMetadataClasses extends Instance {
	readonly _nominal_ReflectionMetadataClasses: unique symbol;
}
/** Registers information about an `Enum` and its EnumItems. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataEnum) */
interface ReflectionMetadataEnum extends ReflectionMetadataItem {
	readonly _nominal_ReflectionMetadataEnum: unique symbol;
}
/** Contains information about a specific EnumItem embedded within an Enum. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataEnumItem) */
interface ReflectionMetadataEnumItem extends ReflectionMetadataItem {
	readonly _nominal_ReflectionMetadataEnumItem: unique symbol;
}
/** Acts as a `Folder` for `ReflectionMetadataEnum` objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataEnums) */
interface ReflectionMetadataEnums extends Instance {
	readonly _nominal_ReflectionMetadataEnums: unique symbol;
}
/** Acts as a `Folder` containing information about events for a `ReflectionMetadataClass`, and should be parented to it. `ReflectionMetadataMembers` that are parented to this object will be perceived as events under the class this is parented to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataEvents) */
interface ReflectionMetadataEvents extends Instance {
	readonly _nominal_ReflectionMetadataEvents: unique symbol;
}
/** Acts as a `Folder` containing information about functions for a `ReflectionMetadataClass`, and should be parented to it. `ReflectionMetadataMembers` that are parented to this object will be perceived as functions under the class this is parented to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataFunctions) */
interface ReflectionMetadataFunctions extends Instance {
	readonly _nominal_ReflectionMetadataFunctions: unique symbol;
}
/** Acts as abstract properties for generic information about Classes, Members, Enums, and EnumItems. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataItem) */
interface ReflectionMetadataItem extends Instance {
	readonly _nominal_ReflectionMetadataItem: unique symbol;
	/** Whether or not this can be seen in studio. */
	Browsable: boolean;
	/** Describes the category of this class. */
	ClassCategory: string;
	/** Whether this item is only meaningful on the client. */
	ClientOnly: boolean;
	/** Describes a constraint for a single-argument function whose argument type is a `Object.ClassName`. */
	Constraint: string;
	/** Whether or not this item is deprecated. */
	Deprecated: boolean;
	/** Toggles whether this property can be edited from the Properties window. */
	EditingDisabled: boolean;
	/** Names the editor used for this property in the Properties window. */
	EditorType: string;
	/** Names a setting that controls whether this item is browsable. */
	FFlag: string;
	/** Vague value for showing if this depends on backend stuff. */
	IsBackend: boolean;
	/** The sort position of this property within its category in the Properties window. */
	PropertyOrder: number;
	/** Describes the context where this member can be used. If set to "Server", this member will not be available to auto fill when editing a `LocalScript`. If set to "Client", this member will not be available to auto fill when editing a `Script`. */
	ScriptContext: string;
	/** Whether this item is only meaningful on the server. */
	ServerOnly: boolean;
	/** The scaling mode for this property's slider bar in the Properties window. */
	SliderScaling: string;
	/** The maximum value of this property. Used with `ReflectionMetadataItem.UIMinimum` to control the slider bar of this property in the `Properties` window. */
	UIMaximum: number;
	/** The minimum value of this property. Used with `ReflectionMetadataItem.UIMaximum` to control the slider bar of this property in the `Properties` window. */
	UIMinimum: number;
	/** The number of potential values the property's slider bar can be set to, `ReflectionMetadataItem.UIMinimum` and `ReflectionMetadataItem.UIMaximum`. */
	UINumTicks: number;
}
/** An internal object which cannot be used by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataMember) */
interface ReflectionMetadataMember extends ReflectionMetadataItem {
	readonly _nominal_ReflectionMetadataMember: unique symbol;
}
/** Acts as a `Folder` containing information about properties for a `ReflectionMetadataClass`, and should be parented to it. `ReflectionMetadataMembers` that are parented to this object will be perceived as properties under the class this is parented to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataProperties) */
interface ReflectionMetadataProperties extends Instance {
	readonly _nominal_ReflectionMetadataProperties: unique symbol;
}
/** Acts as a `Folder` containing information about yielding functions for a `ReflectionMetadataClass`, and should be parented to it. `ReflectionMetadataMembers` that are parented to this object will be perceived as yielding functions under the class this is parented to. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionMetadataYieldFunctions) */
interface ReflectionMetadataYieldFunctions extends Instance {
	readonly _nominal_ReflectionMetadataYieldFunctions: unique symbol;
}
/** A service that allows scripts to query the engine's API at runtime for information about classes, properties, methods, and events. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReflectionService) */
interface ReflectionService extends Instance {
	readonly _nominal_ReflectionService: unique symbol;
	/** Returns information about a class when given its name, assuming that class is accessible. */
	GetClass(className: string, filter?: ReflectionClassFilter): ReflectedClass | undefined;
	/** Returns a list of all classes accessible with filters applied. */
	GetClasses(filter?: ReflectionClassFilter): ReflectedClass[];
	/** Returns a list of events for a given class with filters applied. */
	GetEventsOfClass(className: string, filter?: ReflectionMemberFilter): ReflectedEvent[] | undefined;
	/** Returns a list of methods for a given class with filters applied. */
	GetMethodsOfClass(className: string, filter?: ReflectionMemberFilter): ReflectedMethod[] | undefined;
	/** Returns a list of properties for a given class with filters applied. */
	GetPropertiesOfClass(className: string, filter?: ReflectionMemberFilter): ReflectedProperty[] | undefined;
}
/** Team Create service that executes Luau commands sent from a Studio client on the collaborative editing server and relays their output back to that client. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RemoteCommandService) */
interface RemoteCommandService extends Instance {
	readonly _nominal_RemoteCommandService: unique symbol;
	/** Returns the `Player` for the Studio collaborator who started the command that is currently executing. */
	GetExecutingPlayer(): Player | undefined;
	/** Returns a signal that fires on the server each time the Studio client that started the command sends it an update. */
	GetReceivedUpdateSignal(): RBXScriptSignal<(...values: unknown[]) => void>;
	/** Returns a signal that fires on the server when the command that is currently executing is being stopped. */
	GetStoppingSignal(): RBXScriptSignal<() => void>;
	/** Sends a set of values from the running command back to the Studio client that started it. */
	SendUpdate(...args: unknown[]): void;
}
/** Studio service that runs the server side of Luau remote debugging over DAP; not created during normal script execution. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RemoteDebuggerServer) */
interface RemoteDebuggerServer extends Instance {
	readonly _nominal_RemoteDebuggerServer: unique symbol;
}
/** An object which facilitates asynchronous, one-way communication across the client-server boundary. Scripts firing a `RemoteEvent` do not yield. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RemoteEvent) */
interface RemoteEvent<T extends Callback = Callback> extends BaseRemoteEvent {
	readonly _nominal_RemoteEvent: unique symbol;
	/** Fires the `OnClientEvent` event for each connected client. */
	FireAllClients(...values: Parameters<T>): void;
	/** Fires the `OnClientEvent` event for a specific client. */
	FireClient(player: Player, ...values: Parameters<T>): void;
	/** Fires the `OnServerEvent` event on the server from one connected client. */
	FireServer(...values: Parameters<T>): void;
	/** Fires from a `LocalScript` when either `FireClient()` or `FireAllClients()` is called on the same `RemoteEvent` instance from a `Script`. */
	readonly OnClientEvent: RBXScriptSignal<T>;
	/** Fires from a `Script` when `FireServer()` is called on the same `RemoteEvent` instance from a `LocalScript`. */
	readonly OnServerEvent: RBXScriptSignal<(player: Player, ...values: unknown[]) => void>;
}
/** An object which facilitates synchronous, two-way communication across the client-server boundary. Scripts invoking a `RemoteFunction` yield until they receive a response from the recipient. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RemoteFunction) */
interface RemoteFunction<T extends Callback = Callback> extends Instance {
	readonly _nominal_RemoteFunction: unique symbol;
	/** Invokes the `RemoteFunction` which in turn calls the `OnClientInvoke` callback. @yields */
	InvokeClient(player: Player, ...values: Parameters<T>): unknown;
	/** Invokes the `RemoteFunction` which in turn calls the `OnServerInvoke` callback. @yields */
	InvokeServer(...values: Parameters<T>): ReturnType<T>;
	/** Callback for when the `RemoteFunction` is invoked with `InvokeClient()`. */
	OnClientInvoke: T | undefined;
	/** Callback for when the `RemoteFunction` is invoked with `InvokeServer()`. */
	OnServerInvoke: ((player: Player, ...values: unknown[]) => ReturnType<T>) | undefined;
}
/** A singleton settings class that exposes rendering configuration for graphics quality, framerate management, and debug visualization in Roblox Studio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RenderSettings) */
interface RenderSettings extends Instance {
	readonly _nominal_RenderSettings: unique symbol;
}
/** A container whose contents are replicated to all clients (but not back to the server) first before anything else. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReplicatedFirst) */
interface ReplicatedFirst extends Instance {
	readonly _nominal_ReplicatedFirst: unique symbol;
	/** Immediately removes the default Roblox loading screen. */
	RemoveDefaultLoadingScreen(): void;
}
/** A container service for objects that are replicated to all clients. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReplicatedStorage) */
interface ReplicatedStorage extends Instance {
	readonly _nominal_ReplicatedStorage: unique symbol;
}
/** Reverberates audio, simulating the effect of bouncing off walls in a room. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ReverbSoundEffect) */
interface ReverbSoundEffect extends SoundEffect {
	readonly _nominal_ReverbSoundEffect: unique symbol;
	/** Sets how long it takes for the reverberating echoes to fade out completely. */
	DecayTime: number;
	/** Controls how many reflections are generated. */
	Density: number;
	/** Controls how smooth and reflective the simulated surfaces are. */
	Diffusion: number;
	/** The output volume of the original sound. */
	DryLevel: number;
	/** The output volume of the echoed effect. */
	WetLevel: number;
}
/** Creates a rigid connection between two `Attachments` or `Bones`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RigidConstraint) */
interface RigidConstraint extends Constraint {
	readonly _nominal_RigidConstraint: unique symbol;
}
/** Applies a force so that an assembly follows and faces a target part. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RocketPropulsion) @deprecated This object is deprecated and should not be used for new work. Use `LineForce` instead, and see the legacy conversion notes. */
interface RocketPropulsion extends BodyMover {
	readonly _nominal_RocketPropulsion: unique symbol;
	/** Determines the tendency of the assembly to face the `Target`. */
	CartoonFactor: number;
	/** Determines the maximum speed at which the assembly will move toward the `Target`. */
	MaxSpeed: number;
	/** Determines the maximum amount of thrust that will be exerted to move the assembly. */
	MaxThrust: number;
	/** Determines the maximum amount of torque that may be exerted to rotate the assembly towards the `Target`. */
	MaxTorque: Vector3;
	/** Determines the object towards which the assembly should follow/face. */
	Target: BasePart | undefined;
	/** Determines the world offset from the `Target` toward which the force/torque is exerted. */
	TargetOffset: Vector3;
	/** Determines the maximum distance from the `Target` at which the assembly must be in order for `ReachedTarget` to be fired. */
	TargetRadius: number;
	/** Determines the dampening applied to the assembly in order to prevent it from overshooting the `Target`. */
	ThrustD: number;
	/** Determines how aggressive of a force is applied in reaching the `Target`. */
	ThrustP: number;
	/** Determines the amount of dampening that to use in reaching the `Target`. */
	TurnD: number;
	/** Determines how aggressive of a torque is applied in facing the `Target`. */
	TurnP: number;
	/** Causes the assembly to stop moving toward its `Target`. */
	Abort(): void;
	/** Causes the assembly to start moving toward its `Target`. */
	Fire(): void;
	/** @deprecated This function is a deprecated variant of `RocketPropulsion:Fire()` which should be used instead. */
	fire(): void;
	/** Fires when the assembly comes within `TargetRadius` of the `Target`. */
	readonly ReachedTarget: RBXScriptSignal<() => void>;
}
/** Keeps two attachments separated by its defined `Length`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RodConstraint) */
interface RodConstraint extends Constraint {
	readonly _nominal_RodConstraint: unique symbol;
	/** The current distance between the constraint's `Attachments`. */
	readonly CurrentDistance: number;
	/** The distance apart at which the constraint attempts to keep its `Attachments`. */
	Length: number;
	/** The maximum angle between the rod and `Attachment0` when `LimitsEnabled` is true. */
	LimitAngle0: number;
	/** The maximum angle between the rod and `Attachment1` when `LimitsEnabled` is true. */
	LimitAngle1: number;
	/** Determines whether `LimitAngle0` and `LimitAngle1` control the angles between the rod and the respective attachments. */
	LimitsEnabled: boolean;
	/** The visualized thickness of the `RodConstraint`. */
	Thickness: number;
}
/** Simulates rope dynamics, preventing two attachments from separating further than a defined length. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RopeConstraint) */
interface RopeConstraint extends Constraint {
	readonly _nominal_RopeConstraint: unique symbol;
	/** The current distance between the constraint's `Attachments`. */
	readonly CurrentDistance: number;
	/** The maximum distance apart the two `Attachments` can be. */
	Length: number;
	/** Elasticity of the `Attachments` connected by the constraint when reaching the maximum defined `Length`. Constrained between 0 and 1. */
	Restitution: number;
	/** The visualized thickness of the `RopeConstraint`. */
	Thickness: number;
	/** Enables the winch motor. */
	WinchEnabled: boolean;
	/** The maximum force that the winch motor can apply. */
	WinchForce: number;
	/** The sharpness of the winch motor in reaching the `WinchTarget`. */
	WinchResponsiveness: number;
	/** A positive desired velocity at which the winch motor changes the rope length. */
	WinchSpeed: number;
	/** The target length for the winch motor. */
	WinchTarget: number;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Rotate) @deprecated This class works alongside the deprecated `SurfaceType` and should not be used for future work; use `HingeConstraint` instead. */
interface Rotate extends JointInstance {
	readonly _nominal_Rotate: unique symbol;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RotateP) @deprecated This class works alongside the deprecated `SurfaceType` and should not be used for future work; use `HingeConstraint` instead. */
interface RotateP extends DynamicRotate {
	readonly _nominal_RotateP: unique symbol;
}
/** Joins two parts and allows rotation driven by angular velocity from the Motor surface type. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RotateV) @deprecated This class works alongside the deprecated `SurfaceType` and should not be used for future work; use `HingeConstraint` instead. */
interface RotateV extends DynamicRotate {
	readonly _nominal_RotateV: unique symbol;
}
/** Represents a sequence of rotations and the interpolation curve between them. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RotationCurve) */
interface RotationCurve extends Instance {
	readonly _nominal_RotationCurve: unique symbol;
	/** Number of rotation keys in this curve. */
	readonly Length: number;
	/** Returns a copy of a key at a given index. */
	GetKeyAtIndex(index: number): RotationCurveKey;
	/** Returns the index of the last and first key of a period of time. */
	GetKeyIndicesAtTime(time: number): [before: number, after: number];
	/** Returns a copy of all the keys in the rotation curve as a Luau array of `RotationCurveKeys`. */
	GetKeys(): RotationCurveKey[];
	/** Samples the rotation curve at a given time and returns the corresponding rotation as a `CFrame`. */
	GetValueAtTime(time: number): CFrame | undefined;
	/** Adds the key passed as an argument to this curve. If a key at the same time is found, it will be replaced. */
	InsertKey(key: RotationCurveKey): [added: boolean, index: number];
	/** Removes a given number of keys starting from a given index. */
	RemoveKeyAtIndex(startingIndex: number, count?: number): number;
	/** Resets this curve's keys using the `RotationCurveKey` array passed as an argument. */
	SetKeys(keys: readonly RotationCurveKey[]): number;
}
/** Service responsible for all runtime activity and progression of time. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RunService) */
interface RunService extends Instance {
	readonly _nominal_RunService: unique symbol;
	/** The current run state of the game's simulation. */
	readonly RunState: Enum.RunState;
	/** Binds a custom function to be called at a fixed frequency before Animators update when fixed simulation is enabled, or immediately before `BindToSimulation` callbacks otherwise. */
	BindToAnimation(function_: (a: number) => void, frequency?: EnumInput<Enum.StepFrequency>, priority?: number): RBXScriptConnection;
	/** Binds an `Actor`-scoped function to run in parallel at a fixed frequency after serial `BindToAnimation()` callbacks. */
	BindToAnimationParallel(function_: (a: number) => void, frequency?: EnumInput<Enum.StepFrequency>, priority?: number): RBXScriptConnection;
	/** Given a string name of a function and a priority, this method binds the function to `RunService.PreRender`. */
	BindToRenderStep(name: string, priority: number, function_: (deltaTime: number) => void): void;
	/** Binds a custom function to be called at a fixed frequency which is independent of the frame rate. */
	BindToSimulation(function_: (a: number) => void, frequency?: EnumInput<Enum.StepFrequency>, priority?: number): RBXScriptConnection;
	/** Binds an `Actor`-scoped function to run in parallel at a fixed frequency after serial `BindToSimulation()` callbacks. */
	BindToSimulationParallel(function_: (a: number) => void, frequency?: EnumInput<Enum.StepFrequency>, priority?: number): RBXScriptConnection;
	/** Checks the `PredictionStatus` of a specific context instance, useful for debugging scripts affecting multiple instances where some might be predicted and others might not. */
	GetPredictionStatus(context: Instance): Enum.PredictionStatus;
	/** Returns whether the current environment is running on the client. */
	IsClient(): boolean;
	/** Returns whether the current environment is in `Edit` mode. */
	IsEdit(): boolean;
	/** Returns whether the client is currently in a resimulation step after a misprediction in the server authority model. */
	IsResimulating(): boolean;
	/** Returns whether a Run playtest has been initiated in Studio. */
	IsRunMode(): boolean;
	/** Returns whether the experience is currently running. */
	IsRunning(): boolean;
	/** Returns whether the current environment is running on the server. */
	IsServer(): boolean;
	/** Returns whether the current environment is running in Studio. */
	IsStudio(): boolean;
	/** Sets the prediction mode for an `Instance` to an `PredictionMode` value. */
	SetPredictionMode(context: Instance, mode: EnumInput<Enum.PredictionMode>): void;
	/** Unbinds a function that was bound to the render loop using `RunService:BindToRenderStep()`. */
	UnbindFromRenderStep(name: string): void;
	/** Fires once per frame at the end of the frame, with the real time elapsed since the previous frame. */
	readonly Heartbeat: RBXScriptSignal<(deltaTime: number) => void>;
	/** In the server authority model, fires during prediction when the engine detects that the client has diverged from the server's authoritative state. Intended for plugin-based debugging. */
	readonly Misprediction: RBXScriptSignal<(time: number, instances: MispredictedInstance[], stats: MispredictionStats) => void>;
	/** Fires after the physics simulation step completes, with the simulated time that step advanced. */
	readonly PostSimulation: RBXScriptSignal<(deltaTimeSim: number) => void>;
	/** Fires every frame, prior to the physics simulation but after rendering. */
	readonly PreAnimation: RBXScriptSignal<(deltaTimeSim: number) => void>;
	/** Fires every frame, prior to the frame being rendered. */
	readonly PreRender: RBXScriptSignal<(deltaTimeRender: number) => void>;
	/** Fires every frame, prior to the physics simulation. */
	readonly PreSimulation: RBXScriptSignal<(deltaTimeSim: number) => void>;
	/** Fires every frame, prior to the frame being rendered. */
	readonly RenderStepped: RBXScriptSignal<(deltaTime: number) => void>;
	/** In the server authority model, this fires after rolling back the predicted state due to a misprediction, but before resimulation begins. */
	readonly Rollback: RBXScriptSignal<(time: number) => void>;
	/** Fires every frame, prior to the physics simulation. */
	readonly Stepped: RBXScriptSignal<(time: number, deltaTime: number) => void>;
}
/** Measures the runtime average of a double value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RunningAverageItemDouble) */
interface RunningAverageItemDouble extends StatsItem {
	readonly _nominal_RunningAverageItemDouble: unique symbol;
}
/** Measures the runtime average of an integer value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RunningAverageItemInt) */
interface RunningAverageItemInt extends StatsItem {
	readonly _nominal_RunningAverageItemInt: unique symbol;
}
/** Measures the runtime average of a time interval value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/RunningAverageTimeIntervalItem) */
interface RunningAverageTimeIntervalItem extends StatsItem {
	readonly _nominal_RunningAverageTimeIntervalItem: unique symbol;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SceneAnalysisService) */
interface SceneAnalysisService extends Instance {
	readonly _nominal_SceneAnalysisService: unique symbol;
	/** @yields */
	GetAnimationMemoryAsync(): AnimationMemoryResult;
	/** @yields */
	GetAudioMemoryAsync(): AudioMemoryResult;
	/** @yields */
	GetInstanceCompositionAsync(): InstanceCompositionResult;
	/** @yields */
	GetScriptMemoryAsync(): ScriptMemoryResult;
	/** @yields */
	GetTriangleCompositionAsync(): TriangleCompositionResult;
	/** @yields */
	GetUnparentedInstancesAsync(): UnparentedInstancesResult;
}
/** Primary container of on-screen 2D user interface elements. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScreenGui) */
interface ScreenGui extends LayerCollector {
	readonly _nominal_ScreenGui: unique symbol;
	/** Whether to clip the contents of this `ScreenGui` to the device's safe area. */
	ClipToDeviceSafeArea: boolean;
	/** Controls the Z-index order in which multiple `ScreenGui` containers are drawn. */
	DisplayOrder: number;
	/** Determines whether the `ScreenGui` overflows into the range of Roblox's core UI elements. */
	IgnoreGuiInset: boolean;
	/** Specifies whether automatic UI compatibility transformations are applied to descendant "fullscreen" `GuiObjects` on displays with screen cutouts. */
	SafeAreaCompatibility: Enum.SafeAreaCompatibility;
	/** Controls the safe area insets that are applied to the contents of the `ScreenGui`. */
	ScreenInsets: Enum.ScreenInsets;
}
/** A child class of `Capture` for screenshots. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScreenshotCapture) */
interface ScreenshotCapture extends Capture {
	readonly _nominal_ScreenshotCapture: unique symbol;
}
/** A 2D user interface that allows users to capture and save screenshots to their local device. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScreenshotHud) */
interface ScreenshotHud extends Instance {
	readonly _nominal_ScreenshotHud: unique symbol;
	/** Asset ID of the icon used for the camera button. */
	CameraButtonIcon: string;
	/** The image content used as the icon for the camera button. */
	CameraButtonIconContent: Content;
	/** Screen location of the camera button. */
	CameraButtonPosition: UDim2;
	/** Screen location of the close button. */
	CloseButtonPosition: UDim2;
	/** Whether the `ScreenshotHud` closes automatically when a screenshot is taken. */
	CloseWhenScreenshotTaken: boolean;
	/** Whether the experience name in the overlay is enabled. @deprecated This property is deprecated. Do not use it for new work. */
	ExperienceNameOverlayEnabled: boolean;
	/** Whether Roblox's core GUI is hidden while a screenshot is captured. */
	HideCoreGuiForCaptures: boolean;
	/** Whether the local player's GUI is hidden while a screenshot is captured. */
	HidePlayerGuiForCaptures: boolean;
	/** `Font` used for the experience name in the overlay. @deprecated This property is deprecated. Do not use it for new work. */
	OverlayFont: Enum.Font;
	/** Has no effect. @deprecated This property is deprecated. Do not use it for new work. */
	UsernameOverlayEnabled: boolean;
	/** Determines whether the `ScreenshotHud` is visible. */
	Visible: boolean;
}
/** An object that contains and runs Luau code on the server. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Script) */
interface Script extends BaseScript {
	readonly _nominal_Script: unique symbol;
	/** The code to be executed. */
	Source: string;
}
/** A service that manages the execution of all `BaseScript` objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScriptContext) */
interface ScriptContext extends Instance {
	readonly _nominal_ScriptContext: unique symbol;
	/** Marks an instance and its descendant scripts for code-coverage tracking. Requires `PluginOrOpenCloud` security. */
	EnableCoverage(instance: Instance): void;
	/** Returns code-coverage statistics for scripts marked by `EnableCoverage()`. Requires `PluginOrOpenCloud` security. */
	GetCoverageStats(): ScriptCoverage[];
	/** Fired when an error occurs. */
	readonly Error: RBXScriptSignal<(message: string, stackTrace: string, script: LuaSourceContainer | undefined) => void>;
}
/** Provides programmatic breakpoint management, execution control, and runtime inspection of Luau scripts during a playtest. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScriptDebuggerService) */
interface ScriptDebuggerService extends Instance {
	readonly _nominal_ScriptDebuggerService: unique symbol;
}
/** Represents the ephemeral state of an open document in the Studio Script Editor, providing APIs for reading and editing code. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScriptDocument) */
interface ScriptDocument extends Instance {
	readonly _nominal_ScriptDocument: unique symbol;
}
/** This service is used for interacting with `ScriptDocument` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScriptEditorService) */
interface ScriptEditorService extends Instance {
	readonly _nominal_ScriptEditorService: unique symbol;
}
/** A service that captures sampling-based profiles of Luau script execution on the server or on a client. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScriptProfilerService) */
interface ScriptProfilerService extends Instance {
	readonly _nominal_ScriptProfilerService: unique symbol;
}
/** An unimplemented service that has zero functionality, in a similar manner to the `LocalWorkspace` service. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScriptService) */
interface ScriptService extends Instance {
	readonly _nominal_ScriptService: unique symbol;
}
/** `ScrollingFrame` is a special `Frame` type with built-in scrolling interactivity and different ways to customize how the scrolling works. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ScrollingFrame) */
interface ScrollingFrame extends GuiObject {
	readonly _nominal_ScrollingFrame: unique symbol;
	/** The size of the area that is scrollable, in offsets. */
	readonly AbsoluteCanvasSize: Vector2;
	/** The size of the frame, in offsets, without the scroll bars. */
	readonly AbsoluteWindowSize: Vector2;
	/** Determines whether `ScrollingFrame.CanvasSize` is resized based on child content. */
	AutomaticCanvasSize: Enum.AutomaticSize;
	/** Image that displays on the bottom of a vertical scroll bar, or the right of a horizontal scroll bar (rotated 90&deg; counterclockwise for a horizontal scroll bar). */
	BottomImage: string;
	/** The `Content`-typed equivalent of `BottomImage`. */
	BottomImageContent: Content;
	/** Reflects the current positional offset of the canvas within the frame, in pixels, and sets the position of scroll bars accordingly. */
	CanvasPosition: Vector2;
	/** Determines the size of the scrollable area. */
	CanvasSize: UDim2;
	/** Determines if and when elastic scrolling is allowed on touch‑enabled devices. */
	ElasticBehavior: Enum.ElasticBehavior;
	/** Indicates whether `CanvasSize` is inset by `ScrollBarThickness` on the horizontal axis. */
	HorizontalScrollBarInset: Enum.ScrollBarInset;
	/** Image which spans the area between `TopImage` and `BottomImage` (rotated 90&deg; counterclockwise for a horizontal scroll bar). */
	MidImage: string;
	/** The `Content`-typed equivalent of `MidImage`. */
	MidImageContent: Content;
	/** Determines how the rendered scroll bar images are colorized. */
	ScrollBarImageColor3: Color3;
	/** Determines the opacity of the scroll bar images. */
	ScrollBarImageTransparency: number;
	/** Thickness of the scroll bar in pixels; applies to both horizontal and vertical scroll bars. */
	ScrollBarThickness: number;
	/** Determines the direction(s) in which scrolling is allowed. */
	ScrollingDirection: Enum.ScrollingDirection;
	/** Determines whether scrolling is allowed on the frame. */
	ScrollingEnabled: boolean;
	/** Image which displays on the top of a vertical scroll bar, or the left of a horizontal scroll bar (rotated 90&deg; counterclockwise for a horizontal scroll bar). */
	TopImage: string;
	/** The `Content`-typed equivalent of `TopImage`. */
	TopImageContent: Content;
	/** Indicates whether `CanvasSize` is inset by `ScrollBarThickness` on the vertical axis. */
	VerticalScrollBarInset: Enum.ScrollBarInset;
	/** Indicates whether the vertical scroll bar is positioned to the left or right of the canvas. */
	VerticalScrollBarPosition: Enum.VerticalScrollBarPosition;
	/** Returns a `Vector2` representing the current inertial scroll velocity after the user stops their input. */
	GetScrollVelocity(): Vector2;
	/** Resets the inertial scroll velocity of the `ScrollingFrame` to `0` on both axes. */
	ResetScrollVelocity(): void;
}
/** A type of `BasePart` that characters can 'sit' in. When a character touches an enabled Seat object, it will be attached to the part by a `Weld` and the default character scripts will play a sitting animation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Seat) */
interface Seat extends Part {
	readonly _nominal_Seat: unique symbol;
	/** Whether or not the seat is usable. If set to true, the seat will act as a normal part. */
	Disabled: boolean;
	/** The humanoid that is sitting in the seat. */
	readonly Occupant: Humanoid | undefined;
	/** Forces the character with the specified `Humanoid` to sit in the Seat. */
	Sit(humanoid: Instance): void;
}
/** The Selection service controls the `Instances` that are selected in Roblox Studio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Selection) */
interface Selection extends Instance {
	readonly _nominal_Selection: unique symbol;
	/** The thickness of the selection highlight outline drawn around selected `Instances` in Roblox Studio's viewport. */
	readonly SelectionThickness: number;
	/** Fires when the `Instances` selected in Roblox Studio changes. */
	readonly SelectionChanged: RBXScriptSignal<() => void>;
}
/** Renders a 3D box around its `Adornee`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SelectionBox) */
interface SelectionBox extends InstanceAdornment {
	readonly _nominal_SelectionBox: unique symbol;
	/** Determines the thickness of the boxes outlines, in studs. */
	LineThickness: number;
	/** A `BrickColor` version of `SurfaceColor3`. @deprecated This property is deprecated in favor of `SurfaceColor3` which uses the more precise `Color3` data type instead of a `BrickColor` used by this property. */
	SurfaceColor: BrickColor;
	/** Determines the color of the box's surfaces. */
	SurfaceColor3: Color3;
	/** Determines the transparency of the box's surfaces. */
	SurfaceTransparency: number;
}
/** Studio service that draws selection outline highlights for the local user's selection and for Team Create collaborators' selections. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SelectionHighlightManager) */
interface SelectionHighlightManager extends Instance {
	readonly _nominal_SelectionHighlightManager: unique symbol;
}
/** Abstract class for `SelectionPartLasso` and `SelectionPartLasso`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SelectionLasso) */
interface SelectionLasso extends GuiBase3d {
	readonly _nominal_SelectionLasso: unique symbol;
	/** The Humanoid that the Lasso belongs to, and will come from. */
	Humanoid: Humanoid | undefined;
}
/** An instance used to display a "lasso" between a `Humanoid` Torso and a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SelectionPartLasso) @deprecated SelectionPartLasso has been deprecated. Developers are advised to use the `Beam` object instead. */
interface SelectionPartLasso extends SelectionLasso {
	readonly _nominal_SelectionPartLasso: unique symbol;
	/** Sets the target of the lasso object. @deprecated SelectionPartLasso has been deprecated. Developers are advised to use the `Beam` object instead. */
	Part: BasePart | undefined;
}
/** [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SelectionPointLasso) @deprecated The SelectionPointLasso class is deprecated. It should not be used for new work. */
interface SelectionPointLasso extends SelectionLasso {
	readonly _nominal_SelectionPointLasso: unique symbol;
	/** Sets the Vector3 target of the lasso object. @deprecated SelectionPartLasso has been deprecated. Developers are advised to use the `Beam` object instead. */
	Point: Vector3;
}
/** Renders a 3D sphere around its `Adornee`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SelectionSphere) */
interface SelectionSphere extends PVAdornment {
	readonly _nominal_SelectionSphere: unique symbol;
	/** A `BrickColor` version of `SurfaceColor3`. @deprecated This property is deprecated in favor of `SurfaceColor3` which uses the more precise `Color3` data type instead of a `BrickColor` used by this property. */
	SurfaceColor: BrickColor;
	/** Determines the color of the sphere's surface. */
	SurfaceColor3: Color3;
	/** Determines the transparency of the sphere's surface. */
	SurfaceTransparency: number;
}
/** Controls the built-in self view, the `CoreGui` element that shows a player a preview of their own character within an experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SelfViewConfiguration) */
interface SelfViewConfiguration extends BaseCoreGuiConfiguration {
	readonly _nominal_SelfViewConfiguration: unique symbol;
	/** Determines whether the built-in self view is currently open. */
	Open: boolean;
}
/** An abstract class for various sensor instance types. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SensorBase) */
interface SensorBase extends Instance {
	readonly _nominal_SensorBase: unique symbol;
	/** Determines how the sensor will update its output data. */
	UpdateType: Enum.SensorUpdateType;
	/** Recomputes the sensor's output properties immediately. @deprecated This method should not be used in new work. */
	Sense(): void;
	/** Fires when one of the sensor's output properties changes value. */
	readonly OnSensorOutputChanged: RBXScriptSignal<() => void>;
}
/** Serializes and deserializes `instances` to and from the `.rbxm` format. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SerializationService) */
interface SerializationService extends Instance {
	readonly _nominal_SerializationService: unique symbol;
	/** Deserializes a `buffer` containing `.rbxm` content, returning a list of `instances`. @yields */
	DeserializeInstancesAsync(buffer: buffer): Instance[];
	/** Turns a serialized `buffer` back into the value it holds. */
	DeserializeValue(buffer: buffer, format?: EnumInput<Enum.SerializationFormat>): unknown;
	/** Serializes a list of `instances` to the `.rbxm` format, returning a `buffer` or `.rbxm` content. @yields */
	SerializeInstancesAsync(inputInstances: readonly Instance[]): buffer;
	/** Turns a value, such as a Roblox datatype or a table of them, into a `buffer`. */
	SerializeValue(value: unknown, format?: EnumInput<Enum.SerializationFormat>): buffer;
}
/** The server-side `NetworkReplicator` that manages replication of data model changes between the server to a single connected client. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ServerReplicator) */
interface ServerReplicator extends NetworkReplicator {
	readonly _nominal_ServerReplicator: unique symbol;
}
/** A container service for server-only `Script` objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ServerScriptService) */
interface ServerScriptService extends Instance {
	readonly _nominal_ServerScriptService: unique symbol;
}
/** A container whose contents are only accessible on the server. Objects descending from ServerStorage will not replicate to the client and will not be accessible from `LocalScripts`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ServerStorage) */
interface ServerStorage extends Instance {
	readonly _nominal_ServerStorage: unique symbol;
}
/** A ServiceProvider is an abstract class, which stores, and provides certain singleton classes, depending on what inherited class you are using its members with. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ServiceProvider) */
interface ServiceProvider<T = Services> extends Instance {
	readonly _nominal_ServiceProvider: unique symbol;
	/** Returns the service specified by the given className if it's already created, errors for an invalid name. */
	FindService<K extends keyof T>(className: K): T[K] | undefined;
	/** Returns the service with the requested class name, creating it if it does not exist. */
	GetService<K extends keyof T>(className: K): T[K];
	/** @deprecated This deprecated function is a variant of `ServiceProvider:GetService()` which should be used instead. */
	getService<K extends keyof T>(className: K): T[K];
	/** @deprecated This item has been superseded by `ServiceProvider:GetService()` which should be used in all new work. */
	service<K extends keyof T>(className: K): T[K];
	/** Fires when the current place is exited. */
	readonly Close: RBXScriptSignal<() => void>;
	/** Fired when a service is created. */
	readonly ServiceAdded: RBXScriptSignal<(service: Instance) => void>;
	/** Fired when a service is about to be removed. */
	readonly ServiceRemoving: RBXScriptSignal<(service: Instance) => void>;
}
/** Provides a global registry of named `SharedTable` objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SharedTableRegistry) */
interface SharedTableRegistry extends Instance {
	readonly _nominal_SharedTableRegistry: unique symbol;
	/** Gets the registered `SharedTable` with the specified name. */
	GetSharedTable(name: string): SharedTable;
	/** Registers the provided `SharedTable` with the specified name. */
	SetSharedTable(name: string, st?: SharedTable): void;
}
/** Displays a shirt texture on a `Humanoid` rig. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Shirt) */
interface Shirt extends Clothing {
	readonly _nominal_Shirt: unique symbol;
	/** Determines the texture of the `Shirt`. */
	ShirtTemplate: string;
	/** Specifies the asset URI of the shirt texture. */
	ShirtTemplateContent: Content;
}
/** Applies a texture to the front surface of a character's torso, used to display t-shirts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ShirtGraphic) */
interface ShirtGraphic extends CharacterAppearance {
	readonly _nominal_ShirtGraphic: unique symbol;
	/** Determines the colorization to be applied to the `ShirtGraphic` texture. */
	Color3: Color3;
	/** The content ID link pointing to the `ShirtGraphic` texture hosted on the Roblox website. This property sets the texture associated with a t-shirt. */
	Graphic: string;
	/** Specifies the asset URI of the t-shirt texture. */
	TextureContent: Content;
}
/** Translates player input into throttle and steer axis values for a `SkateboardPlatform`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SkateboardController) */
interface SkateboardController extends Controller {
	readonly _nominal_SkateboardController: unique symbol;
	/** The direction of movement, tied to the keys A and D. Must be 1 (right), 0 (straight), or -1 (left). Will refresh back to 0 unless constantly set. */
	readonly Steer: number;
	/** The direction of movement, tied to the keys W and S. Must be an integer 1 (forward), 0 (null), or -1 (reverse). Will refresh back to 0 unless constantly set. */
	readonly Throttle: number;
	/** Fired when any input state of the skateboard controller is updated. */
	readonly AxisChanged: RBXScriptSignal<(axis: string) => void>;
}
/** A SkateboardPlatform can be used to create a skateboard. When characters get on a skateboard, they are stuck to it until they press the escape key. Until then, the character uses skateboard animations and travels faster than a walking character. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SkateboardPlatform) @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
interface SkateboardPlatform extends Part {
	readonly _nominal_SkateboardPlatform: unique symbol;
	/** The SkateboardPlatform's active SkateboardController. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	readonly Controller: SkateboardController | undefined;
	/** The `Humanoid` that is controlling the SkateboardPlatform. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	readonly ControllingHumanoid: Humanoid | undefined;
	/** The direction of movement, tied to the keys A and D. Must be 1 (right), 0 (straight), or -1 (left). Will refresh back to 0 unless constantly set. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	Steer: number;
	/** If true, wheels won't roll without user input. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	StickyWheels: boolean;
	/** The direction of movement, tied to the keys W and S. Must be an integer 1 (forward), 0 (null), or -1 (reverse). Will refresh back to 0 unless constantly set. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	Throttle: number;
	/** Adds ''impulseWorld'' to the SkateboardPlatform's `BasePart.Velocity`. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	ApplySpecificImpulse(impulseWorld: Vector3): void;
	/** Fired when the skateboard is equipped. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	readonly Equipped: RBXScriptSignal<(humanoid: Humanoid, skateboardController: SkateboardController) => void>;
	/** Fired when the SkateboardPlatform's `SkateboardPlatform.ControllingHumanoid` changes the force being used on the SkateboardPlatform. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	readonly MoveStateChanged: RBXScriptSignal<(newState: Enum.MoveState, oldState: Enum.MoveState) => void>;
	/** Fired whenever the skateboard is unequipped. @deprecated The SkateboardPlatform object has been deprecated and is no longer supported by Roblox. Developers looking to create skateboards or similar vehicles are advised to program their own systems. Additionally, the `VehicleSeat` object can be used to quickly create simple vehicles. */
	readonly Unequipped: RBXScriptSignal<(humanoid: Humanoid) => void>;
	/** @deprecated This deprecated event is a variant of `SkateboardPlatform.Equipped` which has also been deprecated. Neither event should be used in new work. */
	readonly equipped: RBXScriptSignal<(humanoid: Humanoid, skateboardController: SkateboardController) => void>;
	/** @deprecated This deprecated event is a variant of `SkateboardPlatform.Unequipped` which has also been deprecated. Neither event should be used in new work. */
	readonly unequipped: RBXScriptSignal<(humanoid: Humanoid) => void>;
}
/** Historically changed the colors of body parts to match the `Skin.SkinColor` property. Superseded by the `BodyColors` class. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Skin) @deprecated This object has been deprecated and superseded by `BodyColors`. The Skin object does not function on R15 characters and should not be used for new work. `BodyColors` functions with R15 characters and allows the colors of each limb to be set individually. */
interface Skin extends CharacterAppearance {
	readonly _nominal_Skin: unique symbol;
	/** @deprecated This object has been deprecated and superseded by `BodyColors`. The Skin object does not function on R15 characters and should not be used for new work. `BodyColors` functions with R15 characters and allows the colors of each limb to be set individually. */
	SkinColor: BrickColor;
}
/** Changes the default appearance of the experience's sky. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Sky) */
interface Sky extends Instance {
	readonly _nominal_Sky: unique symbol;
	/** Sets whether the sun, moon, and stars will render in the skybox. */
	CelestialBodiesShown: boolean;
	/** The perceived angular size of the moon while using this skybox, in degrees. Defaults to `11` and is clamped to the range `[0, 60]`. */
	MoonAngularSize: number;
	/** The image displayed for the moon while using this skybox. */
	MoonTextureContent: Content;
	/** The texture of the moon while using this skybox. */
	MoonTextureId: string;
	/** The image displayed on the back surface of the skybox. */
	SkyboxBackContent: Content;
	/** The URL link to a picture for the back surface of the sky. */
	SkyboxBk: string;
	/** Asset ID for the bottom surface of the skybox. */
	SkyboxDn: string;
	/** The image displayed on the bottom surface of the skybox. */
	SkyboxDownContent: Content;
	/** The image displayed on the front surface of the skybox. */
	SkyboxFrontContent: Content;
	/** Asset ID for the front surface of the skybox. */
	SkyboxFt: string;
	/** The image displayed on the left surface of the skybox. */
	SkyboxLeftContent: Content;
	/** Asset ID for the left surface of the skybox. */
	SkyboxLf: string;
	/** Angle of the skybox, in degrees, with rotation order of Y, X, Z. */
	SkyboxOrientation: Vector3;
	/** The image displayed on the right surface of the skybox. */
	SkyboxRightContent: Content;
	/** Asset ID for the right surface of the skybox. */
	SkyboxRt: string;
	/** Asset ID for the top surface of the skybox. */
	SkyboxUp: string;
	/** The image displayed on the top surface of the skybox. */
	SkyboxUpContent: Content;
	/** How many stars are shown in the skybox. */
	StarCount: number;
	/** The perceived angular size of the sun while using this skybox, in degrees. */
	SunAngularSize: number;
	/** The image displayed for the sun while using this skybox. */
	SunTextureContent: Content;
	/** The texture of the sun while using this skybox. */
	SunTextureId: string;
}
/** The base class for constraints that allow their attachments to slide along an axis. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SlidingBallConstraint) */
interface SlidingBallConstraint extends Constraint {
	readonly _nominal_SlidingBallConstraint: unique symbol;
	/** Sets whether the translation of the `SlidingBallConstraint` is actuated and, if so, what kind of actuation. */
	ActuatorType: Enum.ActuatorType;
	/** The current offset between the constraint's `Attachments`. */
	readonly CurrentPosition: number;
	/** Sets whether the `SlidingBallConstraint` will limit the range of translation. */
	LimitsEnabled: boolean;
	/** Specifies the "sharpness" of the linear servo motor in reaching the `TargetPosition`. */
	LinearResponsiveness: number;
	/** The lower positional limit along the X axis of `Attachment0` if `LimitsEnabled` is true. */
	LowerLimit: number;
	/** The constraint's maximum acceleration when `ActuatorType` is set to `Motor` as the constraint attempts to reach its desired `Velocity`. */
	MotorMaxAcceleration: number;
	/** The constraint's maximum force when `ActuatorType` is set to `Motor`, as the constraint attempts to reach its desired `Velocity`. */
	MotorMaxForce: number;
	/** The elasticity of the constraint's `Attachments` when they reach the end of the range specified by `UpperLimit` and `LowerLimit`, assuming `LimitsEnabled` is set to true. */
	Restitution: number;
	/** The constraint's maximum force when `ActuatorType` is set to `Servo`, as the constraint attempts to reach its desired `Speed`. */
	ServoMaxForce: number;
	/** The constraint's visualized size. */
	Size: number;
	/** @deprecated This property should not be used in new work. */
	SoftlockServoUponReachingTarget: boolean;
	/** The constraint's desired speed when `ActuatorType` is set to `Servo`, as the constraint translates towards its `TargetPosition`. Measured in studs per second. */
	Speed: number;
	/** The constraint's attempted target position when `ActuatorType` is set to `Servo`. Measured in studs. */
	TargetPosition: number;
	/** The upper positional limit along the X axis of `Attachment0` if `LimitsEnabled` is true. */
	UpperLimit: number;
	/** The constraint's attempted velocity when `ActuatorType` is set to `Motor`. Measured in studs per second. */
	Velocity: number;
}
/** A service that fetches and caches SLIM (Scalable Lightweight Interactive Models) asset content representations for model rendering. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SlimContentProvider) */
interface SlimContentProvider extends CacheableContentProvider {
	readonly _nominal_SlimContentProvider: unique symbol;
}
/** A particle emitter with the visual aesthetic of smoke. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Smoke) */
interface Smoke extends Instance {
	readonly _nominal_Smoke: unique symbol;
	/** Determines the color of the smoke particles. */
	Color: Color3;
	/** Determines whether smoke particles emit. */
	Enabled: boolean;
	/** Determines how opaque smoke particles render. */
	Opacity: number;
	/** Determines the velocity of the smoke particles. */
	RiseVelocity: number;
	/** Determines the size of newly emit smoke particles. */
	Size: number;
	/** Value between 0-1 that controls the speed of the particle effect. */
	TimeScale: number;
}
/** Holds two parts together and functions identically to `Weld`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Snap) @deprecated */
interface Snap extends JointInstance {
	readonly _nominal_Snap: unique symbol;
}
/** Facilitates social functions that impact relationships made on the Roblox platform. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SocialService) */
interface SocialService extends Instance {
	readonly _nominal_SocialService: unique symbol;
	/** Indicates whether the given `Player` can invite other players to a call. @yields @deprecated */
	CanSendCallInviteAsync(player: Player): boolean;
	/** Indicates whether the given `Player` can invite other players. @yields */
	CanSendGameInviteAsync(player: Player, recipientId?: User | number): boolean;
	/** Returns the local player's RSVP status for the given event. @yields */
	GetEventRsvpStatusAsync(eventId: string): Enum.RsvpStatus;
	/** Returns details for the specified experience event or `nil` if it is unavailable. @yields */
	GetExperienceEventAsync(eventId: string): ExperienceEvent | undefined;
	/** Returns an array of dictionaries containing data for all members of the specified party who are currently in the experience. @yields */
	GetPartyAsync(partyId: string): PartyMemberInfo[];
	/** Returns a table of all presently connected `Player` objects whose `Player.PartyId` property matches the passed `partyId`. */
	GetPlayersByPartyId(partyId: string): Player[];
	/** Returns active and upcoming experience events for the current experience. @yields */
	GetUpcomingExperienceEventsAsync(): ExperienceEvent[];
	/** Hides the calling player's self view. */
	HideSelfView(): void;
	/** Prompts the player to submit feedback or a player support ticket about the current experience. @yields */
	PromptFeedbackSubmissionAsync(options?: PromptFeedbackOptions): void;
	/** Prompts the given `Player` with the invite screen. */
	PromptGameInvite(player: Player, experienceInviteOptions?: Instance): void;
	/** @yields @deprecated Use `PromptLinkSharingAsync()` instead. */
	PromptLinkSharing(player: Player, options?: LinkSharingOptions): EnumItem;
	/** Generates an expiring share link and prompts the given `Player` with the platform share sheet. @yields */
	PromptLinkSharingAsync(player: Player, options?: LinkSharingOptions): EnumItem;
	/** Prompts the given `Player` with the phone book. @deprecated */
	PromptPhoneBook(player: Player, tag: string): void;
	/** Prompts the local `Player` with a prompt to change their RSVP status to the given event. @yields */
	PromptRsvpToEventAsync(eventId: string): Enum.RsvpStatus;
	/** Shows the calling player's self view. */
	ShowSelfView(selfViewPosition?: EnumInput<Enum.SelfViewPosition>): void;
	/** Fires when a player's call invite state changes. @deprecated */
	readonly CallInviteStateChanged: RBXScriptSignal<(player: Player, inviteState: Enum.InviteState) => void>;
	/** Fires when a player closes an invite prompt. */
	readonly GameInvitePromptClosed: RBXScriptSignal<(player: Player, recipientIds: number[]) => void>;
	/** Fires when a player closes the phone book prompt. @deprecated */
	readonly PhoneBookPromptClosed: RBXScriptSignal<(player: Player) => void>;
	/** Fires when the player closes the share sheet opened by `PromptLinkSharingAsync()`. */
	readonly ShareSheetClosed: RBXScriptSignal<(player: Player) => void>;
	/** Callback for when a call is placed from the phone book. @deprecated */
	OnCallInviteInvoked: ((tag: string, callParticipantIds: unknown[]) => CallInviteTarget) | undefined;
}
/** An internal service which serves no functionality to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SolidModelContentProvider) */
interface SolidModelContentProvider extends CacheableContentProvider {
	readonly _nominal_SolidModelContentProvider: unique symbol;
}
/** An object that emits sound. This object can be placed within a `BasePart` or `Attachment` to emit a sound from a particular position within a place or world, or it can be attached elsewhere to play the sound at a constant volume throughout the entire place. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Sound) */
interface Sound extends Instance {
	readonly _nominal_Sound: unique symbol;
	/** A reference to an audio asset. */
	AudioContent: Content;
	/** The minimum distance, in studs, at which a 3D `Sound` (direct child of a `BasePart` or `Attachment`) will begin to attenuate (decrease in volume). @deprecated This property has deprecated in favor of `Sound.RollOffMinDistance` and `Sound.RollOffMaxDistance` which should be used instead in new work. */
	EmitterSize: number;
	/** This property is `true` when the `Sound` has loaded from Roblox servers and is ready to play. */
	readonly IsLoaded: boolean;
	/** Read-only property which returns `true` when the `Sound` is not playing. */
	readonly IsPaused: boolean;
	/** Read-only property which returns `true` when the `Sound` is playing. */
	readonly IsPlaying: boolean;
	/** A range denoting a desired loop start and loop end within the `PlaybackRegion`, in seconds. */
	LoopRegion: NumberRange;
	/** Sets whether or not the `Sound` repeats once it has finished playing. */
	Looped: boolean;
	/** The maximum distance, in studs, a client's listener can be from the `Sound\s` origin and still hear it. Only applies to Sounds parented to a `Part` or `Attachment` (3D sounds). @deprecated This property has deprecated in favor of `Sound.RollOffMinDistance` and `Sound.RollOffMaxDistance` which should be used instead in new work. */
	MaxDistance: number;
	/** The minimum distance at which a 3D `Sound` (direct child of a `BasePart` or `Attachment`) will begin to attenuate. Effectively, the emitter size. @deprecated MinDistance has been superseded by `Sound.EmitterSize`, whose name better describes this properties behavior. */
	MinDistance: number;
	/** Sets how high pitched and fast a `Sound` is when it is played. The greater the integer, the higher and faster the `Sound` is. @deprecated This property has been deprecated in favor of `Sound.PlaybackSpeed` whose name suits the behavior better. */
	Pitch: number;
	/** When `true`, the `Sound` will play when it is removed from the experience. */
	PlayOnRemove: boolean;
	/** A number between `0` and `1000` indicating how loud the `Sound` is currently playing back. */
	readonly PlaybackLoudness: number;
	/** A range denoting a desired start and stop time within the `TimeLength`, in seconds. */
	PlaybackRegion: NumberRange;
	/** If `true`, this property gives your `Sound` access to the `PlaybackRegion` and `LoopRegion` properties which can more-accurately control its playback. */
	PlaybackRegionsEnabled: boolean;
	/** Determines the speed at which a `Sound` will play, with higher values causing the sound to play faster and at a higher pitch. */
	PlaybackSpeed: number;
	/** Indicates whether the `Sound` is currently playing. */
	Playing: boolean;
	/** The maximum distance, in studs, a client's listener can be from the sound's origin and still hear it. Only applies to `Sounds` parented to a `BasePart` or `Attachment`. */
	RollOffMaxDistance: number;
	/** The minimum distance, in studs, at which a `Sound` which is parented to a `BasePart` or `Attachment` will begin to attenuate (decrease in volume). */
	RollOffMinDistance: number;
	/** Controls how the volume of a `Sound` which is parented to a `BasePart` or `Attachment` attenuates (fades out) as the distance between the listener and parent changes. */
	RollOffMode: Enum.RollOffMode;
	/** The `SoundGroup` that is linked to this `Sound`. */
	SoundGroup: SoundGroup | undefined;
	/** Content ID of the sound file to associate with the `Sound`. */
	SoundId: string;
	/** The length of the `Sound` in seconds. */
	readonly TimeLength: number;
	/** Progress of the `Sound` in seconds. Can be changed to move the playback position of the `Sound` both before and during playback. */
	TimePosition: number;
	/** The volume of the `Sound`. */
	Volume: number;
	/** @deprecated This deprecated property is a variant of `Sound.IsPlaying` which should be used instead. */
	readonly isPlaying: boolean;
	/** Pauses playback of the `Sound` if it is playing. */
	Pause(): void;
	/** Plays the `Sound`. */
	Play(): void;
	/** Resumes the `Sound`. */
	Resume(): void;
	/** Stops the `Sound`. */
	Stop(): void;
	/** @deprecated This deprecated function is a variant of `Sound:Pause()` which should be used instead. */
	pause(): void;
	/** @deprecated This deprecated function is a variant of `Sound:Play()` which should be used instead. */
	play(): void;
	/** @deprecated This deprecated function is a variant of `Sound:Stop()` which should be used instead. */
	stop(): void;
	/** Fires whenever the `Sound` loops. */
	readonly DidLoop: RBXScriptSignal<(soundId: string, numOfTimesLooped: number) => void>;
	/** Fires when the `Sound` has completed playback and stopped. */
	readonly Ended: RBXScriptSignal<(soundId: string) => void>;
	/** Fires when the `Sound` is loaded. */
	readonly Loaded: RBXScriptSignal<(soundId: string) => void>;
	/** Fires whenever the `Sound` is paused using `Pause()`. */
	readonly Paused: RBXScriptSignal<(soundId: string) => void>;
	/** Fires whenever the `Sound` is played using `Play()`. */
	readonly Played: RBXScriptSignal<(soundId: string) => void>;
	/** Fires when the `Sound` is resumed using `Resume()`. */
	readonly Resumed: RBXScriptSignal<(soundId: string) => void>;
	/** Fires when the `Sound` is stopped through using `Stop()`. */
	readonly Stopped: RBXScriptSignal<(soundId: string) => void>;
}
/** SoundEffect is the base class that all other sound effects derive from. A SoundEffect can be applied to either a `Sound` or `SoundGroup` by being parented to either. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SoundEffect) */
interface SoundEffect extends Instance {
	readonly _nominal_SoundEffect: unique symbol;
	/** Toggles the effect on and off. */
	Enabled: boolean;
	/** Determines the order the effect will be applied in relation to other effects. */
	Priority: number;
}
/** A `SoundGroup` is used to manage the volume and sound effects on multiple `Sounds` at once. `Sounds` in the SoundGroup will have their volume and effects adjusted by the SoundGroup. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SoundGroup) */
interface SoundGroup extends Instance {
	readonly _nominal_SoundGroup: unique symbol;
	/** The volume multiplier applied to `Sounds` that are in the `SoundGroup`. */
	Volume: number;
}
/** A service that determines various aspects of how the audio engine works. Most of its properties affect how `Sounds` play in the experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SoundService) */
interface SoundService extends Instance {
	readonly _nominal_SoundService: unique symbol;
	/** Determines whether acoustic simulation is enabled globally in the advanced audio system. */
	AcousticSimulationEnabled: boolean;
	/** The ambient sound environment preset applied to all `Sounds`. */
	AmbientReverb: Enum.ReverbType;
	/** Determines whether the default character sounds will use instances in the advanced audio system vs. `Sounds`. */
	readonly CharacterSoundsUseNewApi: Enum.RolloutState;
	/** Determines where (if anywhere) to place an `AudioListener` by default. */
	DefaultListenerLocation: Enum.ListenerLocation;
	/** The number of studs to be considered a meter by `SoundService` when simulating the Doppler effect for `Sounds`. */
	DistanceFactor: number;
	/** Degree to which the pitch of a `Sound` varies due to the Doppler effect. */
	DopplerScale: number;
	/** The `CFrame` that is used as the listener's position if `ListenerType` is set to `ListenerType.CFrame`. */
	ListenerCFrame: CFrame;
	/** The `Instance` whose translation or coordinate frame is used as the listener's position if `ListenerType` is set to `ListenerType.ObjectPosition` or `ListenerType.ObjectCFrame`. */
	ListenerObject: Instance | undefined;
	/** The current listener type used by 3D `Sounds` to determine where they will be heard from. */
	ListenerType: Enum.ListenerType;
	/** Sets whether `Sound` playback from a client will replicate to the server. */
	RespectFilteringEnabled: boolean;
	/** Determines how fast the volume of a `Sound` attenuates beyond its `Sound.RollOffMinDistance`. */
	RolloffScale: number;
	/** Returns the current listener type used by `Sounds`, as well as what that listener is currently set to. */
	GetListener(): LuaTuple<[listenerType: Enum.ListenerType, listener: CFrame | BasePart | undefined]>;
	/** Returns a number in seconds which increases as the audio engine mixes. */
	GetMixerTime(): number;
	/** Plays a copy of a `Sound` locally, such that it will only be heard by the client calling this method. */
	PlayLocalSound(sound: Instance): void;
	/** Sets the listener used by `Sounds`. */
	SetListener(listenerType: EnumInput<Enum.ListenerType>, ...listener: (CFrame | BasePart | undefined)[]): void;
}
/** A particle emitter with the visual aesthetic of sparkles. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Sparkles) */
interface Sparkles extends Instance {
	readonly _nominal_Sparkles: unique symbol;
	/** Determines the color of the sparkle particles. @deprecated This property is deprecated in favor of `Sparkles.SparkleColor`, which does the exact same thing. */
	Color: Color3;
	/** Determines whether sparkles are emit. */
	Enabled: boolean;
	/** Determines the color of the sparkle particles. */
	SparkleColor: Color3;
	/** Controls the speed of the sparkle effect. */
	TimeScale: number;
}
/** `SpawnLocations`, or "spawns" determine where a `Player` respawns when they die. They can be configured to allow only certain players to use each spawn, using `Teams`. They also control how `ForceFields` are set up for newly-spawned players. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SpawnLocation) */
interface SpawnLocation extends Part {
	readonly _nominal_SpawnLocation: unique symbol;
	/** Allows a `Player` to join the team by touching the `SpawnLocation`. When set to true, if a `Player` character comes into contact with the `SpawnLocation`, the player's `Player.TeamColor` will be set to `SpawnLocation.TeamColor`. */
	AllowTeamChangeOnTouch: boolean;
	/** The length of time, in seconds, that a `ForceField` will be applied to a `Player` character spawning at this `SpawnLocation`. If Duration is zero, the `ForceField` is never created, and it will not trigger the `Instance.DescendantAdded` or `Instance.ChildAdded` events. */
	Duration: number;
	/** Sets whether or not the `SpawnLocation` is enabled. When disabled players cannot spawn at the `SpawnLocation` and the AllowTeamChangeOnTouch functionality is disabled. */
	Enabled: boolean;
	/** Whether or not a `SpawnLocation` is affiliated with a specific team. This means that any `Player`, of any `Team`, can spawn on it if this property is set to true. */
	Neutral: boolean;
	/** Sets what team the `SpawnLocation` is affiliated to. If `SpawnLocation.Neutral` property is false, only `Players` with the same `Player.TeamColor` as the spawn's TeamColor will be able to spawn there. */
	TeamColor: BrickColor;
}
/** An internal service that is responsible for the behavior of `SpawnLocations`. Its functionality is not accessible to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SpawnerService) */
interface SpawnerService extends Instance {
	readonly _nominal_SpawnerService: unique symbol;
}
/** The `SpecialMesh` object applies a mesh to a `BasePart` depending on the `MeshType` property. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SpecialMesh) */
interface SpecialMesh extends FileMesh {
	readonly _nominal_SpecialMesh: unique symbol;
	/** Determines the type of mesh that will be applied to the `BasePart` the `SpecialMesh` is parented to. */
	MeshType: Enum.MeshType;
}
/** A sphere-shaped handle that can be adorned to a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SphereHandleAdornment) */
interface SphereHandleAdornment extends HandleAdornment {
	readonly _nominal_SphereHandleAdornment: unique symbol;
	/** Determines whether to render both faces of polygons in the adornment. */
	DoubleSided: boolean;
	/** Radius of the sphere adornment. */
	Radius: number;
	/** Determines how the sphere adornment is shaded and whether it draws through geometry that would otherwise occlude it. */
	Shading: Enum.AdornShading;
}
/** A light source that emits light directionally in the shape of a cone with a spherical base. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SpotLight) */
interface SpotLight extends Light {
	readonly _nominal_SpotLight: unique symbol;
	/** The angle of which the light is shone from the SpotLight. */
	Angle: number;
	/** Sets the side of the parent that the SpotLight comes from. */
	Face: Enum.NormalId;
	/** The size of the area that the SpotLight will illuminate. */
	Range: number;
}
/** Simulates spring and damper behavior between two attachments. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SpringConstraint) */
interface SpringConstraint extends Constraint {
	readonly _nominal_SpringConstraint: unique symbol;
	/** The number of coils visualized on the `SpringConstraint`. */
	Coils: number;
	/** The current distance between the constraint's `Attachments`. */
	readonly CurrentLength: number;
	/** Damping constant for the `SpringConstraint`. Multiplied to the velocity of the constraint's `Attachments` to reduce the spring force applied. */
	Damping: number;
	/** Natural resting length of the spring. */
	FreeLength: number;
	/** Sets whether the `SpringConstraint` enforces a minimum and maximum length. */
	LimitsEnabled: boolean;
	/** The maximum force the `SpringConstraint` can apply on its `Attachments`. */
	MaxForce: number;
	/** The maximum separation the SpringConstraint will allow if `LimitsEnabled` is true. */
	MaxLength: number;
	/** The minimum separation the SpringConstraint will allow if `LimitsEnabled` is true. */
	MinLength: number;
	/** The visualized radius of the spring's coils. */
	Radius: number;
	/** The strength of the spring. The higher this value the more force will be applied when the attachments are separated a different length than the `FreeLength`. */
	Stiffness: number;
	/** The visualized thickness of the spring's coils. */
	Thickness: number;
}
/** A container for `Scripts` that run only in the standalone plugin `DataModel` at Roblox Studio startup. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StandalonePluginScripts) */
interface StandalonePluginScripts extends Instance {
	readonly _nominal_StandalonePluginScripts: unique symbol;
}
/** A generic Pages object that can contain variable data depending on the method that returned it. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StandardPages) */
interface StandardPages<T = unknown> extends Pages<T> {
	readonly _nominal_StandardPages: unique symbol;
}
/** Stores instances to be parented to a player's character when it spawns. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StarterCharacterScripts) */
interface StarterCharacterScripts extends StarterPlayerScripts {
	readonly _nominal_StarterCharacterScripts: unique symbol;
}
/** If the game allows gear, `StarterGear` is a container automatically inserted into each `Player` object when the player joins the game. Whenever the player's character spawns, the contents of that player's `StarterGear` are copied into the player's `Backpack`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StarterGear) */
interface StarterGear extends Instance {
	readonly _nominal_StarterGear: unique symbol;
}
/** A container for `LayerCollector` objects to be copied into the `PlayerGui` of `Players`. Also provides a range of functions for interacting with the `CoreGui`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StarterGui) */
interface StarterGui extends BasePlayerGui {
	readonly _nominal_StarterGui: unique symbol;
	/** Determines whether each child parented to the StarterGui will be cloned into a player's PlayerGui when that player's character is respawned. @deprecated This property is deprecated. Use `LayerCollector.ResetOnSpawn` to control the resetting behavior for individual `LayerCollector` objects. */
	ResetPlayerGuiOnSpawn: boolean;
	/** Sets the default screen orientation mode for users with mobile devices. */
	ScreenOrientation: Enum.ScreenOrientation;
	/** Determines whether the contents of `StarterGui` is visible in Studio. */
	ShowDevelopmentGui: boolean;
	/** Controls whether the gamepad virtual cursor is enabled for navigating `GuiObjects` with a controller. */
	VirtualCursorMode: Enum.VirtualCursorMode;
	/** Returns a variable that has been specified by a Roblox core script. @yields */
	GetCore<K extends keyof GettableCores>(parameterName: K): GettableCores[K];
	/** Returns whether the given `CoreGuiType`is enabled, or if it has been disabled using `StarterGui:SetCoreGuiEnabled()`. */
	GetCoreGuiEnabled(coreGuiType: EnumInput<Enum.CoreGuiType>): boolean;
	/** Allows you to perform certain interactions with Roblox's core scripts. */
	SetCore<K extends keyof SettableCores>(parameterName: K, value: SettableCores[K]): void;
	/** Sets whether the `CoreGui` element associated with the given `CoreGuiType` is enabled or disabled. */
	SetCoreGuiEnabled(coreGuiType: EnumInput<Enum.CoreGuiType>, enabled: boolean): void;
}
/** A container whose contents are copied into each player's `Backpack` when their player character spawns. It is generally used to hold `Tools`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StarterPack) */
interface StarterPack extends Instance {
	readonly _nominal_StarterPack: unique symbol;
}
/** A service which allows the defaults of properties in the `Player` object to be set. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StarterPlayer) */
interface StarterPlayer extends Instance {
	readonly _nominal_StarterPlayer: unique symbol;
	/** Describes the current game's permission levels regarding custom avatar animations from the website. */
	readonly AllowCustomAnimations: boolean;
	/** Sets whether the character will automatically jump when hitting an obstacle on a mobile device. */
	AutoJumpEnabled: boolean;
	/** The maximum distance the player's default camera is allowed to zoom out in studs. */
	CameraMaxZoomDistance: number;
	/** The minimum distance in studs the player's default camera is allowed to zoom in. */
	CameraMinZoomDistance: number;
	/** Changes the default camera's mode to either first or third person. */
	CameraMode: Enum.CameraMode;
	/** Determines the starting value of `Humanoid.BreakJointsOnDeath` for `Player.Character`. */
	CharacterBreakJointsOnDeath: boolean;
	/** Determines the starting value of `Humanoid.JumpHeight` for `Player.Character`. */
	CharacterJumpHeight: number;
	/** Determines the starting value of `Humanoid.JumpPower` for `Player.Character`. */
	CharacterJumpPower: number;
	/** Determines the starting value of `Humanoid.MaxSlopeAngle` for `Player.Character`. */
	CharacterMaxSlopeAngle: number;
	/** Determines the starting state of `Humanoid.UseJumpPower` for `Player.Character`. */
	CharacterUseJumpPower: boolean;
	/** Determines the starting value of `Humanoid.WalkSpeed` for `Player.Character`. */
	CharacterWalkSpeed: number;
	/** Controls whether the character uses the classic death behavior when the Humanoid's health reaches zero. */
	ClassicDeath: boolean;
	/** Controls how the default player module and related scripts are handled. */
	CreateDefaultPlayerModule: boolean;
	/** Sets how the default camera handles objects between the camera and the player. */
	DevCameraOcclusionMode: Enum.DevCameraOcclusionMode;
	/** Lets you overwrite the player's camera mode on a computer. */
	DevComputerCameraMovementMode: Enum.DevComputerCameraMovementMode;
	/** Lets you overwrite the player's movement mode on a computer. */
	DevComputerMovementMode: Enum.DevComputerMovementMode;
	/** Lets you overwrite the player's camera mode on a touch-enabled device. */
	DevTouchCameraMovementMode: Enum.DevTouchCameraMovementMode;
	/** Lets you overwrite the player's movement mode on a touch-enabled device. */
	DevTouchMovementMode: Enum.DevTouchMovementMode;
	/** Determines if a player can toggle mouse lock by default. */
	EnableMouseLockOption: boolean;
	/** Sets the distance at which this player will see other `Humanoid` health bars. If set to 0, the health bars will not be displayed. */
	HealthDisplayDistance: number;
	/** Whether or not the appearance of a player's character should be loaded. */
	LoadCharacterAppearance: boolean;
	/** Sets the character controller mode used by the player's character. */
	LuaCharacterController: Enum.CharacterControlMode;
	/** Sets the distance at which this player will see other `Humanoid` names. */
	NameDisplayDistance: number;
	/** Determines if user-owned emotes are loaded when loading avatars. */
	UserEmotesEnabled: boolean;
	/** Returns whether characters that spawn into the experience have layered clothing equipped. */
	GetLoadCharacterLayeredClothing(): Enum.LoadCharacterLayeredClothing;
	/** Sets whether characters that spawn into the experience have layered clothing equipped. */
	SetLoadCharacterLayeredClothing(mode: EnumInput<Enum.LoadCharacterLayeredClothing>): void;
}
/** A container for objects to be copied to a Player's PlayerScripts when they join a game. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StarterPlayerScripts) */
interface StarterPlayerScripts extends Instance {
	readonly _nominal_StarterPlayerScripts: unique symbol;
}
/** Performance metrics for a game. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Stats) */
interface Stats extends Instance {
	readonly _nominal_Stats: unique symbol;
	/** A measurement of how many parts are currently in contact with one another. */
	readonly ContactsCount: number;
	/** In a networked game, this describes roughly how many kilobytes of data are being received by the current instance, per second. */
	readonly DataReceiveKbps: number;
	/** In a networked game, this describes roughly how many kilobytes of data are being sent by the current instance, per second. */
	readonly DataSendKbps: number;
	/** A measurement of how long it takes for the engine to process all tasks required to render a frame. */
	readonly FrameTime: number;
	/** A measurement of the total amount of time it takes for the server to update its task scheduler jobs in seconds. */
	readonly HeartbeatTime: number;
	/** A measurement of the total amount of time it takes long it takes for Roblox to update all of its task scheduler jobs, in milliseconds. @deprecated Use `Stats.HeartbeatTime` instead. */
	readonly HeartbeatTimeMs: number;
	/** A measurement of how many `Instance` are currently in memory. */
	readonly InstanceCount: number;
	/** An indication of whether memory tracking is enabled. This is guaranteed to be unchanged until the next time the Client is started. */
	readonly MemoryTrackingEnabled: boolean;
	/** A measurement of how many physically simulated components are currently moving in the game world. */
	readonly MovingPrimitivesCount: number;
	/** In a networked game, this describes roughly how many kilobytes of physics data are being received by the current instance, per second. */
	readonly PhysicsReceiveKbps: number;
	/** In a networked game, this describes roughly how many kilobytes of physics data are being sent by the current instance, per second. */
	readonly PhysicsSendKbps: number;
	/** A measurement of how long it takes for the physics engine to update its current state, in seconds. */
	readonly PhysicsStepTime: number;
	/** A measurement of how long it takes for the physics engine to update its current state, in milliseconds. If this value is high, then it means the game instance is under stress from the physics simulations taking place. @deprecated Use `Stats.PhysicsStepTime` instead. That property reports the same duration in seconds rather than milliseconds. Multiply by 1000 to convert to milliseconds. */
	readonly PhysicsStepTimeMs: number;
	/** A measurement of how many physically simulated components currently exist in the game world. */
	readonly PrimitivesCount: number;
	/** A measurement of how long it takes for the CPU to process all of its rendering tasks for a frame. */
	readonly RenderCPUFrameTime: number;
	/** A measurement of how long it takes for the GPU to process all of its tasks required to render a frame. */
	readonly RenderGPUFrameTime: number;
	/** A measurement of the number of draw calls made by the game's current scene. */
	readonly SceneDrawcallCount: number;
	/** A measurement of the number of triangles rendered by the game's current scene. */
	readonly SceneTriangleCount: number;
	/** A measurement of the number of draw calls being made for shadows by the game's current scene. */
	readonly ShadowsDrawcallCount: number;
	/** A measurement of the number of triangles rendered as shadows in the game's current scene. */
	readonly ShadowsTriangleCount: number;
	/** A measurement of the number of 2D draw calls made for UI elements in the game's current scene. */
	readonly UI2DDrawcallCount: number;
	/** A measurement of the number of triangles that are being rendered for 2D UI elements in the game's current scene. */
	readonly UI2DTriangleCount: number;
	/** A measurement of the number of 3D draw calls made for UI elements in the game's current scene. */
	readonly UI3DDrawcallCount: number;
	/** A measurement of the number of triangles being rendered for 3D UI elements in the game's current scene. */
	readonly UI3DTriangleCount: number;
	/** Internal-only. Returns the engine's current dynamic-quality level as a score normalized from `0` to `100`. */
	GetHarmonyQualityLevel(): number;
	/** Internal-only. Returns an array of the names of every developer memory category the engine tracks. */
	GetMemoryCategoryNames(): string[];
	/** Returns the number of megabytes that are being consumed by all available categories, or an empty array if `MemoryTrackingEnabled` is `false`. */
	GetMemoryUsageMbAllCategories(): number[];
	/** Returns the number of megabytes that are being consumed in the specified `DeveloperMemoryTag` category, or `0` if `MemoryTrackingEnabled` is `false`. */
	GetMemoryUsageMbForTag(tag: EnumInput<Enum.DeveloperMemoryTag>): number;
	/** Returns the total amount of memory being consumed by the current game session, in megabytes. */
	GetTotalMemoryUsageMb(): number;
	/** Internal-only. Restores the performance-control system's memory budget to the values in effect before `Stats:SetHarmonyMemoryTarget()` was called. */
	ResetHarmonyMemoryTarget(): void;
	/** Internal-only. Overrides the performance-control system's memory budget with a target value, in megabytes, for testing. */
	SetHarmonyMemoryTarget(targetMB: number): void;
}
/** A single performance metric. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StatsItem) */
interface StatsItem extends Instance {
	readonly _nominal_StatsItem: unique symbol;
}
/** An unfinished object which offers no functionality to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Status) @deprecated Status is an unfinished object designed to store custom `Humanoid` statuses. It has been deprecated and should not be used by developers in new work. */
interface Status extends Model {
	readonly _nominal_Status: unique symbol;
}
/** A service that times named tasks and reports their durations, classified by device platform and country code. Not available to creator scripts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StopWatchReporter) */
interface StopWatchReporter extends Instance {
	readonly _nominal_StopWatchReporter: unique symbol;
}
/** A container object for a single string. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StringValue) */
interface StringValue extends ValueBase {
	readonly _nominal_StringValue: unique symbol;
	/** The stored string. */
	Value: string;
	/** Fires whenever `StringValue.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: string) => void>;
	/** @deprecated This deprecated event is a variant of `StringValue.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: string) => void>;
}
/** Represents Roblox Studio's script editor settings. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Studio) */
interface Studio extends Instance {
	readonly _nominal_Studio: unique symbol;
	/** Sets the local folder Studio uses for local asset storage. */
	readonly LocalAssetsFolder: QDir;
}
/** A Studio-only service that lets plugins capture screenshots of the active place's 3D viewport. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StudioCaptureService) */
interface StudioCaptureService extends Instance {
	readonly _nominal_StudioCaptureService: unique symbol;
}
/** Service allowing you to control Studio's Device Simulator. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StudioDeviceSimulatorService) */
interface StudioDeviceSimulatorService extends Instance {
	readonly _nominal_StudioDeviceSimulatorService: unique symbol;
}
/** Represents a single screenshot captured from Studio, exposing the resulting image buffer and the parameters the capture was taken with. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StudioScreenshotCapture) */
interface StudioScreenshotCapture extends Instance {
	readonly _nominal_StudioScreenshotCapture: unique symbol;
}
/** Provides access to configuration of Roblox Studio and allows importing files from the user's file system. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StudioService) */
interface StudioService extends Instance {
	readonly _nominal_StudioService: unique symbol;
	/** Reflects the `LuaSourceContainer` currently being edited (if any). */
	readonly ActiveScript: LuaSourceContainer | undefined;
	/** Reflects whether Studio's draggers solve constraints while moving objects. */
	readonly DraggerSolveConstraints: boolean;
	/** Deprecated property that previously controlled whether constraints were drawn on top of other objects in the viewport. @deprecated This property is deprecated; constraints can no longer be drawn "on top" of other objects. */
	readonly DrawConstraintsOnTop: boolean;
	/** Determines the distance in studs by which Studio's drag and move tools move objects each tick. */
	readonly GridSize: number;
	/** Determines the degrees by which Studio's rotation tool will rotate selected objects each tick. */
	readonly RotateIncrement: number;
	/** Reflects whether constraint details are drawn in the 3D viewport. */
	readonly ShowConstraintDetails: boolean;
	/** The locale currently in-use by Studio, e.g. `en_US`. */
	readonly StudioLocaleId: string;
	/** Determines whether Studio tools will use local space of an object or global space. */
	UseLocalSpace: boolean;
}
/** Service allowing plugins to automate and customize Test and Run mode testing. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StudioTestService) */
interface StudioTestService extends Instance {
	readonly _nominal_StudioTestService: unique symbol;
	/** Adds additional simulated clients to the running multiplayer test session. */
	AddPlayers(numPlayers: number): void;
	/** Returns whether the calling client DataModel can disconnect from the test. */
	CanLeaveTest(): boolean;
	/** Ends the current Studio test session from the server DataModel. */
	EndTest(value: unknown): void;
	/** Returns the argument passed to the method that started the current test session. */
	GetTestArgs(): unknown;
	/** Disconnects the calling client from the active multiplayer test. */
	LeaveTest(): void;
}
/** A collection of colors that make up a Roblox Studio theme, letting a plugin query the color of a Studio UI element for the theme the user currently has active. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StudioTheme) */
interface StudioTheme extends Instance {
	readonly _nominal_StudioTheme: unique symbol;
}
/** The base class for `StyleSheet` and `StyleRule`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StyleBase) */
interface StyleBase extends Instance {
	readonly _nominal_StyleBase: unique symbol;
	/** Returns an array of associated `StyleRules`. */
	GetStyleRules(): StyleRule[];
	/** Inserts a new `StyleRule` into the array of rules. */
	InsertStyleRule(rule: StyleRule, priority?: number): void;
	/** Similar to `InsertStyleRule()` but lets you declare and set multiple `StyleRules` at once. */
	SetStyleRules(rules: readonly Instance[]): void;
	/** Fires when one or more `StyleRules` is explicitly changed on the connected `StyleSheet` or `StyleRule`. */
	readonly StyleRulesChanged: RBXScriptSignal<() => void>;
}
/** When parented to a `StyleSheet`, references another `StyleSheet` from which the parent inherits `StyleRules` and token definitions. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StyleDerive) */
interface StyleDerive extends Instance {
	readonly _nominal_StyleDerive: unique symbol;
	/** A number that determines how style properties inherited through this `StyleDerive` apply relative to the same properties inherited through other `StyleDerives`. */
	Priority: number;
	/** The `StyleSheet` from which the parent `StyleSheet` inherits `StyleRules` and token definitions. */
	StyleSheet: StyleSheet | undefined;
}
/** Links a `StyleSheet` to the instance tree whose root is the parent of the `StyleLink`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StyleLink) */
interface StyleLink extends Instance {
	readonly _nominal_StyleLink: unique symbol;
	/** The `StyleSheet` to link to the parent such that the parent's descendants are styled accordingly. */
	StyleSheet: StyleSheet | undefined;
}
/** Instance used to set conditions such as `"MaxSize"` and `"PreferredInput"` for a `StyleRule`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StyleQuery) */
interface StyleQuery extends Instance {
	readonly _nominal_StyleQuery: unique symbol;
	/** A boolean that determines whether a `StyleRule.Selector` of `@` will match the `StyleQuery` name. */
	readonly IsActive: boolean;
	/** Returns the value of a specific condition in the `StyleQuery`. */
	GetCondition<K extends keyof StyleQueryConditions>(name: K): StyleQueryConditions[K] | undefined;
	/** Returns a dictionary of key-value pairs describing the conditions set on the `StyleQuery`. */
	GetConditions(): Partial<StyleQueryConditions>;
	SetCondition<K extends keyof StyleQueryConditions>(name: K, value: StyleQueryConditions[K]): void;
	/** Lets you declare and set multiple conditions of the `StyleQuery` at once. */
	SetConditions(conditions: Partial<StyleQueryConditions>): void;
}
/** Defines style properties which override properties on the instances affected by the `Selector` property. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StyleRule) */
interface StyleRule extends StyleBase {
	readonly _nominal_StyleRule: unique symbol;
	/** A number that determines how properties of the `StyleRule` apply relative to the same properties in other `StyleRules`. Higher priority values take precedence over lower. */
	Priority: number;
	/** A string specifying which instances the `StyleRule` should affect. */
	Selector: string;
	/** A read-only string that displays errors from the `Selector` property. */
	readonly SelectorError: string;
	/** Returns the default transition applied to all properties of the `StyleRule` that don't have an explicit transition set. */
	GetDefaultPropertyTransition(): TweenInfo | string | undefined;
	/** Returns a dictionary of key-value pairs describing the properties of the `StyleRule`. */
	GetProperties(): Map<string, unknown>;
	/** Returns the value of a specific property in the `StyleRule`. */
	GetProperty(name: string): unknown;
	/** Returns a dictionary of all property transitions set on the `StyleRule`. */
	GetPropertyTransitions(): Map<string, TweenInfo | string>;
	/** Sets or clears a default transition that applies to all properties of the `StyleRule` that don't have an explicit transition set. */
	SetDefaultPropertyTransition(transitionParams: TweenInfo | string | undefined): void;
	/** Lets you declare and set multiple properties of the `StyleRule` at once. */
	SetProperties(styleProperties: ReadonlyMap<string, unknown> | Record<string, unknown>): void;
	/** Sets or updates a single property of the `StyleRule`. */
	SetProperty(name: string, value: unknown): void;
	/** Sets or clears the transition for a single property on the `StyleRule`. */
	SetPropertyTransition(property: string, transitionParams: TweenInfo | string | undefined): void;
	/** Lets you declare and set transitions for multiple properties of the `StyleRule` at once. */
	SetPropertyTransitions(properties: ReadonlyMap<string, TweenInfo | string | undefined> | Record<string, TweenInfo | string | undefined>): void;
}
/** Aggregates `StyleRules` and can be linked to `DataModel` trees to apply style properties to instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/StyleSheet) */
interface StyleSheet extends StyleBase {
	readonly _nominal_StyleSheet: unique symbol;
	/** Returns an array of other `StyleSheets` from which the `StyleSheet` is deriving `StyleRules` and token definitions. */
	GetDerives(): StyleSheet[];
	/** Sets the `StyleSheet` to derive `StyleRules` and token definitions from one or more other `StyleSheets`. */
	SetDerives(derives: readonly Instance[]): void;
}
/** Renders dynamic rays from the sun. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SunRaysEffect) */
interface SunRaysEffect extends PostEffect {
	readonly _nominal_SunRaysEffect: unique symbol;
	/** Determines the opacity of the sun rays. */
	Intensity: number;
	/** Determines how wide the sun rays will spread out. */
	Spread: number;
}
/** An object that allows developers to override the appearance of a MeshPart with advanced graphics options. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SurfaceAppearance) */
interface SurfaceAppearance extends Instance {
	readonly _nominal_SurfaceAppearance: unique symbol;
	/** Determines how the alpha channel of the `SurfaceAppearance.ColorMap` is used. */
	AlphaMode: Enum.AlphaMode;
	/** Applies a tint to your existing colormap. Set directly with color picker or programmatically with `Color3`. */
	Color: Color3;
	/** `Content` object that determines the color and opacity of the surface. */
	readonly ColorMapContent: Content;
	/** Determines the emissivity across the surface. */
	readonly EmissiveMaskContent: Content;
	/** Determines the strength of emissive contribution. */
	EmissiveStrength: number;
	/** Determines the tinting color for emissive contribution. */
	EmissiveTint: Color3;
	/** `Content` object that determines which parts of the surface are metal or non-metal. */
	readonly MetalnessMapContent: Content;
	/** `Content` object that modifies the lighting of the surface by adding bumps, dents, cracks, and curves. */
	readonly NormalMapContent: Content;
	/** Selects the texture resampling mode used for the surface's texture maps. */
	ResampleMode: Enum.ResamplerMode;
	/** `Content` object that determines the apparent roughness across the surface. */
	readonly RoughnessMapContent: Content;
}
/** Container for GuiObjects that are rendered on the surface of a part. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SurfaceGui) */
interface SurfaceGui extends SurfaceGuiBase {
	readonly _nominal_SurfaceGui: unique symbol;
	/** Determines whether the `SurfaceGui` will always be rendered on top of other 3D objects. */
	AlwaysOnTop: boolean;
	/** Determines the factor by which the `SurfaceGui` container's light is scaled when `LightInfluence` is `0`. */
	Brightness: number;
	/** The size of a "virtual screen" in "virtual pixels" which makes `SurfaceGuis` pixel-to-pixel compatible with `ScreenGuis`. */
	CanvasSize: Vector2;
	/** Whether portions of `GuiObjects` that fall outside of the `SurfaceGui` canvas borders will be drawn. */
	ClipsDescendants: boolean;
	/** Controls how much the `SurfaceGui` is influenced by environmental lighting. */
	LightInfluence: number;
	/** Controls how far away the `SurfaceGui` can be displayed before it stops rendering. */
	MaxDistance: number;
	/** Determines the density of pixels used for each world-space stud to render the contents of the `SurfaceGui`. */
	PixelsPerStud: number;
	/** Determines whether the `SurfaceGui` will render at a fixed size or scale with its size in studs. */
	SizingMode: Enum.SurfaceGuiSizingMode;
	/** Sets the distance in which left clicking starts acting on the `SurfaceGui` instead of for the held `Tool`. */
	ToolPunchThroughDistance: number;
	/** Layers this `SurfaceGui` in relation to other `SurfaceGuis` on the same face. */
	ZOffset: number;
}
/** Base class for containers that render `GuiObjects` onto a face of a `BasePart` in the 3D world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SurfaceGuiBase) */
interface SurfaceGuiBase extends LayerCollector {
	readonly _nominal_SurfaceGuiBase: unique symbol;
	/** Determines whether the `SurfaceGui` sinks user input; `true` by default. */
	Active: boolean;
	/** `BasePart` on which to apply the `SurfaceGui`, overriding the default parent association. */
	Adornee: Instance | undefined;
	/** `NormalId` face upon which to apply the `SurfaceGui`. */
	Face: Enum.NormalId;
}
/** A light source that emits illumination of a specified color and brightness from a face for a specified range. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SurfaceLight) */
interface SurfaceLight extends Light {
	readonly _nominal_SurfaceLight: unique symbol;
	/** The angle of which the light is shone from the SurfaceLight. */
	Angle: number;
	/** Sets the side of the parent that the SurfaceLight comes from. */
	Face: Enum.NormalId;
	/** The distance from the SurfaceLight's face that will illuminate. */
	Range: number;
}
/** Highlights a face of a surface in a configurable color. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SurfaceSelection) */
interface SurfaceSelection extends PartAdornment {
	readonly _nominal_SurfaceSelection: unique symbol;
	/** Sets which side the SurfaceSelection will appear on, on the adorned `BasePart`. */
	TargetSurface: Enum.NormalId;
}
/** The `ControllerBase` that moves a `ControllerManager` character while it is swimming. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/SwimController) */
interface SwimController extends ControllerBase {
	readonly _nominal_SwimController: unique symbol;
	/** The maximum torque used to rotate to the desired pitch. */
	PitchMaxTorque: number;
	/** Multiplied by `ControllerManager.BaseTurnSpeed` to determine the maximum angular velocity for pitch. */
	PitchSpeedFactor: number;
	/** The maximum torque applied to rotate to the desired roll. */
	RollMaxTorque: number;
	/** Multiplied by `ControllerManager.BaseTurnSpeed` to determine the maximum angular velocity for roll. */
	RollSpeedFactor: number;
}
/** Collection of settings for the _Task Scheduler_ feature. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TaskScheduler) */
interface TaskScheduler extends Instance {
	readonly _nominal_TaskScheduler: unique symbol;
	/** The average time divided by the average interval of the duty cycle. */
	readonly SchedulerDutyCycle: number;
	/** The current average rate of the task scheduler. */
	readonly SchedulerRate: number;
	/** The specified thread pooling configuration for the task scheduler. */
	ThreadPoolConfig: Enum.ThreadPoolConfig;
	/** The current size of the thread pool. */
	readonly ThreadPoolSize: number;
}
/** The `Team` class represents a faction in a Roblox place. The only valid parent for a Team is in the `Teams` service. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Team) */
interface Team extends Instance {
	readonly _nominal_Team: unique symbol;
	/** This property determines whether `Players` will be automatically placed onto the `Team` when joining. If multiple teams have this property set to true, Roblox will attempt to even the teams out when `Players` are added. */
	AutoAssignable: boolean;
	/** Deprecated and no longer functional. Historically set whether or not `Player` character models on a team would be colored to `Team.TeamColor`. @deprecated This property is deprecated and no longer functions, it should not be used for new work. */
	AutoColorCharacters: boolean;
	/** This property can be used to store an integer value associated with the team. This property offers no additional functionality and is not used by any game services. @deprecated This property is deprecated and should not be used in new work. For more information on how to handle leaderboards and scoring please see this tutorial. */
	Score: number;
	/** This property sets the color of the `Team`. Determines the `Player.TeamColor` property of players who are a member of the team. Also determines the color displayed on the player list and above player's heads. */
	TeamColor: BrickColor;
	/** Returns a list of `Players` who are assigned to the `Team`. A `Player` is considered assigned if their `Player.Team` property is equal to the `Team` and `Player.Neutral` is false. */
	GetPlayers(): Player[];
	/** Fires whenever a `Player` is assigned to the `Team`. A player is considered assigned if their `Player.Team` property is equal to the `Team` and `Player.Neutral` is false. */
	readonly PlayerAdded: RBXScriptSignal<(player: Player) => void>;
	/** Fires whenever a `Player` is removed from a `Team`. This can be due to the `Player` leaving the game, `Player.Neutral` being set to true or the `Player` joining a different team. */
	readonly PlayerRemoved: RBXScriptSignal<(player: Player) => void>;
}
/** The Teams service holds a game's `Team` objects. `Team` objects must be parented to the Teams service. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Teams) */
interface Teams extends Instance {
	readonly _nominal_Teams: unique symbol;
	/** Returns a table containing the game's `Team` objects. Will only return `Team` objects that are parented to the `Teams` service. */
	GetTeams(): Team[];
	/** Evens the number of people on each team. This function does not work correctly and should not be used. @deprecated This function has been deprecated and no longer functions correctly. It should not be used. Developers should instead implement their own team sorting systems. */
	RebalanceTeams(): void;
}
/** The return structure of the `TeleportAsync` function call. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TeleportAsyncResult) */
interface TeleportAsyncResult extends Instance {
	readonly _nominal_TeleportAsyncResult: unique symbol;
	/** The private server ID of the destination server that the players are being teleported to. */
	readonly PrivateServerId: string;
	/** The access code of the reserved server that the players are being teleported to. Populated only for legacy access-code teleports. */
	readonly ReservedServerAccessCode: string;
}
/** Optional input arguments to the `TeleportService:TeleportAsync()` function. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TeleportOptions) */
interface TeleportOptions extends Instance {
	readonly _nominal_TeleportOptions: unique symbol;
	/** Guarantees the teleport destination will be a public server, preventing a player from automatically being placed in their private (VIP) server. */
	ForcePublicServer: boolean;
	/** The reserved server access code that indicates the reserved server that the teleport should be to. @deprecated Use `TeleportOptions.ReservedServerId` with a developer-generated GUID and `TeleportService:TeleportAsync()` instead. For VIP servers, use `TeleportOptions.VipServerId`. */
	ReservedServerAccessCode: string;
	/** The reserved server ID that indicates the reserved server to teleport to. */
	ReservedServerId: string;
	/** The `DataModel.JobId` of the server instance to teleport to. */
	ServerInstanceId: string;
	/** A flag to indicate if a reserved server should be allocated and the players should then be teleported to this allocation. @deprecated Use `TeleportOptions.ReservedServerId` with a developer-generated GUID and `TeleportService:TeleportAsync()` instead. */
	ShouldReserveServer: boolean;
	/** The VIP server ID that indicates the VIP server to teleport to. */
	VipServerId: string;
	/** Returns the teleport data stored in the `TeleportOptions` instance by `TeleportOptions:SetTeleportData()`. */
	GetTeleportData(): unknown;
	/** Setter function for data to be passed to the destination place. */
	SetTeleportData(teleportData: unknown): void;
}
/** Enables transporting `Players` between places and servers. For more information on how to teleport players between servers, see Teleport between places. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TeleportService) */
interface TeleportService extends Instance {
	readonly _nominal_TeleportService: unique symbol;
	/** No longer functional. @deprecated This item is deprecated since the default message it controls has been removed. Do not use it for new work. */
	CustomizedTeleportUI: boolean;
	/** Returns the _customLoadingScreen_ the `LocalPlayer` arrived into the place with. */
	GetArrivingTeleportGui(): ScreenGui | undefined;
	/** Returns the _teleportData_ the `Players.LocalPlayer` arrived into the place with. */
	GetLocalPlayerTeleportData(): unknown;
	/** Returns the `PlaceId` and `JobId` of the server the user with the given `UserId` is in provided it is in the same game as the current place. @yields */
	GetPlayerPlaceInstanceAsync(userId: User | number): LuaTuple<[currentInstance: boolean, error: string | undefined, placeId: number | undefined, instanceId: string | undefined]>;
	/** Retrieves a teleport setting saved using `TeleportService:SetTeleportSetting()` using the given key. */
	GetTeleportSetting(setting: string): unknown;
	/** Prompts a `Player` with information about the specified experience. The player can choose to teleport to the target experience through the prompt. @yields */
	PromptExperienceDetailsAsync(player: Player, universeId: number): Enum.PromptExperienceDetailsResult;
	/** Returns an access code that can be used to teleport players to a reserved server, along with the `DataModel.PrivateServerId` for it. @yields @deprecated Use `TeleportAsync()` with `TeleportOptions.ReservedServerId` instead. Generate a GUID with `HttpService:GenerateGUID()` and pass it as `TeleportOptions.ReservedServerId`. */
	ReserveServer(placeId: number): LuaTuple<[accessCode: string, privateServerId: string]>;
	/** Returns an access code that can be used to teleport players to a reserved server, along with the `DataModel.PrivateServerId` for it. @yields @deprecated Use `TeleportAsync()` with `TeleportOptions.ReservedServerId` instead. Generate a GUID with `HttpService:GenerateGUID()` and pass it as `TeleportOptions.ReservedServerId`. */
	ReserveServerAsync(placeId: number): LuaTuple<[accessCode: string, privateServerId: string]>;
	/** Sets the custom `teleport GUI` that will be shown to the local user during teleportation, prior to the teleport being invoked. */
	SetTeleportGui(gui: Instance): void;
	/** Stores a value under a given key that persists across all teleportations in the same game. */
	SetTeleportSetting(setting: string, value: unknown): void;
	/** Teleports a `Player` to the place associated with the given `placeId`. @deprecated Use `TeleportAsync()` for server-side teleports. For client-side teleports, use a `RemoteEvent` to signal the server to call `TeleportAsync()`. For a migration guide, see Teleport between places. */
	Teleport(placeId: number, player?: Player, teleportData?: unknown, customLoadingScreen?: Instance): void;
	/** The all-encompassing method to teleport a player or group of players from one server to another. @yields */
	TeleportAsync(placeId: number, players: readonly Player[], teleportOptions?: Instance): TeleportAsyncResult;
	/** Teleports a group of `Players` to the same server of the place with the given `PlaceId`, returning the `JobId` of the server instance they were teleported to. @yields @deprecated Use `TeleportAsync()` instead. For a migration guide, see Teleport between places. */
	TeleportPartyAsync(placeId: number, players: readonly Instance[], teleportData?: unknown, customLoadingScreen?: Instance): string;
	/** Teleports a `Player` to the server instance associated with the given _placeId_ and _instanceId_. @deprecated Use `TeleportAsync()` instead. For a migration guide, see Teleport between places. */
	TeleportToPlaceInstance(placeId: number, instanceId: string, player?: Player, spawnName?: string, teleportData?: unknown, customLoadingScreen?: Instance): void;
	/** Teleport a group of `Players` to a reserved server created using `TeleportService:ReserveServerAsync()`. @deprecated Use `TeleportAsync()` with `TeleportOptions.ReservedServerId` instead. Generate a GUID with `HttpService:GenerateGUID()` and pass it as `TeleportOptions.ReservedServerId`. */
	TeleportToPrivateServer(placeId: number, reservedServerAccessCode: string, players: readonly Instance[], spawnName?: string, teleportData?: unknown, customLoadingScreen?: Instance): void;
	/** A variant of `TeleportService:Teleport()` that causes the `Player` to spawn at a `SpawnLocation` of the given name at the destination place. @deprecated Use `TeleportAsync()` instead. For a migration guide, see Teleport between places. */
	TeleportToSpawnByName(placeId: number, spawnName: string, player?: Player, teleportData?: unknown, customLoadingScreen?: Instance): void;
	/** Fires when the `LocalPlayer` enters the place following a teleport. */
	readonly LocalPlayerArrivedFromTeleport: RBXScriptSignal<(loadingGui: Instance | undefined, dataTable: unknown) => void>;
	/** Fires when a teleport fails to start, leaving the player in their current server. */
	readonly TeleportInitFailed: RBXScriptSignal<(player: Player, teleportResult: Enum.TeleportResult, errorMessage: string, placeId: number, teleportOptions: TeleportOptions) => void>;
}
/** `Terrain` lets you to create dynamically morphable environments. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Terrain) */
interface Terrain extends BasePart {
	readonly _nominal_Terrain: unique symbol;
	/** Enables or disables terrain decoration. */
	Decoration: boolean;
	/** Specifies the length of animated grass. */
	GrassLength: number;
	/** Returns `true` if the game is using the smooth terrain system. @deprecated The legacy terrain engine has been removed, so this property will always be `true`. */
	readonly IsSmooth: boolean;
	/** Displays the boundaries of the largest possible editable region. */
	readonly MaxExtents: Region3int16;
	/** The tint of `Terrain` water. */
	WaterColor: Color3;
	/** Controls how opaque `Terrain` water reflections are. */
	WaterReflectance: number;
	/** The transparency of `Terrain` water. */
	WaterTransparency: number;
	/** Sets the maximum height of `Terrain` water waves in studs. */
	WaterWaveSize: number;
	/** Sets how many times `Terrain` water waves will move up and down per minute. */
	WaterWaveSpeed: number;
	/** Obsolete function which no longer does anything. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	AutowedgeCell(x: number, y: number, z: number): boolean;
	/** Obsolete function which no longer does anything. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	AutowedgeCells(region: Region3int16): void;
	/** Returns the world position of the center of the terrain cell. */
	CellCenterToWorld(x: number, y: number, z: number): Vector3;
	/** Returns the position of the lower-left-forward corner of the grid cell. */
	CellCornerToWorld(x: number, y: number, z: number): Vector3;
	/** Clears all terrain. */
	Clear(): void;
	/** Stores a chunk of terrain into a `TerrainRegion` object so it can be loaded back later. */
	CopyRegion(region: Region3int16): TerrainRegion;
	/** Returns the number of non-empty cells in the terrain. */
	CountCells(): number;
	/** Fills a ball of smooth terrain in a given space. */
	FillBall(center: Vector3, radius: number, material: EnumInput<Enum.Material>): void;
	/** Fills a block of smooth terrain with a given location, rotation, size, and material. */
	FillBlock(cframe: CFrame, size: Vector3, material: EnumInput<Enum.Material>): void;
	/** Fills a cylinder of smooth terrain in a given space. */
	FillCylinder(cframe: CFrame, height: number, radius: number, material: EnumInput<Enum.Material>): void;
	/** Fills a `Region3` space with smooth terrain. */
	FillRegion(region: Region3, resolution: number, material: EnumInput<Enum.Material>): void;
	/** Fills a wedge-shaped volume of terrain with the given `Material`. */
	FillWedge(cframe: CFrame, size: Vector3, material: EnumInput<Enum.Material>): void;
	/** Returns the closest cell material from the legacy terrain engine that matches the smooth terrain voxel specified. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	GetCell(x: number, y: number, z: number): LuaTuple<[material: Enum.CellMaterial, block: Enum.CellBlock, orientation: Enum.CellOrientation]>;
	/** Returns current terrain material color for specified terrain material. */
	GetMaterialColor(material: EnumInput<Enum.Material>): Color3;
	/** Returns the base material, `MaterialVariant`, and color configured for a material slot. */
	GetMaterialSlot(slotIndex: number): LuaTuple<[material: Enum.Material | undefined, materialVariant: string | undefined, color: Color3 | undefined]>;
	/** Returns `true` if the cell is a water cell. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	GetWaterCell(x: number, y: number, z: number): LuaTuple<[hasWater: boolean, force: Enum.WaterForce, direction: Enum.WaterDirection]>;
	/** Applies a chunk of terrain to the `Terrain` object. */
	PasteRegion(region: TerrainRegion, corner: Vector3int16, pasteEmptyCells: boolean): void;
	/** Returns a region of terrain voxel data in table format based on the channel names. */
	ReadVoxelChannels(region: Region3, resolution: number, channelIds: readonly VoxelChannelId[]): VoxelChannels;
	/** Returns a certain region of smooth terrain in table format. */
	ReadVoxels(region: Region3, resolution: number): LuaTuple<[materials: VoxelGrid<Enum.Material>, occupancies: VoxelGrid<number>]>;
	/** Replaces the terrain of a material within a region with another material. */
	ReplaceMaterial(region: Region3, resolution: number, sourceMaterial: EnumInput<Enum.Material>, targetMaterial: EnumInput<Enum.Material>): void;
	/** Clears a material slot. */
	ResetMaterialSlot(slotIndex: number): void;
	/** Sets the occupancy and material of a specific terrain voxel. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	SetCell(x: number, y: number, z: number, material: EnumInput<Enum.CellMaterial>, block: EnumInput<Enum.CellBlock>, orientation: EnumInput<Enum.CellOrientation>): void;
	/** Sets the occupancy and material of all terrain voxels in a specific region. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	SetCells(region: Region3int16, material: EnumInput<Enum.CellMaterial>, block: EnumInput<Enum.CellBlock>, orientation: EnumInput<Enum.CellOrientation>): void;
	/** Sets current terrain material color for specified terrain material. */
	SetMaterialColor(material: EnumInput<Enum.Material>, value: Color3): void;
	/** Configures a material slot with a base material, an optional `MaterialVariant`, and a color. */
	SetMaterialSlot(slotIndex: number, baseMaterial: EnumInput<Enum.Material>, materialVariant: string, color: Color3): void;
	/** Sets the specified terrain voxel's material to water and sets its occupancy to `1`. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	SetWaterCell(x: number, y: number, z: number, force: EnumInput<Enum.WaterForce>, direction: EnumInput<Enum.WaterDirection>): void;
	/** Returns the grid cell location that contains the position point. */
	WorldToCell(position: Vector3): Vector3;
	/** Returns the grid cell location that contains the position point, preferring empty grid cells when position is on a grid edge. */
	WorldToCellPreferEmpty(position: Vector3): Vector3;
	/** Returns the grid cell location that contains the point position, preferring non-empty grid cells when position is on a grid edge. */
	WorldToCellPreferSolid(position: Vector3): Vector3;
	/** Sets a region of terrain using a dictionary of voxel channel data. */
	WriteVoxelChannels(region: Region3, resolution: number, channels: VoxelChannelsToWrite): void;
	/** Sets a certain region of smooth terrain using table format. */
	WriteVoxels(region: Region3, resolution: number, materials: VoxelArray<Enum.Material>, occupancy: VoxelArray<number>): void;
}
/** Determines appearance of a certain terrain face direction. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TerrainDetail) */
interface TerrainDetail extends Instance {
	readonly _nominal_TerrainDetail: unique symbol;
	/** Determines the strength of emissive contribution. */
	EmissiveStrength: number;
	/** Determines the tinting color for emissive contribution. */
	EmissiveTint: Color3;
	/** The face this TerrainDetail overrides. */
	Face: Enum.TerrainFace;
	/** Determines texture tiling method. */
	MaterialPattern: Enum.MaterialPattern;
	/** Determines the scale of textures. */
	StudsPerTile: number;
}
/** An object that stores a chunk of terrain voxel data, produced by `Terrain:CopyRegion()` and consumed by `Terrain:PasteRegion()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TerrainRegion) */
interface TerrainRegion extends Instance {
	readonly _nominal_TerrainRegion: unique symbol;
	/** The state of this property shows whether or not this `TerrainRegion` contains _smooth terrain_. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	readonly IsSmooth: boolean;
	/** The size of this TerrainRegion in cells. */
	readonly SizeInCells: Vector3;
}
/** A registered test, used inside its callback to check values. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TestCase) */
interface TestCase extends RBXObject {
	readonly _nominal_TestCase: unique symbol;
	/** The name of the suite the test belongs to. */
	readonly SuiteName: string;
	/** A string that uniquely identifies the test. */
	readonly TestId: string;
	/** The name the test was registered with. */
	readonly TestName: string;
	/** How many seconds the test can run before it times out. */
	readonly TimeoutSec: number;
	/** Records a failure if a value isn't equal to the expected value, and lets the test continue. */
	Check(actualValue: unknown, expectedValue: unknown, message?: string): void;
	/** Returns the test's tags. */
	GetTestTags(): string[];
	/** Records a failure and stops the test if a value isn't equal to the expected value. */
	Require(actualValue: unknown, expectedValue: unknown, message?: string): void;
}
/** Passed to a running test's callback to control how the test runs. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TestExecutionContext) */
interface TestExecutionContext extends RBXObject {
	readonly _nominal_TestExecutionContext: unique symbol;
	/** Stops the running test and records it as skipped. */
	Skip(reason?: string): void;
}
/** Details of one failed check in a test. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TestFailure) */
interface TestFailure extends RBXObject {
	readonly _nominal_TestFailure: unique symbol;
	/** The line the failed check was called on. */
	readonly Line: number;
	/** The kind of comparison that failed. */
	readonly Matcher: string;
	/** The message describing the failed check. */
	readonly Message: string;
	/** Reserved for future use; currently always empty. */
	readonly StackTrace: string;
	/** Returns the value the check received. */
	GetActual(): unknown;
	/** Returns the value the check expected. */
	GetExpected(): unknown;
	/** Returns the script the failed check was called from. */
	GetSource(): LuaSourceContainer | undefined;
}
/** The outcome of one test in a test run. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TestResult) */
interface TestResult extends RBXObject {
	readonly _nominal_TestResult: unique symbol;
	/** How long the test ran, in seconds. */
	readonly Duration: number;
	/** The number of `TestCase:Check()` and `TestCase:Require()` calls that failed. */
	readonly FailedChecks: number;
	/** The number of `TestCase:Check()` and `TestCase:Require()` calls that passed. */
	readonly PassedChecks: number;
	/** Why the test was skipped. */
	readonly SkipReason: string;
	/** How the test ended. */
	readonly Status: Enum.TestCaseStatus;
	/** The name of the suite the test belongs to. */
	readonly SuiteName: string;
	/** The ID of the test this result is for. */
	readonly TestId: string;
	/** The name of the test this result is for. */
	readonly TestName: string;
	/** The error the test threw, if any. */
	readonly UncaughtError: string;
	/** Returns the checks that failed in the test. */
	GetFailures(): TestFailure[];
	/** Returns the tags of the test this result is for. */
	GetTestTags(): string[];
}
/** The outcome of a test run started by `TestService:RunTestsAsync()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TestRunResult) */
interface TestRunResult extends RBXObject {
	readonly _nominal_TestRunResult: unique symbol;
	/** How long the run took, in seconds. */
	readonly Duration: number;
	/** The number of tests that failed or timed out. */
	readonly Failed: number;
	/** The number of tests that passed. */
	readonly Passed: number;
	/** The number of tests that were skipped. */
	readonly Skipped: number;
	/** The outcome of the whole run. */
	readonly Status: Enum.TestRunStatus;
	/** A one-line description of the run's results. */
	readonly Summary: string;
	/** The number of tests the run included. */
	readonly Total: number;
	/** Returns the result of each test in the run. */
	GetTests(): TestResult[];
}
/** Registers and runs automated tests written in Luau while playtesting your experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TestService) */
interface TestService extends Instance {
	readonly _nominal_TestService: unique symbol;
	/** Whether tests can be registered and run in the current session. */
	readonly Enabled: boolean;
	/** Returns every registered test. */
	ListTests(): TestCase[];
	/** Creates a named group of tests that share tags and a timeout. */
	RegisterSuite(suiteName: string, options?: TestRegistrationOptions): TestSuite;
	/** Registers a test so `RunTestsAsync()` can run it. */
	RegisterTest(testName: string, callback: (test: TestCase, context: TestExecutionContext) => void, options?: TestRegistrationOptions): TestCase;
	/** Removes every registered test and suite. */
	ResetTestRegistry(): void;
	/** Runs the registered tests one at a time and yields until they finish. @yields */
	RunTestsAsync(filter?: TestRunFilter): TestRunResult;
	/** Fires after tests or suites are registered or the registry is reset. */
	readonly TestRegistryChanged: RBXScriptSignal<() => void>;
}
/** A named group of tests that share tags and a timeout. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TestSuite) */
interface TestSuite extends RBXObject {
	readonly _nominal_TestSuite: unique symbol;
	/** The name the suite was registered with. */
	readonly SuiteName: string;
	/** The default timeout, in seconds, of tests in the suite. */
	readonly TimeoutSec: number;
	/** Returns the suite's tags. */
	GetTestTags(): string[];
	/** Registers a test in this suite. */
	RegisterTest(testName: string, callback: (test: TestCase, context: TestExecutionContext) => void, options?: TestRegistrationOptions): TestCase;
}
/** A 2D user interface element that displays player-editable text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextBox) */
interface TextBox extends GuiObject {
	readonly _nominal_TextBox: unique symbol;
	/** Determines whether clicking on the `TextBox` will clear its `TextBox.Text` property. */
	ClearTextOnFocus: boolean;
	/** A copy of `TextBox.Text` that contains exactly what is being rendered by the `TextBox`. */
	readonly ContentText: string;
	/** Determines the offset of the text cursor in bytes, or `-1` if there is no cursor. */
	CursorPosition: number;
	/** Determines the font used to render text. */
	Font: Enum.Font;
	/** Determines the font face used to render text. */
	FontFace: Font;
	/** Determines the font size of a `TextBox` object. @deprecated This item has been superseded by `TextBox.TextSize` which should be used in all new work. */
	FontSize: Enum.FontSize;
	/** Scales the spacing between lines of text in the `TextBox`. */
	LineHeight: number;
	/** The maximum number of graphemes the `TextBox` can show. */
	MaxVisibleGraphemes: number;
	/** When set to `true`, text inside a `TextBox` is able to move onto multiple lines. */
	MultiLine: boolean;
	/** Applies OpenType typographic features to the text rendered by the `TextBox`. */
	OpenTypeFeatures: string;
	/** Read-only property that describes why the `TextBox.OpenTypeFeatures` string could not be applied. */
	readonly OpenTypeFeaturesError: string;
	/** Sets the text color that gets used when no text has been entered into the `TextBox`. */
	PlaceholderColor3: Color3;
	/** Sets the text that gets displayed when no text has been entered into the `TextBox`. */
	PlaceholderText: string;
	/** Determines whether the `TextBox` renders the `Text` string using rich text formatting. */
	RichText: boolean;
	/** Determines the starting position of a text selection. */
	SelectionStart: number;
	/** If set to `true`, input native to the platform is used instead of Roblox's built-in keyboard. */
	ShowNativeInput: boolean;
	/** Determines the string rendered by the `TextBox` element. */
	Text: string;
	/** The size of a `TextBox` element's text in offsets. */
	readonly TextBounds: Vector2;
	/** @deprecated This item has been superseded by `TextBox.TextColor3` which should be used in all new work. */
	TextColor: BrickColor;
	/** Determines the color of non-placeholder rendered text. */
	TextColor3: Color3;
	/** Direction in which the text is rendered. */
	TextDirection: Enum.TextDirection;
	/** Determines whether the player can change the `Text`. */
	TextEditable: boolean;
	/** Whether the text fits within the constraints of the `TextBox`. */
	readonly TextFits: boolean;
	/** Changes whether text is resized to fit within the `TextBox`. */
	TextScaled: boolean;
	/** Determine the line height of text in offsets. */
	TextSize: number;
	/** Determines the color of the text stroke (outline). */
	TextStrokeColor3: Color3;
	/** Determines the transparency of the text stroke (outline). */
	TextStrokeTransparency: number;
	/** Determines the transparency of the rendered text. */
	TextTransparency: number;
	/** Controls the truncation of the text displayed in the `TextBox`. */
	TextTruncate: Enum.TextTruncate;
	/** @deprecated This item has been superseded by `TextBox.TextWrapped` which should be used in all new work. */
	TextWrap: boolean;
	/** Determines if text wraps to multiple lines within the `TextBox` element space, truncating excess text. */
	TextWrapped: boolean;
	/** Determines the horizontal alignment of the rendered text. */
	TextXAlignment: Enum.TextXAlignment;
	/** Determines the vertical alignment of the rendered text. */
	TextYAlignment: Enum.TextYAlignment;
	/** Forces the client to focus on the `TextBox`. */
	CaptureFocus(): void;
	/** Whether the TextBox currently has focus. */
	IsFocused(): boolean;
	/** Forces the client to unfocus the TextBox. */
	ReleaseFocus(submitted?: boolean): void;
	/** Fires when the `TextBox` loses its focus. */
	readonly FocusLost: RBXScriptSignal<(enterPressed: boolean, inputThatCausedFocusLoss: InputObject | undefined) => void>;
	/** Fires when the `TextBox` gains focus. */
	readonly Focused: RBXScriptSignal<() => void>;
	/** Fires when the `TextBox` is focused and the player presses the on-screen keyboard's return/enter button. */
	readonly ReturnPressedFromOnScreenKeyboard: RBXScriptSignal<() => void>;
}
/** A service that manages a user's `TextBox` state during gameplay. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextBoxService) */
interface TextBoxService extends Instance {
	readonly _nominal_TextBoxService: unique symbol;
}
/** A 2D user interface element that displays interactive text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextButton) */
interface TextButton extends GuiButton {
	readonly _nominal_TextButton: unique symbol;
	/** A copy of `TextButton.Text` that contains exactly what is being rendered by the `TextButton`. */
	readonly ContentText: string;
	/** Determines the font used to render text. */
	Font: Enum.Font;
	/** Determines the font used to render text. */
	FontFace: Font;
	/** Determines the font size to be used. @deprecated This property is deprecated in favor of `TextSize` which is an integer and not an enum and thus offers far more options for sizes. */
	FontSize: Enum.FontSize;
	/** Scales the spacing between lines of text in the `TextButton`. */
	LineHeight: number;
	/** Sets whether a `TextButton` should be `GuiBase2d.Localize` or not. */
	readonly LocalizedText: string;
	/** The maximum number of graphemes the `TextButton` can show. */
	MaxVisibleGraphemes: number;
	/** Applies OpenType font features, such as stylistic sets, to the text rendered by the `TextButton`. */
	OpenTypeFeatures: string;
	/** Read-only property that contains the error message, if any, produced while applying `OpenTypeFeatures`. */
	readonly OpenTypeFeaturesError: string;
	/** Determines whether the `TextButton` renders its text using rich text formatting. */
	RichText: boolean;
	/** Determines the string rendered by the `TextButton`. */
	Text: string;
	/** Read-only property which reflects the absolute size of rendered text in offsets. */
	readonly TextBounds: Vector2;
	/** Determines the color of text. @deprecated This item has been superseded by `TextButton.TextColor3` which should be used in all new work. */
	TextColor: BrickColor;
	/** Determines the color of rendered text. */
	TextColor3: Color3;
	/** Direction in which the text is rendered. */
	TextDirection: Enum.TextDirection;
	/** A boolean representation of whether the button's text fits within the size of it. */
	readonly TextFits: boolean;
	/** Changes whether text is resized to fit within the `TextButton`. */
	TextScaled: boolean;
	/** Determines the line height of text in offsets. */
	TextSize: number;
	/** Determines the color of the text stroke (outline). */
	TextStrokeColor3: Color3;
	/** Determines the transparency of the text stroke (outline). */
	TextStrokeTransparency: number;
	/** Determines the transparency of rendered text. */
	TextTransparency: number;
	/** Controls the truncation of the text displayed in the `TextButton`. */
	TextTruncate: Enum.TextTruncate;
	/** Determines whether or not text should wrap at the edges of the `TextButton` element's space. @deprecated This item has been superseded by `TextButton.TextWrapped` which should be used in all new work. */
	TextWrap: boolean;
	/** Determines if text wraps to multiple lines within the `TextButton` element's space, truncating excess text. */
	TextWrapped: boolean;
	/** Determines the horizontal alignment of rendered text. */
	TextXAlignment: Enum.TextXAlignment;
	/** Determines the vertical alignment of rendered text. */
	TextYAlignment: Enum.TextYAlignment;
}
/** Represents a text chat channel. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextChannel) */
interface TextChannel extends Instance {
	readonly _nominal_TextChannel: unique symbol;
	/** The `TextChannel` will only deliver messages to users that can send direct messages to the `DirectChatRequester`. */
	readonly DirectChatRequester: Player | undefined;
	/** Adds a `TextSource` to the `TextChannel` given userId of a `Player`. @yields */
	AddUserAsync(userId: User | number): LuaTuple<[source: TextSource | undefined, created: boolean]>;
	/** Displays a system message to the user. */
	DisplaySystemMessage(systemMessage: string, metadata?: string): TextChatMessage;
	/** Sends a `TextChatMessage` to the server. @yields */
	SendAsync(message: string, metadata?: string): TextChatMessage;
	/** Sets the `DirectChatRequester` for the `TextChannel`. The `TextChannel` will only deliver messages to users that can send direct messages to the `DirectChatRequester`. */
	SetDirectChatRequester(requester: Player): void;
	/** Fires when `TextChannel:DisplaySystemMessage()` is invoked on the client, or when the client receives a valid `TextChannel:SendAsync()` response from the server. */
	readonly MessageReceived: RBXScriptSignal<(incomingMessage: TextChatMessage) => void>;
	/** Called when `TextChannel` is receiving an incoming message. */
	OnIncomingMessage: ((message: TextChatMessage) => TextChatMessageProperties | undefined) | undefined;
	/** Called for each client when `TextChannel` is receiving an incoming message to determine whether or not it should be delivered to that client. */
	ShouldDeliverCallback: ((message: TextChatMessage, textSource: TextSource) => unknown) | undefined;
}
/** A GuiObject that displays chat messages from an associated TextChannel. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextChannelWindow) */
interface TextChannelWindow extends GuiObject {
	readonly _nominal_TextChannelWindow: unique symbol;
	/** Font used to render text in this window. */
	FontFace: Font;
	/** The TextChannel whose messages this window displays. */
	Target: TextChannel | undefined;
	/** Whether this window uses the live platform default font. */
	UseDefaultFont: boolean;
}
/** Represents a text chat command. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextChatCommand) */
interface TextChatCommand extends Instance {
	readonly _nominal_TextChatCommand: unique symbol;
	/** Determines whether the `TextChatCommand` is shown as a suggestion in the chat autocomplete menu. */
	AutocompleteVisible: boolean;
	/** Whether a match is also sent as a chat message. */
	DeliverMessage: boolean;
	/** Determines whether the `TextChatCommand` is enabled. */
	Enabled: boolean;
	/** How a message is compared to this command's aliases. */
	MatchMode: Enum.TextChatCommandMatchMode;
	/** A primary alias used to trigger the `TextChatCommand`. */
	PrimaryAlias: string;
	/** A secondary alias used to trigger the `TextChatCommand`. */
	SecondaryAlias: string;
	/** An event that developers can bind to execute commands. */
	readonly Triggered: RBXScriptSignal<(originTextSource: TextSource, unfilteredText: string) => void>;
}
/** The parental class of all text chat configurations. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextChatConfigurations) */
interface TextChatConfigurations extends Instance {
	readonly _nominal_TextChatConfigurations: unique symbol;
}
/** A data object representing a text chat message. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextChatMessage) */
interface TextChatMessage extends Instance {
	readonly _nominal_TextChatMessage: unique symbol;
	/** A reference to the `BubbleChatMessageProperties` that overrides the appearance of this message's chat bubble. */
	BubbleChatMessageProperties: BubbleChatMessageProperties | undefined;
	/** A reference to the `ChatWindowMessageProperties` that overrides the appearance of this message in the chat window. */
	ChatWindowMessageProperties: ChatWindowMessageProperties | undefined;
	/** A unique identifier for the `TextChatMessage`. */
	MessageId: string;
	/** A general purpose field for storing miscellaneous data about the `TextChatMessage`. */
	Metadata: string;
	/** A prefix to add to a user's message. */
	PrefixText: string;
	/** Indicates the status of the `TextChatMessage`. */
	Status: Enum.TextChatMessageStatus;
	/** The filtered text message for the user. */
	Text: string;
	/** A reference to the origin `TextChannel`. */
	TextChannel: TextChannel | undefined;
	/** A reference to the origin `TextSource`. */
	TextSource: TextSource | undefined;
	/** A timestamp of when the message was originally sent. */
	Timestamp: DateTime;
	/** Translated and filtered text message. */
	Translation: string;
}
/** Overrides `TextChatMessage` properties when returned by callbacks defined in `TextChatService.OnIncomingMessage` or `TextChannel.OnIncomingMessage`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextChatMessageProperties) */
interface TextChatMessageProperties extends Instance {
	readonly _nominal_TextChatMessageProperties: unique symbol;
	/** The `TextChatMessage.PrefixText` to override. */
	PrefixText: string;
	/** The `TextChatMessage.Text` to override. */
	Text: string;
	/** The `TextChatMessage.Translation` to override. */
	Translation: string;
}
/** A service handling in-experience text chat. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextChatService) */
interface TextChatService extends Instance {
	readonly _nominal_TextChatService: unique symbol;
	/** Determines whether a user has chat translation enabled. */
	ChatTranslationEnabled: boolean;
	/** Determines whether to fully enable `TextChatService` or revert to the legacy chat system. @deprecated This property has been deprecated in newly created Studio experiences. `TextChatService` is the only allowed chat system and is automatically enabled. */
	readonly ChatVersion: Enum.ChatVersion;
	/** Determines whether `TextChatService` should create default `TextChatCommands`. */
	CreateDefaultCommands: boolean;
	/** Determines whether `TextChatService` should create default `TextChannels`. */
	CreateDefaultTextChannels: boolean;
	/** Determines whether a user has permission to chat in experiences. @yields */
	CanUserChatAsync(userId: User | number): boolean;
	/** Determines whether or not two users can receive messages from each other. @yields */
	CanUsersChatAsync(userIdFrom: User | number, userIdTo: User | number): boolean;
	/** Determines whether a user has permission to chat directly with other users in experiences based on factors such as their parental control settings. @yields */
	CanUsersDirectChatAsync(requesterUserId: User | number, userIds: readonly number[]): number[];
	/** Displays a chat bubble above the provided part or player character. */
	DisplayBubble(partOrCharacter: Instance, message: string): void;
	/** Returns chat group IDs that indicate which players can synchronously text chat together. @yields */
	GetChatGroupsAsync(players: readonly Instance[]): string[][];
	/** Fires when `TextChatService:DisplayBubble()` is called. */
	readonly BubbleDisplayed: RBXScriptSignal<(partOrCharacter: Instance, textChatMessage: TextChatMessage) => void>;
	/** Fires when `TextChannel:DisplaySystemMessage()` is invoked on the client, or when the client receives a valid `TextChannel:SendAsync()` response from the server. */
	readonly MessageReceived: RBXScriptSignal<(textChatMessage: TextChatMessage) => void>;
	/** Fires when `TextChannel:SendAsync()` is called by the sending client. */
	readonly SendingMessage: RBXScriptSignal<(textChatMessage: TextChatMessage) => void>;
	/** Called when a bubble chat is about to be displayed. */
	OnBubbleAdded: ((message: TextChatMessage, adornee: Instance | undefined) => BubbleChatMessageProperties | undefined) | undefined;
	/** Called when a new message is about to be displayed in the chat window. This can only be implemented on the client. */
	OnChatWindowAdded: ((message: TextChatMessage) => ChatWindowMessageProperties | undefined) | undefined;
	/** Called when `TextChatService` is receiving an incoming message. */
	OnIncomingMessage: ((message: TextChatMessage) => TextChatMessageProperties | undefined) | undefined;
}
/** Represents the result of a call to `TextService:FilterStringAsync()`, used to distribute a filtered string accordingly. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextFilterResult) */
interface TextFilterResult extends Instance {
	readonly _nominal_TextFilterResult: unique symbol;
	/** Returns the text in a properly filtered manner for the specified `Player.UserId`. @yields @deprecated This method is deprecated and returns an empty string. Text filtering pertaining to chat should be done through `TextChatService`, and experiences that do not properly filter player-generated chat text may be subject to moderation. */
	GetChatForUserAsync(toUserId: number): string;
	/** Returns the text in a properly filtered manner for all users. @yields */
	GetNonChatStringForBroadcastAsync(): string;
	/** Returns the text in a properly filtered manner for the specified `Player.UserId` based on age and other details. @yields */
	GetNonChatStringForUserAsync(toUserId: number): string;
}
/** Holds the filtered source text and its filtered translations produced by `TextService:FilterAndTranslateStringAsync()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextFilterTranslatedResult) */
interface TextFilterTranslatedResult extends Instance {
	readonly _nominal_TextFilterTranslatedResult: unique symbol;
	/** The language of the original text that was filtered. */
	readonly SourceLanguage: string;
	/** The filtered form of the original, untranslated text. */
	readonly SourceText: TextFilterResult;
	/** Returns the filtered translation of the source text for the given locale. */
	GetTranslationForLocale(locale: string): TextFilterResult | undefined;
	/** Returns all filtered translations of the source text, keyed by language. */
	GetTranslations(): Map<string, TextFilterResult>;
}
/** Gives access to a large language model for text generation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextGenerator) */
interface TextGenerator extends Instance {
	readonly _nominal_TextGenerator: unique symbol;
	/** Sets a fixed seed for the random number generator, allowing reproducible responses in cases where the same input parameters are used across multiple requests. */
	Seed: number;
	/** Provides context to the model about its role, tone, or behavior during conversation. */
	SystemPrompt: string;
	/** Controls the "creativity" or randomness of the model's responses. */
	Temperature: number;
	/** Helps the AI model narrow or expand the range of possible words to sample from while generating the next token. */
	TopP: number;
	/** Returns text generated by an LLM based on the provided system and user prompts. @yields */
	GenerateTextAsync(request: TextGenerationRequest): TextGenerationResponse;
}
/** A 2D user interface element that displays non-interactive text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextLabel) */
interface TextLabel extends GuiLabel {
	readonly _nominal_TextLabel: unique symbol;
	/** A copy of `TextLabel.Text` that contains exactly what is being rendered by the `TextLabel`. */
	readonly ContentText: string;
	/** Determines the font used to render text. */
	Font: Enum.Font;
	/** Determines the font used to render text. */
	FontFace: Font;
	/** Determines the font size to be used. @deprecated This property is deprecated in favor of `TextSize` which is an integer and not an enum and thus offers far more options for sizes. */
	FontSize: Enum.FontSize;
	/** Scales the spacing between lines of text in the `TextLabel`. */
	LineHeight: number;
	/** Read-only string containing the automatically-localized text that the `TextLabel` renders. */
	readonly LocalizedText: string;
	/** The maximum number of graphemes the `TextLabel` can show. */
	MaxVisibleGraphemes: number;
	/** Applies OpenType typographic features to the text rendered by the `TextLabel`. */
	OpenTypeFeatures: string;
	/** Read-only property that describes why the `TextLabel.OpenTypeFeatures` string could not be applied. */
	readonly OpenTypeFeaturesError: string;
	/** Determines whether the `TextLabel` renders its text using rich text formatting. */
	RichText: boolean;
	/** Determines the string rendered by the `TextLabel`. */
	Text: string;
	/** Read-only property which reflects the absolute size of rendered text in */
	readonly TextBounds: Vector2;
	/** Determines the color of text. @deprecated This item has been superseded by `TextLabel.TextColor3` which should be used in all new work. */
	TextColor: BrickColor;
	/** Determines the color of rendered text. */
	TextColor3: Color3;
	/** Direction in which the text is rendered. */
	TextDirection: Enum.TextDirection;
	/** A boolean representation of whether the label's text fits within the size of it. */
	readonly TextFits: boolean;
	/** Changes whether text is resized to fit within the `TextLabel`. */
	TextScaled: boolean;
	/** Determines the line height of text in offsets. */
	TextSize: number;
	/** Determines the color of the text stroke (outline). */
	TextStrokeColor3: Color3;
	/** Determines the transparency of the text stroke (outline). */
	TextStrokeTransparency: number;
	/** Determines the transparency of rendered text. */
	TextTransparency: number;
	/** Controls the truncation of the text displayed in the `TextLabel`. */
	TextTruncate: Enum.TextTruncate;
	/** Determines whether or not text should wrap at the edges of the `TextLabel` element's space. @deprecated This property is simply an alias for `TextWrapped`. Use the past-tense version instead. */
	TextWrap: boolean;
	/** Determines if text wraps to multiple lines within the `TextLabel` */
	TextWrapped: boolean;
	/** Determines the horizontal alignment of rendered text. */
	TextXAlignment: Enum.TextXAlignment;
	/** Determines the vertical alignment of rendered text. */
	TextYAlignment: Enum.TextYAlignment;
}
/** Service internally responsible for handling the display of text. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextService) */
interface TextService extends Instance {
	readonly _nominal_TextService: unique symbol;
	/** Filters and translates a string. @yields @deprecated This method is no longer supported and should not be used. All calls return an empty object. */
	FilterAndTranslateStringAsync(stringToFilter: string, fromUserId: number, targetLocales: readonly string[], textContext?: EnumInput<Enum.TextFilterContext>): TextFilterTranslatedResult;
	/** Filters a string being received from a user and returns a @yields */
	FilterStringAsync(stringToFilter: string, fromUserId: number, textContext?: EnumInput<Enum.TextFilterContext>): TextFilterResult;
	/** Returns a table containing the name and faces of a font family. @yields */
	GetFamilyInfoAsync(assetId: string): FontFamilyInfo;
	/** Computes the `Vector2` dimensions (in pixels) that will be taken up with text when using a `GetTextBoundsParams` object. @yields */
	GetTextBoundsAsync(params: GetTextBoundsParams): Vector2;
	/** Computes the `Vector2` dimensions (in pixels) that will be taken up with text when using the specified formatting parameters and size constraints. */
	GetTextSize(string: string, fontSize: number, font: EnumInput<Enum.Font>, frameSize: Vector2): Vector2;
	/** Returns the offset used to up-scale text based on the current `GuiService.PreferredTextSize` setting. @yields */
	GetTextSizeOffsetAsync(fontSize: number, font: Font): number;
}
/** Represents a speaker in a `TextChannel`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TextSource) */
interface TextSource extends Instance {
	readonly _nominal_TextSource: unique symbol;
	/** Determines whether the user can send messages to the `TextChannel`. */
	CanSend: boolean;
	/** UserId of the user represented by the `TextSource`. */
	readonly UserId: number;
}
/** Applies a repeating image texture to the face of a parent `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Texture) */
interface Texture extends Decal {
	readonly _nominal_Texture: unique symbol;
	/** Determines the offset in studs of the rendered texture's horizontal coordinate. */
	OffsetStudsU: number;
	/** Determines the offset in studs of the rendered texture's vertical coordinate. */
	OffsetStudsV: number;
	/** Sets the horizontal size, in studs, of the tiled image applied by the `Texture`. */
	StudsPerTileU: number;
	/** Sets the vertical size, in studs, of the tiled image applied by the `Texture`. */
	StudsPerTileV: number;
}
/** An internal service responsible for scheduling timed events. It is used by the `Debris` class. Its functionality can not be accessed by developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TimerService) */
interface TimerService extends Instance {
	readonly _nominal_TimerService: unique symbol;
}
/** An object, such as a weapon, that can be equipped by a `Humanoid`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Tool) */
interface Tool extends BackpackItem {
	readonly _nominal_Tool: unique symbol;
	/** Controls whether the player can drop the tool. */
	CanBeDropped: boolean;
	/** Relates to whether or not the tool can be used. */
	Enabled: boolean;
	/** Stores the tool's "grip" properties as one `CFrame`. */
	Grip: CFrame;
	/** Represents the `R02`, `R12`, and `R22` values of the grip `CFrame` rotation matrix. */
	GripForward: Vector3;
	/** The positional offset of the tool's weld matrix. */
	GripPos: Vector3;
	/** Represents the `R00`, `R10`, and `R20` values of the grip `CFrame` rotation matrix. */
	GripRight: Vector3;
	/** Represents the `R01`, `R11`, and `R21` values of the grip `CFrame` rotation matrix. */
	GripUp: Vector3;
	/** Controls whether the `Tool` can be activated without executing `Tool:Activate()`. */
	ManualActivationOnly: boolean;
	/** Determines whether a `Tool` functions without a handle. */
	RequiresHandle: boolean;
	/** Controls the message displayed when the player's mouse hovers over the tool in their backpack. */
	ToolTip: string;
	/** Simulates activation of the `Tool`. */
	Activate(): void;
	/** Simulates deactivation of the `Tool`. */
	Deactivate(): void;
	/** Fires when the player clicks while the tool is equipped. */
	readonly Activated: RBXScriptSignal<() => void>;
	/** Fires when the player releases their click while the tool is equipped and activated. */
	readonly Deactivated: RBXScriptSignal<() => void>;
	/** Fires when the tool is equipped. */
	readonly Equipped: RBXScriptSignal<(mouse: Mouse) => void>;
	/** Fires when the tool is unequipped. */
	readonly Unequipped: RBXScriptSignal<() => void>;
}
/** Applies constant torque to an assembly from its center of mass. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Torque) */
interface Torque extends Constraint {
	readonly _nominal_Torque: unique symbol;
	/** The `CFrame` in which the torque is expressed. */
	RelativeTo: Enum.ActuatorRelativeTo;
	/** The strength and direction of the torque. */
	Torque: Vector3;
}
/** A rotational spring that opposes the angular motion between two axes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TorsionSpringConstraint) */
interface TorsionSpringConstraint extends Constraint {
	readonly _nominal_TorsionSpringConstraint: unique symbol;
	/** The number of coils visualized for the constraint. */
	Coils: number;
	/** The current angle, in degrees, of the limiting cone. */
	readonly CurrentAngle: number;
	/** Damping constant for the `TorsionSpringConstraint`. Multiplied to the velocity of the constraint's `Attachments` to reduce the spring force applied. */
	Damping: number;
	/** @deprecated This property is deprecated. Use `LimitsEnabled` instead. */
	LimitEnabled: boolean;
	/** Limits the relative angular motion of the secondary axes of attachments through a cone constraint. */
	LimitsEnabled: boolean;
	/** The maximum angle of the constraint's limiting cone. */
	MaxAngle: number;
	/** The maximum allowable torque provided by the torsion spring. */
	MaxTorque: number;
	/** The visualization radius of the spring. */
	Radius: number;
	/** The restitution coefficient of the cone constraint. */
	Restitution: number;
	/** The torsional stiffness of the spring. */
	Stiffness: number;
}
/** Measures a total-count-over-time interval. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TotalCountTimeIntervalItem) */
interface TotalCountTimeIntervalItem extends StatsItem {
	readonly _nominal_TotalCountTimeIntervalItem: unique symbol;
}
/** An internal service responsible for touch inputs on mobile devices. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TouchInputService) */
interface TouchInputService extends Instance {
	readonly _nominal_TouchInputService: unique symbol;
}
/** An internal object used by networking and replication code to transmit `BasePart.Touched` and `BasePart.TouchEnded` events. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TouchTransmitter) */
interface TouchTransmitter extends Instance {
	readonly _nominal_TouchTransmitter: unique symbol;
}
/** Used to create a trail effect between two attachments. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Trail) */
interface Trail extends Instance {
	readonly _nominal_Trail: unique symbol;
	/** Along with `Attachment1`, determines where the trail will start drawing its segments. */
	Attachment0: Attachment | undefined;
	/** Along with `Attachment0`, determines where the trail will start drawing its segments. */
	Attachment1: Attachment | undefined;
	/** Scales the light emitted from the trail when `LightInfluence` is less than 1. */
	Brightness: number;
	/** The color of the trail throughout its lifetime. */
	Color: ColorSequence;
	/** Determines whether the trail will be drawn or not. */
	Enabled: boolean;
	/** Determines whether the trail will always face the camera, regardless of its orientation. */
	FaceCamera: boolean;
	/** Determines how long each segment in a trail will last, in seconds. */
	Lifetime: number;
	/** Determines to what degree the colors of the trail are blended with the colors behind it. */
	LightEmission: number;
	/** Determines the degree to which the trail is influenced by the environment's lighting. */
	LightInfluence: number;
	/** Determines a multiplier for `Trail.Transparency` that is only visible to the local client. */
	LocalTransparencyModifier: number;
	/** Sets the maximum length of the trail. */
	MaxLength: number;
	/** Sets the minimum length of the trail. */
	MinLength: number;
	/** The content ID of the texture to be displayed on the trail. */
	Texture: string;
	/** The texture displayed on the trail. Supports asset URIs. */
	TextureContent: Content;
	/** Sets the length of the trail's texture, dependent on `TextureMode`. */
	TextureLength: number;
	/** Determines the manner in which the `Texture` scales, repeats, and moves along with the trail's attachments. */
	TextureMode: Enum.TextureMode;
	/** Sets the transparency of the trail's segments over its `Lifetime`. */
	Transparency: NumberSequence;
	/** Scales the width of the trail over the course of its lifetime. */
	WidthScale: NumberSequence;
	/** Clears the segments of the trail. */
	Clear(): void;
}
/** The role of a Translator is to manufacture/return strings localized for the viewing player. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Translator) */
interface Translator extends Instance {
	readonly _nominal_Translator: unique symbol;
	/** The locale of translated strings. */
	readonly LocaleId: string;
	/** Returns the localized text string in a `LocalizationTable` based on its `Translator` locale, by key. */
	FormatByKey(key: string, args?: readonly unknown[] | ReadonlyMap<string, unknown> | Record<string, unknown>): string;
	/** Returns the localized text string in a `LocalizationTable` based on its `Translator` locale, by source lookup. */
	Translate(context: Instance, text: string): string;
}
/** Creates a trembling effect on a sound by varying the volume of the sound up and down. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TremoloSoundEffect) */
interface TremoloSoundEffect extends SoundEffect {
	readonly _nominal_TremoloSoundEffect: unique symbol;
	/** Controls how much the volume will raise and lower. */
	Depth: number;
	/** Controls how long during one volume oscillation the effect will be active. */
	Duty: number;
	/** Sets how often the effect will oscillate the volume. */
	Frequency: number;
}
/** Abstract intermediate class that manages physical geometry properties for PartOperations and MeshParts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TriangleMeshPart) */
interface TriangleMeshPart extends BasePart {
	readonly _nominal_TriangleMeshPart: unique symbol;
	/** Determines the level of detail the part's physics will adhere to its mesh. */
	CollisionFidelity: Enum.CollisionFidelity;
	/** Quantifies how precise or performant a `CollisionFidelity.Tunable` collision geometry is, from `0` to `1`. */
	readonly CollisionPrecision: number;
	/** Determines the geometric representation used to compute aerodynamic forces and torques. */
	FluidFidelity: Enum.FluidFidelity;
	/** The original size of the part's source mesh geometry, before any scaling applied through `BasePart.Size`. */
	readonly MeshSize: Vector3;
}
/** Similar to a `Part` but with a different visual `Style` and the important distinction that default characters are able to climb it. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TrussPart) */
interface TrussPart extends BasePart {
	readonly _nominal_TrussPart: unique symbol;
	/** Sets what the truss looks like. */
	Style: Enum.Style;
}
/** The `Tween` object controls the playback of an interpolation. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Tween) */
interface Tween extends TweenBase {
	readonly _nominal_Tween: unique symbol;
	/** Read-only property that points to the `Instance` whose properties are being interpolated by the tween. */
	readonly Instance: Instance | undefined;
	/** Read-only property that includes information on how the interpolation of the `Tween` is to be carried out. */
	readonly TweenInfo: TweenInfo;
}
/** Abstract base class for in-between interpolation handlers. `Tween` inherits from `TweenBase`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TweenBase) */
interface TweenBase extends Instance {
	readonly _nominal_TweenBase: unique symbol;
	/** Read-only property that shows the current state for the `Tween` animation. */
	readonly PlaybackState: Enum.PlaybackState;
	/** Halts playback and resets the tween variables. If you then call `TweenBase:Play()`, the properties of the tween resume interpolating towards their destination, but take the full length of the animation to do so. */
	Cancel(): void;
	/** Halts playback of the tween. Doesn't reset its progress variables, meaning that if you call `TweenBase:Play()`, the tween resumes playback from the moment it was paused. */
	Pause(): void;
	/** Starts playback of a tween. Note that if playback has already started, calling `Play()` has no effect unless the tween has finished or is stopped (either by `TweenBase:Cancel()` or `TweenBase:Pause()`). */
	Play(): void;
	/** Fires when the tween finishes playing or when stopped with `TweenBase:Cancel()`. */
	readonly Completed: RBXScriptSignal<(playbackState: Enum.PlaybackState) => void>;
}
/** Used to create `Tweens` which interpolate, or tween, the properties of instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/TweenService) */
interface TweenService extends Instance {
	readonly _nominal_TweenService: unique symbol;
	/** Creates a new `Tween` given the object whose properties are to be tweened, a `TweenInfo`, and a dictionary of goal property values. */
	Create<T extends Instance>(instance: T, tweenInfo: TweenInfo, propertyTable: Partial<ExtractMembers<T, Tweenable>>): Tween;
	/** Calculates a new alpha given an `EasingStyle` and `EasingDirection`. */
	GetValue(alpha: number, easingStyle: EnumInput<Enum.EasingStyle>, easingDirection: EnumInput<Enum.EasingDirection>): number;
	/** Smoothly interpolates a value towards a target, simulating a critically damped spring. */
	SmoothDamp(current: number, target: number, velocity: number, smoothTime: number, maxSpeed?: number, dt?: number): LuaTuple<[value: number, velocity: number]>;
	SmoothDamp(current: Vector2, target: Vector2, velocity: Vector2, smoothTime: number, maxSpeed?: number, dt?: number): LuaTuple<[value: Vector2, velocity: Vector2]>;
	SmoothDamp(current: Vector3, target: Vector3, velocity: Vector3, smoothTime: number, maxSpeed?: number, dt?: number): LuaTuple<[value: Vector3, velocity: Vector3]>;
	SmoothDamp(current: CFrame, target: CFrame, velocity: CFrame, smoothTime: number, maxSpeed?: number, dt?: number): LuaTuple<[value: CFrame, velocity: CFrame]>;
}
/** Ensures the parent UI element maintains a particular aspect ratio. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIAspectRatioConstraint) */
interface UIAspectRatioConstraint extends UIConstraint {
	readonly _nominal_UIAspectRatioConstraint: unique symbol;
	/** Determines the width-to-height ratio to maintain. */
	AspectRatio: number;
	/** Determines how the maximum size of the object is limited. */
	AspectType: Enum.AspectType;
	/** Determines the axis to use when setting the new size of the object. */
	DominantAxis: Enum.DominantAxis;
}
/** `UIBase` is the base class for UI layout and constraint classes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIBase) */
interface UIBase extends Instance {
	readonly _nominal_UIBase: unique symbol;
}
/** Applies a background blur effect to the parent `GuiObject`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIBlur) */
interface UIBlur extends UIComponent {
	readonly _nominal_UIBlur: unique symbol;
	/** Determines the color that multiplies with the blur texture to produce a tint effect behind the parent `GuiObject`. */
	Color: Color3;
	/** Whether the blur effect is applied to the parent `GuiObject`. */
	Enabled: boolean;
	/** Determines the intensity of the blur effect. */
	Strength: Enum.UIBlurStrength;
	/** Determines the transparency of the tint gradient blended behind the parent `GuiObject`. */
	Transparency: number;
}
/** A base class for UI constraint and layout classes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIComponent) */
interface UIComponent extends UIBase {
	readonly _nominal_UIComponent: unique symbol;
}
/** The base class for UI constraint classes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIConstraint) */
interface UIConstraint extends UIComponent {
	readonly _nominal_UIConstraint: unique symbol;
}
/** UI modifier which applies deformation to corners of its parent `GuiObject`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UICorner) */
interface UICorner extends UIComponent {
	readonly _nominal_UICorner: unique symbol;
	/** Determines the radius of the bottom-left corner. */
	BottomLeftRadius: UDim;
	/** Determines the radius of the bottom-right corner. */
	BottomRightRadius: UDim;
	/** Sets all four corner radii at once and reads from `TopLeftRadius`. */
	CornerRadius: UDim;
	/** Determines the radius of the top-left corner. */
	TopLeftRadius: UDim;
	/** Determines the radius of the top-right corner. */
	TopRightRadius: UDim;
}
/** Instance which facilitates and encourages interaction with UI elements in an experience. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIDragDetector) */
interface UIDragDetector extends UIComponent {
	readonly _nominal_UIDragDetector: unique symbol;
	/** Sets the cursor icon to display when the mouse is activated over the parent of this `UIDragDetector`. */
	ActivatedCursorIcon: string;
	/** Sets the cursor icon to display when the mouse is activated over the parent of this `UIDragDetector`. Only supports asset URIs */
	ActivatedCursorIconContent: Content;
	/** Determines bounding behavior of the dragged UI object when the detector's `BoundingUI` is set. */
	BoundingBehavior: Enum.UIDragDetectorBoundingBehavior;
	/** Instance whose bounding area defines the drag boundaries for the parent `GuiObject`. */
	BoundingUI: GuiBase2d | undefined;
	/** Sets the cursor icon to display when the mouse is hovered over the parent of this `UIDragDetector`. */
	CursorIcon: string;
	/** Sets the cursor icon to display when the mouse is hovered over the parent of this `UIDragDetector`. Only asset URIs are supported. */
	CursorIconContent: Content;
	/** The drag axis for the `UIDragDetector` instance when `DragStyle` is set to `UIDragDetectorDragStyle.TranslateLine`. */
	DragAxis: Vector2;
	/** Sets the paradigm which defines the relativity of inputs/outputs from a custom drag function. */
	DragRelativity: Enum.UIDragDetectorDragRelativity;
	/** The rotation performed by the current drag. */
	DragRotation: number;
	/** Sets the paradigm which defines the space of inputs/outputs from a custom drag function. */
	DragSpace: Enum.UIDragDetectorDragSpace;
	/** The paradigm used to generate proposed motion. */
	DragStyle: Enum.UIDragDetectorDragStyle;
	/** The translation performed by the current drag expressed in a `UDim2` value. */
	DragUDim2: UDim2;
	/** Whether the `UIDragDetector` responds to user input. */
	Enabled: boolean;
	/** Along with `MinDragAngle`, impedes the detector's attempts to generate rotational motion. */
	MaxDragAngle: number;
	/** Along with `MinDragTranslation`, impedes the detector's attempts to generate linear/planar motion. */
	MaxDragTranslation: UDim2;
	/** Along with `MaxDragAngle`, impedes the detector's attempts to generate rotational motion. */
	MinDragAngle: number;
	/** Along with `MaxDragTranslation`, impedes the detector's attempts to generate linear/planar motion. */
	MinDragTranslation: UDim2;
	/** A `GuiObject` instance whose local space and absolute center position is the reference space and origin for the detector. */
	ReferenceUIInstance: GuiObject | undefined;
	/** The paradigm used to define the response to proposed motion. */
	ResponseStyle: Enum.UIDragDetectorResponseStyle;
	/** Maximum drag speed for translation. */
	SelectionModeDragSpeed: UDim2;
	/** Maximum angle per second the `UIDragDetector` can rotate at. */
	SelectionModeRotateSpeed: number;
	/** `UIDragSpeedAxisMapping` value that determines the X/Y dimension dragging speeds. */
	UIDragSpeedAxisMapping: Enum.UIDragSpeedAxisMapping;
	/** Adds a function to modify or constrain proposed motion. */
	AddConstraintFunction(priority: number, function_: (position: UDim2, rotation: number) => LuaTuple<[position: UDim2, rotation: number, relativity?: Enum.UIDragDetectorDragRelativity, space?: Enum.UIDragDetectorDragSpace]>): RBXScriptConnection;
	/** Returns the reference `UDim2` position of the current drag's reference origin. */
	GetReferencePosition(): UDim2;
	/** Returns the reference rotation of the current drag's reference element. */
	GetReferenceRotation(): number;
	/** Passes a function to be used if and only if `DragStyle` is set to `UIDragDetectorDragStyle.Scriptable`. */
	SetDragStyleFunction(function_: (inputPosition: Vector2) => LuaTuple<[position: UDim2, rotation: number, relativity?: Enum.UIDragDetectorDragRelativity, space?: Enum.UIDragDetectorDragSpace]> | undefined): void;
	/** Fires when a user continues dragging the UI element after `DragStart` has been initiated. */
	readonly DragContinue: RBXScriptSignal<(inputPosition: Vector2) => void>;
	/** Fires when a user stops dragging the UI element. */
	readonly DragEnd: RBXScriptSignal<(inputPosition: Vector2) => void>;
	/** Fires when a user starts dragging the UI element. */
	readonly DragStart: RBXScriptSignal<(inputPosition: Vector2) => void>;
}
/** Defines flex behavior for a `GuiObject` within a `UIListLayout`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIFlexItem) */
interface UIFlexItem extends UIComponent {
	readonly _nominal_UIFlexItem: unique symbol;
	/** How the parent `GuiObject` grows or shrinks with available space in the flex layout container. */
	FlexMode: Enum.UIFlexMode;
	/** Determines the amount the parent `GuiObject` grows relative to other items in the line. Applies only if `FlexMode` is set to `UIFlexMode.Custom`. */
	GrowRatio: number;
	/** Cross-axis alignment of the specific parent `GuiObject` within the flex line. */
	ItemLineAlignment: Enum.ItemLineAlignment;
	/** Determines the amount the parent `GuiObject` shrinks relative to other items in the line. Applies only if `FlexMode` is set to `UIFlexMode.Custom`. */
	ShrinkRatio: number;
}
/** Applies a color and transparency gradient to the parent `GuiObject`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIGradient) */
interface UIGradient extends UIComponent {
	readonly _nominal_UIGradient: unique symbol;
	/** Determines the color blended with the parent `GuiObject` along the length of the gradient. */
	Color: ColorSequence;
	/** Whether the gradient is enabled or not. */
	Enabled: boolean;
	/** Determines the scalar translation of the gradient from the center of the parent `GuiObject`. */
	Offset: Vector2;
	/** Determines the clockwise rotation in degrees of the gradient starting from left to right. */
	Rotation: number;
	/** Multiplies the extent of the gradient, controlling how much of the color/transparency sequence is visible within the element. */
	Scale: number;
	/** Determines how the gradient repeats. */
	TileMode: Enum.GradientTileMode;
	/** Determines how much the parent `GuiObject` can be seen through along the length of the gradient. */
	Transparency: NumberSequence;
	/** Determines the shape of the gradient as linear, radial, elliptical, or conical. */
	Type: Enum.GradientType;
}
/** Positions sibling UI elements by filling rows using the space of the parent UI element. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIGridLayout) */
interface UIGridLayout extends UIGridStyleLayout {
	readonly _nominal_UIGridLayout: unique symbol;
	/** The number of elements in the grid. */
	readonly AbsoluteCellCount: Vector2;
	/** The absolute size of each element in the grid. */
	readonly AbsoluteCellSize: Vector2;
	/** Determines how much space there is between elements in the grid. */
	CellPadding: UDim2;
	/** Determines the size of each element in the grid. */
	CellSize: UDim2;
	/** Determines the maximum number of cells that may be used in a row or column before the next one is started. */
	FillDirectionMaxCells: number;
	/** Determines from which corner the grid starts laying out UI elements. */
	StartCorner: Enum.StartCorner;
}
/** The base class for grid style UI layouts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIGridStyleLayout) */
interface UIGridStyleLayout extends UILayout {
	readonly _nominal_UIGridStyleLayout: unique symbol;
	/** The absolute size of space being taken up by the grid layout. */
	readonly AbsoluteContentSize: Vector2;
	/** Determines the axis in which UI objects are laid out. */
	FillDirection: Enum.FillDirection;
	/** Determines the horizontal alignment of UI elements within the parent element. */
	HorizontalAlignment: Enum.HorizontalAlignment;
	/** Determines the order in which child UI objects are placed in a layout. */
	SortOrder: Enum.SortOrder;
	/** Determines the vertical alignment of UI elements within the parent element. */
	VerticalAlignment: Enum.VerticalAlignment;
	/** Force re-layout of sibling UI elements. @deprecated */
	ApplyLayout(): void;
	/** Sets the function used to determine the order of elements when SortOrder is set to Custom. @deprecated This method is deprecated in favor of using other SortOrder means, such as by Name or LayoutOrder. */
	SetCustomSortFunction(function_?: (a: Instance, b: Instance) => boolean): void;
}
/** The base class for UI layout classes. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UILayout) */
interface UILayout extends UIComponent {
	readonly _nominal_UILayout: unique symbol;
}
/** Positions sibling UI elements in rows or columns within the parent UI container. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIListLayout) */
interface UIListLayout extends UIGridStyleLayout {
	readonly _nominal_UIListLayout: unique symbol;
	/** Controls how to distribute extra horizontal space. */
	HorizontalFlex: Enum.UIFlexAlignment;
	/** In a flex layout, defines the cross-directional alignment of siblings within a line. */
	ItemLineAlignment: Enum.ItemLineAlignment;
	/** Amount of free space between each element. */
	Padding: UDim;
	/** Controls how to distribute extra vertical space. */
	VerticalFlex: Enum.UIFlexAlignment;
	/** Controls whether siblings within the parent container wrap. */
	Wraps: boolean;
}
/** Applies padding to the borders of the parent `GuiObject`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIPadding) */
interface UIPadding extends UIComponent {
	readonly _nominal_UIPadding: unique symbol;
	/** Padding to apply on the bottom side, relative to the parent's normal size. */
	PaddingBottom: UDim;
	/** Padding to apply on the left side, relative to the parent's normal size. */
	PaddingLeft: UDim;
	/** Padding to apply on the right side, relative to the parent's normal size. */
	PaddingRight: UDim;
	/** Padding to apply on the top side, relative to the parent's normal size. */
	PaddingTop: UDim;
}
/** Positions sibling UI elements as full-size pages in a single row or column that users can scroll or animate through one page at a time. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIPageLayout) */
interface UIPageLayout extends UIGridStyleLayout {
	readonly _nominal_UIPageLayout: unique symbol;
	/** Whether or not to animate transitions between pages. */
	Animated: boolean;
	/** Whether or not the page layout wraps around at the ends. */
	Circular: boolean;
	/** The page that is either currently being displayed or is the target of the current animation. */
	readonly CurrentPage: GuiObject | undefined;
	/** The easing direction to use when performing an animation. */
	EasingDirection: Enum.EasingDirection;
	/** The easing style to use when performing an animation. */
	EasingStyle: Enum.EasingStyle;
	/** Controls the overrides of `NextSelection{Up, Down, Left, Right}`. Defaults to true. */
	GamepadInputEnabled: boolean;
	/** Determines the amount that pages are separated from each other by. */
	Padding: UDim;
	/** Controls the use of scroll wheel, in case that it is intended for something else. Defaults to true. */
	ScrollWheelInputEnabled: boolean;
	/** Controls touch scrolling, in case this is a non-interactive layout. Defaults to true. */
	TouchInputEnabled: boolean;
	/** The length of the animation. */
	TweenTime: number;
	/** If the `page` is in the UIPageLayout, then it sets `UIPageLayout.CurrentPage` to it and animates to it. If the circular layout is enabled, it will take the shortest path to this page. */
	JumpTo(page: Instance): void;
	/** If the index is `>= 0` and less than the size of the layout, this method acts like `UIPageLayout:JumpTo()`. Out-of-bounds indices are wrapped modulo the page count to determine the target page. */
	JumpToIndex(index: number): void;
	/** Sets `UIPageLayout.CurrentPage` to the page after the current page and animates to it, or does nothing if there isn't a next page. */
	Next(): void;
	/** Sets `UIPageLayout.CurrentPage` to the page before the current page and animates to it, or does nothing if there isn't a previous page. */
	Previous(): void;
	/** Fires when a page comes into view, and is going to be rendered. */
	readonly PageEnter: RBXScriptSignal<(page: GuiObject) => void>;
	/** Fires when a page leaves view, and will not be rendered. */
	readonly PageLeave: RBXScriptSignal<(page: GuiObject) => void>;
	/** Fires when an animation to `UIPageLayout.CurrentPage` is completed without being canceled, and the view stops scrolling. */
	readonly Stopped: RBXScriptSignal<(currentPage: GuiObject) => void>;
}
/** An object that acts as a multiplier for the size of the parent UI element's scale. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIScale) */
interface UIScale extends UIComponent {
	readonly _nominal_UIScale: unique symbol;
	/** Determines the multiplier to apply to the parent UI element's size. */
	Scale: number;
}
/** Renders configurable shape or text shadows for the parent UI instance. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIShadow) */
interface UIShadow extends UIComponent {
	readonly _nominal_UIShadow: unique symbol;
	/** Determines the shadow's blurriness. */
	BlurRadius: UDim;
	/** Determines the shadow's color. */
	Color: Color3;
	/** Determines whether the `UIShadow` is visible. */
	Enabled: boolean;
	/** Determines whether the `UIShadow` is an inset shadow. */
	Inset: boolean;
	/** Determines whether the `UIShadow` applies to the parent's shape or text. */
	Mode: Enum.ApplyShadowMode;
	/** Moves the shadow relative to the parent's position. */
	Offset: UDim2;
	/** Determines whether the shadow renders directly behind the parent. */
	ShowBehindParent: boolean;
	/** Expands or shrinks the shadow relative to the parent's size. */
	Spread: UDim2;
	/** Sets the shadow's transparency. */
	Transparency: number;
	/** Determines the shadow's render order relative to sibling `UIShadow` instances. */
	ZIndex: number;
}
/** Ensures a `GuiObject` does not become larger or smaller than the constraint's maximum size or minimum size. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UISizeConstraint) */
interface UISizeConstraint extends UIConstraint {
	readonly _nominal_UISizeConstraint: unique symbol;
	/** The largest size, in pixels, the parent object is allowed to be. */
	MaxSize: Vector2;
	/** The smallest size, in pixels, the object is allowed to be. */
	MinSize: Vector2;
}
/** Applies an outline to text or a UI border. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UIStroke) */
interface UIStroke extends UIComponent {
	readonly _nominal_UIStroke: unique symbol;
	/** Determines whether to apply the stroke to the object's border instead of the text itself. */
	ApplyStrokeMode: Enum.ApplyStrokeMode;
	/** Specifies an additional offset to the stroke's position, relative to the parent's minimum height or width. */
	BorderOffset: UDim;
	/** Determines the stroke's position on its parent's border. */
	BorderStrokePosition: Enum.BorderStrokePosition;
	/** Determines the stroke color. */
	Color: Color3;
	/** Determines whether the stroke in visible. */
	Enabled: boolean;
	/** Determines how corners are interpreted. */
	LineJoinMode: Enum.LineJoinMode;
	/** Determines whether the stroke's `Thickness` will be measured in pixels or be relative to the parent. */
	StrokeSizingMode: Enum.StrokeSizingMode;
	/** Determines the stroke's thickness. */
	Thickness: number;
	/** Sets the stroke opacity independently of the parent object's `BackgroundTransparency` or `TextTransparency`. */
	Transparency: number;
	/** Determines the order in which the stroke renders relative to sibling `UIStroke` instances. */
	ZIndex: number;
}
/** Lays out sibling UI elements and their child UI elements as rows/columns and cells in a table. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UITableLayout) */
interface UITableLayout extends UIGridStyleLayout {
	readonly _nominal_UITableLayout: unique symbol;
	/** Determines whether cells are sized such that they occupy the horizontal space of the parent UI element. */
	FillEmptySpaceColumns: boolean;
	/** Determines whether cells are sized such that they occupy the vertical space of the parent UI element. */
	FillEmptySpaceRows: boolean;
	/** Determines whether sibling UI elements are treated as rows or columns. */
	MajorAxis: Enum.TableMajorAxis;
	/** Determines the empty space between cells. */
	Padding: UDim2;
}
/** Ensures that the size of text rendered by certain `GuiObject` classes lies within the range described by `MaxTextSize` and `MinTextSize`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UITextSizeConstraint) */
interface UITextSizeConstraint extends UIConstraint {
	readonly _nominal_UITextSizeConstraint: unique symbol;
	/** The largest size in pixels the font is allowed to be. */
	MaxTextSize: number;
	/** The smallest size in pixels the font is allowed to be. */
	MinTextSize: number;
}
/** Result of parts that have been joined together into a single solid model. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UnionOperation) */
interface UnionOperation extends PartOperation {
	readonly _nominal_UnionOperation: unique symbol;
}
/** Team Create service that maps `UniqueId` to and from RFC-4122 strings; not for experience scripts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UniqueIdLookupService) */
interface UniqueIdLookupService extends Instance {
	readonly _nominal_UniqueIdLookupService: unique symbol;
	/** Returns the RFC-4122 string form of the instance's `UniqueId`, creating one if the instance does not already have it. */
	GetOrCreateUniqueIdRemoteCommand(instance: Instance): string;
}
/** Ensures two axes on two bodies remain perpendicular. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UniversalConstraint) */
interface UniversalConstraint extends Constraint {
	readonly _nominal_UniversalConstraint: unique symbol;
	/** Determines whether the angular motion of attachments' primary axes is limited. */
	LimitsEnabled: boolean;
	/** The max angle, in degrees, of the constraint's limiting cone. */
	MaxAngle: number;
	/** The constraint's visualization radius. */
	Radius: number;
	/** The restitution coefficient of the cone constraint. */
	Restitution: number;
}
/** An object which facilitates asynchronous, unordered and unreliable, one-way communication across the client-server boundary. Scripts firing a `UnreliableRemoteEvent` do not yield. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UnreliableRemoteEvent) */
interface UnreliableRemoteEvent<T extends Callback = Callback> extends BaseRemoteEvent {
	readonly _nominal_UnreliableRemoteEvent: unique symbol;
	/** Fires the `OnClientEvent` event for all connected clients. Has a 1000 byte limit to the payload of the event. Events with larger payloads are dropped. */
	FireAllClients(...values: Parameters<T>): void;
	/** Fires the `OnClientEvent` event for a specific client. Has a 1000 byte limit to the payload of the event. Events with larger payloads are dropped. */
	FireClient(player: Player, ...values: Parameters<T>): void;
	/** Fires the `OnServerEvent` event on the server from one connected client. Has a 1000 byte limit to the payload of the event. Events with larger payloads are dropped. */
	FireServer(...values: Parameters<T>): void;
	/** Fires from a `LocalScript` when either `FireClient()` or `FireAllClients()` is called on the same `UnreliableRemoteEvent` instance from a `Script`, although this firing is not guaranteed even if one of the above methods are called. This can occur due to packet loss or to maintain optimal engine performance. */
	readonly OnClientEvent: RBXScriptSignal<T>;
	/** Fires from a `Script` when `FireServer()` is called on the same `UnreliableRemoteEvent` instance from a `LocalScript`, although this firing is not guaranteed even if the above methods is called. This can occur due to packet loss or to maintain optimal engine performance. */
	readonly OnServerEvent: RBXScriptSignal<(player: Player, ...values: unknown[]) => void>;
}
/** `UserGameSettings` is a singleton class found inside of the `UserSettings` singleton. It holds various persistent settings relating to how the user wants to control their camera, and their character. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UserGameSettings) */
interface UserGameSettings extends Instance {
	readonly _nominal_UserGameSettings: unique symbol;
	/** The camera movement mode currently in-use by the client on desktop. */
	ComputerCameraMovementMode: Enum.ComputerCameraMovementMode;
	/** The type of controls being used by the client on desktop. */
	ComputerMovementMode: Enum.ComputerMovementMode;
	/** Toggles whether or not the client can use the Mouse Lock Switch mode. @deprecated This property has been deprecated. You can enable mouse-locked third-person control, or "Shift Lock Mode", through the `MouseBehavior` in `PlayerScripts:RegisterTouchCameraMovementMode()` and `PlayerScripts:RegisterComputerCameraMovementMode()`. */
	ControlMode: Enum.ControlMode;
	/** Describes how sensitive the camera is when using a gamepad. */
	GamepadCameraSensitivity: number;
	/** A float between 0 and 4 representing the sensitivity of the client's camera sensitivity. */
	MouseSensitivity: number;
	/** Internal MicroProfiler setting specifying the frame rate used when capturing server-side RCC profiler data. */
	RCCProfilerRecordFrameRate: number;
	/** Internal MicroProfiler setting specifying the duration over which server-side RCC profiler data is captured. */
	RCCProfilerRecordTimeFrame: number;
	/** Controls how the client's character is rotated. */
	RotationType: Enum.RotationType;
	/** The graphics quality level set by the client. */
	SavedQualityLevel: Enum.SavedQualitySetting;
	/** The camera type in-use by the client while on a mobile device. */
	TouchCameraMovementMode: Enum.TouchCameraMovementMode;
	/** The type of controls being used by the client on a mobile device. */
	TouchMovementMode: Enum.TouchMovementMode;
	/** Indicates whether smooth rotation is used instead of snap rotation in VR. */
	readonly VRSmoothRotationEnabled: boolean;
	/** Indicates whether the VR vignette comfort effect is enabled. */
	readonly VignetteEnabled: boolean;
	/** Returns the camera's Y-invert value. */
	GetCameraYInvertValue(): number;
	/** Checks if onboarding has been completed. */
	GetOnboardingCompleted(onboardingId: string): boolean;
	/** Returns true if the user's Roblox window is in full screen mode. */
	InFullScreen(): boolean;
	/** Returns true if the client's game session is in Roblox Studio. */
	InStudioMode(): boolean;
	/** If called, Roblox toggles the menu option to invert the user's camera y axis. */
	SetCameraYInvertVisible(): void;
	/** If called, Roblox toggles the menu option to control the camera sensitivity with gamepads. */
	SetGamepadCameraSensitivityVisible(): void;
	/** Sets onboarding as completed. */
	SetOnboardingCompleted(onboardingId: string): void;
	/** Fires if the user's full screen mode is changed. */
	readonly FullscreenChanged: RBXScriptSignal<(isFullscreen: boolean) => void>;
	/** Fired when the user's client switches between Studio mode and in-game mode. This gets fired periodically in Roblox Studio when a session starts. */
	readonly StudioModeChanged: RBXScriptSignal<(isStudioMode: boolean) => void>;
}
/** `UserInputService` is primarily used to detect the input types available on a user's device, as well as detect input events. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UserInputService) */
interface UserInputService extends Instance {
	readonly _nominal_UserInputService: unique symbol;
	/** Describes whether the user's device has an accelerometer. */
	readonly AccelerometerEnabled: boolean;
	/** Describes whether the user's device has an available gamepad. */
	readonly GamepadEnabled: boolean;
	/** Describes whether the user's device has a gyroscope. */
	readonly GyroscopeEnabled: boolean;
	/** Describes whether the user's device has a keyboard available. */
	readonly KeyboardEnabled: boolean;
	/** Toggles whether Roblox's mobile controls are hidden on mobile devices. @deprecated This item has been superseded by `GuiService.TouchControlsEnabled` which should be used in all new work. */
	ModalEnabled: boolean;
	/** Determines whether the user's mouse can be moved freely or is locked. */
	MouseBehavior: Enum.MouseBehavior;
	/** Scales the delta (change) output of the user's `Mouse`. */
	MouseDeltaSensitivity: number;
	/** Describes whether the user's device has a mouse available. */
	readonly MouseEnabled: boolean;
	/** The content ID of the image for the user's mouse icon. */
	MouseIcon: string;
	/** The content ID of the image for the user's mouse icon. Only supports asset URIs. */
	MouseIconContent: Content;
	/** Determines whether the mouse icon is visible. */
	MouseIconEnabled: boolean;
	/** Determines the position of the on-screen keyboard. */
	readonly OnScreenKeyboardPosition: Vector2;
	/** Determines the size of the on-screen keyboard. */
	readonly OnScreenKeyboardSize: Vector2;
	/** Describes whether an on-screen keyboard is currently visible on the user's screen. */
	readonly OnScreenKeyboardVisible: boolean;
	/** Queries the primary input type a player is using, based on anticipated user behavior. */
	readonly PreferredInput: Enum.PreferredInput;
	/** Describes whether the user's device has a touch screen available. */
	readonly TouchEnabled: boolean;
	/** Describes the orientation and position of a user's head, if they are actively using a virtual reality headset. @deprecated This item has been superseded by `UserInputService:GetUserCFrame()` which should be used in all new work. */
	readonly UserHeadCFrame: CFrame;
	/** Indicates whether the user is using a virtual reality headset. @deprecated This property has been superseded by `VRService.VREnabled` which should be used in all new work. */
	readonly VREnabled: boolean;
	/** Creates a `VirtualInput` object for simulating mouse, keyboard, pointer, and touch input. */
	CreateVirtualInput(target?: Instance): VirtualInput;
	/** Returns whether the given `UserInputType` gamepad supports a button corresponding with the given `KeyCode`. */
	GamepadSupports(gamepadNum: EnumInput<Enum.UserInputType>, gamepadKeyCode: EnumInput<Enum.KeyCode>): boolean;
	/** Returns an array of `UserInputType` gamepads currently connected. */
	GetConnectedGamepads(): Enum.UserInputType[];
	/** Returns an `InputObject` that describes the device's current acceleration. */
	GetDeviceAcceleration(): InputObject | undefined;
	/** Returns an `InputObject` describing the device's current gravity vector. */
	GetDeviceGravity(): InputObject | undefined;
	/** Returns an `InputObject` and a `CFrame` describing the device's current rotation vector. */
	GetDeviceRotation(): LuaTuple<[delta: InputObject, rotation: CFrame]>;
	/** Returns the `TextBox` the client is currently focused on. */
	GetFocusedTextBox(): TextBox | undefined;
	/** Returns whether a gamepad with the given `UserInputType` is connected. */
	GetGamepadConnected(gamepadNum: EnumInput<Enum.UserInputType>): boolean;
	/** Returns an array of `InputObjects` for all available inputs on the given gamepad, representing each input's last input state. */
	GetGamepadState(gamepadNum: EnumInput<Enum.UserInputType>): InputObject[];
	/** Returns an image for the requested `KeyCode`. */
	GetImageForKeyCode(keyCode: EnumInput<Enum.KeyCode>): string;
	/** Returns an array of `InputObjects` associated with the `keys` currently being pressed down. */
	GetKeysPressed(): InputObject[];
	/** Returns the `UserInputType` associated with the user's most recent input. */
	GetLastInputType(): Enum.UserInputType;
	/** Returns an array of `InputObjects` associated with the mouse buttons currently being held down. */
	GetMouseButtonsPressed(): InputObject[];
	/** Returns the change, in pixels, of the position of the player's `Mouse` in the last rendered frame. Only works if the mouse is locked. */
	GetMouseDelta(): Vector2;
	/** Returns the current screen location of the player's `Mouse` relative to the top-left corner of the screen. */
	GetMouseLocation(): Vector2;
	/** Returns an array of gamepads connected and enabled for `GuiObject` navigation in descending order of priority. */
	GetNavigationGamepads(): Enum.UserInputType[];
	/** Returns a string representing a key the user should press in order to input a given `KeyCode`, optionally in an abbreviated format. */
	GetStringForKeyCode(keyCode: EnumInput<Enum.KeyCode>, format?: EnumInput<Enum.KeyCodeStringFormat>): string;
	/** Returns an array of `KeyCodes` that the gamepad associated with the given `UserInputType` supports. */
	GetSupportedGamepadKeyCodes(gamepadNum: EnumInput<Enum.UserInputType>): Enum.KeyCode[];
	/** Returns a `CFrame` describing the position and orientation of a specified virtual reality device. @deprecated Use `VRService:GetUserCFrame()` instead. */
	GetUserCFrame(type: EnumInput<Enum.UserCFrame>): CFrame;
	/** Determines whether a particular button is pressed on a gamepad. */
	IsGamepadButtonDown(gamepadNum: EnumInput<Enum.UserInputType>, gamepadKeyCode: EnumInput<Enum.KeyCode>): boolean;
	/** Returns whether the given `key` is currently held down. */
	IsKeyDown(keyCode: EnumInput<Enum.KeyCode>): boolean;
	/** Returns whether the given mouse button is currently held down. */
	IsMouseButtonPressed(mouseButton: EnumInput<Enum.UserInputType>): boolean;
	/** Returns `true` if the specified gamepad is allowed to control navigation and selection `GuiObjects`. */
	IsNavigationGamepad(gamepadEnum: EnumInput<Enum.UserInputType>): boolean;
	/** Recenters the `CFrame` of the VR headset to the current orientation of the headset worn by the user. */
	RecenterUserHeadCFrame(): void;
	/** Sets whether or not the specified gamepad can move the `GuiObject` navigator. */
	SetNavigationGamepad(gamepadEnum: EnumInput<Enum.UserInputType>, enabled: boolean): void;
	/** Fires when a user moves a device that has an accelerometer. */
	readonly DeviceAccelerationChanged: RBXScriptSignal<(acceleration: InputObject) => void>;
	/** Fires when the force of gravity changes on a device that has an enabled accelerometer. */
	readonly DeviceGravityChanged: RBXScriptSignal<(gravity: InputObject) => void>;
	/** Fires when a user rotates a device that has a gyroscope. */
	readonly DeviceRotationChanged: RBXScriptSignal<(rotation: InputObject, cframe: CFrame) => void>;
	/** Fires when a gamepad is connected to the client. */
	readonly GamepadConnected: RBXScriptSignal<(gamepadNum: Enum.UserInputType) => void>;
	/** Fires when a gamepad is disconnected from the client. */
	readonly GamepadDisconnected: RBXScriptSignal<(gamepadNum: Enum.UserInputType) => void>;
	/** Fires when a user begins interacting with an input device such as a mouse or gamepad. */
	readonly InputBegan: RBXScriptSignal<(input: InputObject, gameProcessedEvent: boolean) => void>;
	/** Fires when a user changes how they're interacting with an input device such as a mouse or gamepad. */
	readonly InputChanged: RBXScriptSignal<(input: InputObject, gameProcessedEvent: boolean) => void>;
	/** Fires when a user stops interacting with an input device such as a mouse or gamepad. */
	readonly InputEnded: RBXScriptSignal<(input: InputObject, gameProcessedEvent: boolean) => void>;
	/** Fires whenever the client makes a request for their character to jump. */
	readonly JumpRequest: RBXScriptSignal<() => void>;
	/** Fires whenever the client's `UserInputType` is changed. */
	readonly LastInputTypeChanged: RBXScriptSignal<(lastInputType: Enum.UserInputType) => void>;
	/** Fires when the user performs a specific pointer action. */
	readonly PointerAction: RBXScriptSignal<(wheel: number, pan: Vector2, pinch: number, gameProcessedEvent: boolean) => void>;
	/** Fires when the client loses focus on a `TextBox`. */
	readonly TextBoxFocusReleased: RBXScriptSignal<(textboxReleased: TextBox) => void>;
	/** Fires when the client focuses on a `TextBox`. */
	readonly TextBoxFocused: RBXScriptSignal<(textboxFocused: TextBox) => void>;
	/** Fires when the user drags on the screen of a `TouchEnabled` device. */
	readonly TouchDrag: RBXScriptSignal<(dragDirection: Enum.SwipeDirection, numberOfTouches: number, gameProcessedEvent: boolean) => void>;
	/** Fires when a user releases their finger from the screen of a `TouchEnabled` device. */
	readonly TouchEnded: RBXScriptSignal<(touch: InputObject, gameProcessedEvent: boolean) => void>;
	/** Fires when a user holds at least one finger for a short amount of time on the screen of a `TouchEnabled` device. */
	readonly TouchLongPress: RBXScriptSignal<(touchPositions: Vector2[], state: Enum.UserInputState, gameProcessedEvent: boolean) => void>;
	/** Fires when a user moves their finger on the screen of a `TouchEnabled` device. */
	readonly TouchMoved: RBXScriptSignal<(touch: InputObject, gameProcessedEvent: boolean) => void>;
	/** Fires when the user drags at least one finger on the screen of a `TouchEnabled` device. */
	readonly TouchPan: RBXScriptSignal<(touchPositions: Vector2[], totalTranslation: Vector2, velocity: Vector2, state: Enum.UserInputState, gameProcessedEvent: boolean) => void>;
	/** Fires when a user performs a pinch gesture on the screen of a `TouchEnabled` device. */
	readonly TouchPinch: RBXScriptSignal<(touchPositions: Vector2[], scale: number, velocity: number, state: Enum.UserInputState, gameProcessedEvent: boolean) => void>;
	/** Fires when a user rotates two fingers on the screen of a `TouchEnabled` device. */
	readonly TouchRotate: RBXScriptSignal<(touchPositions: Vector2[], rotation: number, velocity: number, state: Enum.UserInputState, gameProcessedEvent: boolean) => void>;
	/** Fires when a user places their finger on the screen of a `TouchEnabled` device. */
	readonly TouchStarted: RBXScriptSignal<(touch: InputObject, gameProcessedEvent: boolean) => void>;
	/** Fires on a `TouchEnabled` device when a user places their finger(s) down on the screen, pans across the screen, and lifts their finger(s) off with a certain speed of movement. */
	readonly TouchSwipe: RBXScriptSignal<(swipeDirection: Enum.SwipeDirection, numberOfTouches: number, gameProcessedEvent: boolean) => void>;
	/** Fires when a user taps their finger on the screen of a `TouchEnabled` device. */
	readonly TouchTap: RBXScriptSignal<(touchPositions: Vector2[], gameProcessedEvent: boolean) => void>;
	/** Fires when a user taps their finger on the screen of a `TouchEnabled` device and the tap location is in the 3D world. */
	readonly TouchTapInWorld: RBXScriptSignal<(position: Vector2, processedByUI: boolean) => void>;
	/** Fires when the `CFrame` of a specified Virtual Reality device changes. @deprecated Use `VRService.UserCFrameChanged` instead. */
	readonly UserCFrameChanged: RBXScriptSignal<(type: Enum.UserCFrame, value: CFrame) => void>;
	/** Fires when the window of the Roblox client loses focus on the user's screen. */
	readonly WindowFocusReleased: RBXScriptSignal<() => void>;
	/** Fires when the window of the Roblox client gains focus on the user's screen. */
	readonly WindowFocused: RBXScriptSignal<() => void>;
}
/** A service that handles queries regarding users on the Roblox platform. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UserService) */
interface UserService extends Instance {
	readonly _nominal_UserService: unique symbol;
	/** Returns a `User` for the given global user ID within the current experience. @yields */
	GetUserFromGlobalUserIdAsync(userId: number): User;
	/** Returns an array of user information including user name and display name. @yields */
	GetUserInfosByUserIdsAsync(userIds: readonly number[]): UserInfo[];
}
/** A singleton object that houses basic user settings, which persist across all games on Roblox. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/UserSettings) */
interface UserSettings extends GenericSettings<{ UserGameSettings: UserGameSettings }> {
	readonly _nominal_UserSettings: unique symbol;
	/** Returns true if the specified user feature is enabled. This will throw an error if the user feature does not exist. */
	IsUserFeatureEnabled(name: string): boolean;
	/** Erases the saved state of the UserSettings, and restores its default values. */
	Reset(): void;
}
/** Service responsible for handling interactions between Roblox and Virtual Reality (VR). [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VRService) */
interface VRService extends Instance {
	readonly _nominal_VRService: unique symbol;
	/** Automatically adjusts scaling in VR to align the player with their avatar. */
	AutomaticScaling: Enum.VRScaling;
	/** When true, a VR player will be able to animate their hands and head using their controllers and headset. */
	AvatarGestures: boolean;
	/** Controls whether and how the player's VR hand controllers are rendered in the experience. */
	ControllerModels: Enum.VRControllerModelMode;
	/** When true, a VR player's view will fade to black when their head collides with an object. */
	FadeOutViewOnCollision: boolean;
	/** Describes what `UserCFrame` is responsible for input in VR. */
	GuiInputUserCFrame: Enum.UserCFrame;
	/** Controls whether and how the VR laser pointer used to interact with the user interface is displayed. */
	LaserPointer: Enum.VRLaserPointerMode;
	/** Indicates whether the third-person follow camera is enabled for the VR user. */
	readonly ThirdPersonFollowCamEnabled: boolean;
	/** Describes whether the user is using a virtual reality device. */
	readonly VREnabled: boolean;
	/** Returns the VRTouchpadMode indicating the mode of a specified VRTouchpad. */
	GetTouchpadMode(pad: EnumInput<Enum.VRTouchpad>): Enum.VRTouchpadMode;
	/** Returns a CFrame describing the position &amp; orientation of a specified virtual reality device as an offset from a point in real world space. */
	GetUserCFrame(type: EnumInput<Enum.UserCFrame>): CFrame;
	/** Returns true if the specified `UserCFrame` is available to be listened to. */
	GetUserCFrameEnabled(type: EnumInput<Enum.UserCFrame>): boolean;
	/** Re-centers the `CFrame` to the current location of the VR headset being worn by the user. */
	RecenterUserHeadCFrame(): void;
	/** Requests navigation to the specified `CFrame` using the specified `UserCFrame` as the origin for the visualizer parabola. */
	RequestNavigation(cframe: CFrame, inputUserCFrame: EnumInput<Enum.UserCFrame>): void;
	/** Sets the mode of the specified `VRTouchpad` to the specified `VRTouchpadMode`. */
	SetTouchpadMode(pad: EnumInput<Enum.VRTouchpad>, mode: EnumInput<Enum.VRTouchpadMode>): void;
	/** Fired when navigation is requested from `VRService`. */
	readonly NavigationRequested: RBXScriptSignal<(cframe: CFrame, inputUserCFrame: Enum.UserCFrame) => void>;
	/** Fires if the `VRTouchpadMode` of a `VRTouchpad` is changed. */
	readonly TouchpadModeChanged: RBXScriptSignal<(pad: Enum.VRTouchpad, mode: Enum.VRTouchpadMode) => void>;
	/** Fires when a `UserCFrame` is changed. */
	readonly UserCFrameChanged: RBXScriptSignal<(type: Enum.UserCFrame, value: CFrame) => void>;
	/** Fires when a `UserCFrame` is enabled or disabled. */
	readonly UserCFrameEnabled: RBXScriptSignal<(type: Enum.UserCFrame, enabled: boolean) => void>;
}
/** Base class of all "value instance" objects. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ValueBase) */
interface ValueBase extends Instance {
	readonly _nominal_ValueBase: unique symbol;
	Value: unknown;
}
/** A sorted list of time-value pairs that define a curve. Used to animate any type of value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ValueCurve) */
interface ValueCurve extends Instance {
	readonly _nominal_ValueCurve: unique symbol;
	/** Number of keys in the value curve. */
	readonly Length: number;
	/** Read-only value indicating the type held in this curve. */
	readonly ValueType: string;
	/** Returns a copy of a key at a given index. */
	GetKeyAtIndex(index: number): ValueCurveKey;
	/** Returns the index of the last and first key of a period of time. */
	GetKeyIndicesAtTime(time: number): [before: number, after: number];
	/** Returns a copy of all the keys in the ValueCurve as a Luau array of `ValueCurveKeys`. */
	GetKeys(): ValueCurveKey[];
	/** Samples the value curve at a given time passed as argument. */
	GetValueAtTime(time: number): unknown;
	/** Adds the key passed as an argument to this curve. If a key at the same time is found, it will be replaced. */
	InsertKey(key: ValueCurveKey): [added: boolean, index: number];
	/** Creates a key for the given value and inserts it at the given time. If a key at the same time is found, it will be replaced. */
	InsertKeyValue(time: number, value: unknown, interpolation: EnumInput<Enum.KeyInterpolationMode>): [added: boolean, index: number];
	/** Removes a given number of keys starting from a given index. */
	RemoveKeyAtIndex(startingIndex: number, count?: number): number;
	/** Resets this curve's keys using the `ValueCurveKey` array passed as an argument. */
	SetKeys(keys: readonly ValueCurveKey[]): number;
}
/** Represents a 3D vector curve, grouping three `FloatCurve` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Vector3Curve) */
interface Vector3Curve extends Instance {
	readonly _nominal_Vector3Curve: unique symbol;
	/** Returns the three `FloatCurves` (X, Y, Z) at the passed time argument. */
	GetValueAtTime(time: number): [x: number | undefined, y: number | undefined, z: number | undefined];
	/** Returns the `FloatCurve` controlling the X channel (the first child instance of type `FloatCurve` named `X`). */
	X(): FloatCurve;
	/** Returns the `FloatCurve` controlling the Y channel (the first child instance of type `FloatCurve` named `Y`). */
	Y(): FloatCurve;
	/** Returns the `FloatCurve` controlling the Z channel (the first child instance of type `FloatCurve` named `Z`). */
	Z(): FloatCurve;
}
/** A container object for a single Vector3 value. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Vector3Value) */
interface Vector3Value extends ValueBase {
	readonly _nominal_Vector3Value: unique symbol;
	/** The stored `Vector3`. */
	Value: Vector3;
	/** Fired whenever `Vector3Value.Value` is changed. */
	readonly Changed: RBXScriptSignal<(value: Vector3) => void>;
	/** @deprecated This deprecated event is a variant of `Vector3Value.Changed` which should be used instead. */
	readonly changed: RBXScriptSignal<(value: Vector3) => void>;
}
/** Applies constant force to an assembly. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VectorForce) */
interface VectorForce extends Constraint {
	readonly _nominal_VectorForce: unique symbol;
	/** Whether force is applied at the center of mass of the parent assembly. */
	ApplyAtCenterOfMass: boolean;
	/** The strength and direction of the force. */
	Force: Vector3;
	/** The `CFrame` in which the force is expressed. */
	RelativeTo: Enum.ActuatorRelativeTo;
}
/** An object responsible for translating a seated player's directional input into throttle and steering for a `VehicleSeat`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VehicleController) */
interface VehicleController extends Controller {
	readonly _nominal_VehicleController: unique symbol;
}
/** A seat object that can be used to control a vehicle. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VehicleSeat) */
interface VehicleSeat extends BasePart {
	readonly _nominal_VehicleSeat: unique symbol;
	/** Displays how many hinges are detected by the `VehicleSeat`. Useful for debugging vehicle designs. */
	readonly AreHingesDetected: number;
	/** Toggles whether the `VehicleSeat` is active or not. */
	Disabled: boolean;
	/** If `true`, a UI speed bar will be displayed on screen that tells you what speed the vehicle is moving at. */
	HeadsUpDisplay: boolean;
	/** The maximum speed that can be attained. */
	MaxSpeed: number;
	/** The `Humanoid` that is sitting in the seat. */
	readonly Occupant: Humanoid | undefined;
	/** The direction of movement, tied to left and right movement inputs. @deprecated This property is no longer replicated and has been deprecated in favor of `SteerFloat` which is a float variant and should be used instead. */
	Steer: number;
	/** The left-to-right movement float, tied to left and right movement inputs. */
	SteerFloat: number;
	/** The direction of throttle, tied to forward and backward movement inputs. @deprecated This property is not longer replicated and has been deprecated in favor of `ThrottleFloat` which is a float variant and should be used instead. */
	Throttle: number;
	/** The forward-to-reverse throttle float, tied to forward and backward movement inputs. */
	ThrottleFloat: number;
	/** How fast the vehicle will be able to attain `MaxSpeed`. */
	Torque: number;
	/** The speed at which the vehicle will turn. Higher numbers can cause problems and are not necessarily better. */
	TurnSpeed: number;
	/** Forces the character with the specified `Humanoid` to sit in the `VehicleSeat`. */
	Sit(humanoid: Instance): void;
}
/** A `Motor`-like `JointInstance` that forms its connection using a `MotorFeature` and a `Hole`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VelocityMotor) */
interface VelocityMotor extends JointInstance {
	readonly _nominal_VelocityMotor: unique symbol;
	/** Displays the angle that the motor is at in radians. */
	CurrentAngle: number;
	/** The desired angle to be reached. The motor will attempt to reach this angle. */
	DesiredAngle: number;
	/** The `Hole` linked to this VelocityMotor. */
	Hole: Hole | undefined;
	/** The maximum amount of velocity able to be reached. */
	MaxVelocity: number;
}
/** A child class of `Capture` for videos. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VideoCapture) */
interface VideoCapture extends Capture {
	readonly _nominal_VideoCapture: unique symbol;
	/** The length of the recorded video, in seconds. */
	readonly TimeLength: number;
}
/** Service that manages camera capture for features such as avatar facial-animation tracking. Requires `RobloxScript` security; not callable from experience scripts. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VideoCaptureService) */
interface VideoCaptureService extends Instance {
	readonly _nominal_VideoCaptureService: unique symbol;
}
/** A GUI object that displays video content from a connected `VideoPlayer`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VideoDisplay) */
interface VideoDisplay extends GuiObject {
	readonly _nominal_VideoDisplay: unique symbol;
	/** Selects the texture resampling mode for the `VideoDisplay`. */
	ResampleMode: Enum.ResamplerMode;
	/** Determines how a video will scale if displayed in a UI element whose aspect ratio differs from the source video. */
	ScaleType: Enum.ScaleType;
	/** Sets the tiling size of the `VideoDisplay`. */
	TileSize: UDim2;
	/** Determines how a rendered video will be colorized. */
	VideoColor3: Color3;
	/** The offset in pixels of the sub-area of a video to be displayed. */
	VideoRectOffset: Vector2;
	/** Determines the size in pixels of the sub-area of a video to be displayed. */
	VideoRectSize: Vector2;
	/** Determines the transparency of the rendered video. */
	VideoTransparency: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Fires when another instance is connected to or disconnected from the `VideoDisplay` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** A GUI object that renders a rectangle, like a `Frame` does, with a moving video image. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VideoFrame) */
interface VideoFrame extends GuiObject {
	readonly _nominal_VideoFrame: unique symbol;
	/** Indicates when the `VideoFrame.Video` has loaded from Roblox servers and is ready to play. */
	readonly IsLoaded: boolean;
	/** Sets whether or not the `VideoFrame.Video` repeats once it has finished when it is playing. */
	Looped: boolean;
	/** Internal-only. Caps the resolution the video is allowed to stream at, expressed as an `VideoSampleSize`. */
	MaximumResolution: Enum.VideoSampleSize;
	/** Indicates whether the `VideoFrame.Video` is currently playing. It can be set to start or pause playback. */
	Playing: boolean;
	/** Gets the original source resolution of the `VideoFrame.Video` file. */
	readonly Resolution: Vector2;
	/** The maximum distance, in studs, a listener can be from the video's part and still hear its audio. */
	RollOffMaxDistance: number;
	/** The minimum distance, in studs, at which the video's audio starts to attenuate. */
	RollOffMinDistance: number;
	/** Controls how the video's audio volume attenuates with distance. */
	RollOffMode: Enum.RollOffMode;
	/** Indicates the length of the `VideoFrame.Video` in seconds. */
	readonly TimeLength: number;
	/** Indicates the progress in seconds of the `VideoFrame.Video`. */
	TimePosition: number;
	/** The content ID of the video file a `VideoFrame` object is associated with. */
	Video: string;
	/** The video content a `VideoFrame` is associated with, as either an asset content ID (same value as `Video`) or a direct reference to a `VideoCapture` object for local screen recordings. */
	VideoContent: Content;
	/** Indicates how loud the `VideoFrame.Video` is currently playing back. */
	Volume: number;
	/** Sets `VideoFrame.Playing` to `false`, pausing playback if the `VideoFrame.Video` is playing. */
	Pause(): void;
	/** Sets `VideoFrame.Playing` to `true`, playing the `VideoFrame.Video` from the current `VideoFrame.TimePosition`. */
	Play(): void;
	/** Fires whenever the `VideoFrame.Video` loops. */
	readonly DidLoop: RBXScriptSignal<(video: string) => void>;
	/** Fires when the `VideoFrame.Video` has completed playback and stopped. */
	readonly Ended: RBXScriptSignal<(video: string) => void>;
	/** Fires when the `VideoFrame.Video` is loaded. */
	readonly Loaded: RBXScriptSignal<(video: string) => void>;
	/** This event fires whenever the `VideoFrame.Video` is paused using `VideoFrame:Pause()` or by setting `VideoFrame.Playing` to false. */
	readonly Paused: RBXScriptSignal<(video: string) => void>;
	/** Fires whenever the `VideoFrame.Video` is played using the `VideoFrame:Play()` function or by setting `VideoFrame.Playing` to true. */
	readonly Played: RBXScriptSignal<(video: string) => void>;
}
/** Used to play video assets. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VideoPlayer) */
interface VideoPlayer extends Instance {
	readonly _nominal_VideoPlayer: unique symbol;
	/** Indicates when the `VideoContent` has loaded and is ready to play. */
	readonly IsLoaded: boolean;
	/** Denotes whether this `VideoPlayer` is currently playing. */
	readonly IsPlaying: boolean;
	/** Controls whether this `VideoPlayer` loops. */
	Looping: boolean;
	/** Caps the resolution of decoded video frames for this `VideoPlayer`. */
	MaximumResolution: Enum.VideoSampleSize;
	/** Controls the speed at which the video is played. */
	PlaybackSpeed: number;
	/** Gets the original source resolution of the `VideoContent` file. */
	readonly Resolution: Vector2;
	/** Indicates the length of the `VideoContent` in seconds. */
	readonly TimeLength: number;
	/** Indicates the progress in seconds of the `VideoContent`. */
	TimePosition: number;
	/** The asset to be loaded into the `VideoPlayer`. */
	VideoContent: Content;
	/** Controls how loudly the audio track will be played. */
	Volume: number;
	/** Returns an array of `Wires` that are connected to the specified pin. */
	GetConnectedWires(pin: string): Wire[];
	/** Gets the list of pins that `Wire` can use in `Wire.TargetName` to connect to this instance via its `Wire.TargetInstance` property. */
	GetInputPins(): string[];
	/** Gets the list of pins that `Wire` can use in `Wire.SourceName` to connect to this instance via its `Wire.SourceInstance` property. */
	GetOutputPins(): string[];
	/** Loads the `VideoContent` before it is played. @yields */
	LoadAsync(): Enum.AssetFetchStatus;
	/** Pauses the `VideoPlayer` wherever its `TimePosition` is. */
	Pause(): void;
	/** Plays the `VideoPlayer` from wherever its `TimePosition` is. */
	Play(): void;
	/** Unloads the `VideoPlayer.VideoContent` to save resources. */
	Unload(): void;
	/** Fires when the `VideoContent` has completed playback and stopped. */
	readonly DidEnd: RBXScriptSignal<() => void>;
	/** Fires when the `VideoContent` loops. */
	readonly DidLoop: RBXScriptSignal<() => void>;
	/** Fires when the `VideoPlayer` fails to load or play its `VideoContent`. */
	readonly PlayFailed: RBXScriptSignal<(error: Enum.AssetFetchStatus) => void>;
	/** Fires when another instance is connected to or disconnected from the `VideoPlayer` via a `Wire`. */
	readonly WiringChanged: RBXScriptSignal<(connected: boolean, pin: string, wire: Wire, instance: Instance) => void>;
}
/** An object for sampling frames from video content. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VideoSampler) */
interface VideoSampler extends RBXObject {
	readonly _nominal_VideoSampler: unique symbol;
	/** The length of the `VideoContent` in seconds. */
	readonly TimeLength: number;
	/** The asset loaded into the `VideoSampler`. */
	readonly VideoContent: Content;
	/** Gets image frames at the specified timestamps. @yields */
	GetSamplesAtTimesAsync(times: readonly number[]): (VideoSample | undefined)[];
}
/** An internal service that offers no functionality to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VideoService) */
interface VideoService extends Instance {
	readonly _nominal_VideoService: unique symbol;
	/** Creates a `VideoSampler` that samples frames from the provided video content. @yields */
	CreateVideoSamplerAsync(content: Content, options: VideoSamplerOptions): VideoSampler;
}
/** A `Camera` that replicates and is saved as authored content, for use with `ViewportFrames` or as a ThumbnailCamera. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ViewportCamera) */
interface ViewportCamera extends Camera {
	readonly _nominal_ViewportCamera: unique symbol;
}
/** `GuiObject` that renders 3D objects inside its bounds. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/ViewportFrame) */
interface ViewportFrame extends GuiObject {
	readonly _nominal_ViewportFrame: unique symbol;
	/** The lighting hue applied to the area within the `ViewportFrame`. */
	Ambient: Color3;
	/** `Camera` that is used to render children objects. */
	CurrentCamera: Camera | undefined;
	/** Determines how the rendered viewport image will be colorized. */
	ImageColor3: Color3;
	/** Determines the transparency of the rendered viewport image. */
	ImageTransparency: number;
	/** The color of the emitted light. */
	LightColor: Color3;
	/** A `Vector3` representing the direction of the light source. */
	LightDirection: Vector3;
}
/** Simulates mouse, keyboard, pointer, and touch input as if it were performed by a real player. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VirtualInput) */
interface VirtualInput extends RBXObject {
	readonly _nominal_VirtualInput: unique symbol;
	/** The screen area that position arguments are measured from. */
	ScreenInsets: Enum.ScreenInsets;
	/** Injects a keyboard key press or release event. */
	SendKey(isPressed: boolean, keyCode: EnumInput<Enum.KeyCode>, isRepeatedKey?: boolean): void;
	/** Injects a mouse button press or release event at the specified screen position. */
	SendMouseButton(position: Vector2, button: EnumInput<Enum.UserInputType>, isDown: boolean, repeatCount?: number): void;
	/** Injects a relative mouse movement event. Only works while the player's cursor is locked. */
	SendMouseDelta(positionDelta: Vector2): void;
	/** Moves the virtual mouse cursor to the specified absolute screen position. */
	SendMousePosition(position: Vector2): void;
	/** Injects a scroll wheel, trackpad pan, or pinch gesture event at the specified screen position. */
	SendPointerAction(position: Vector2, pointerAction: VirtualInputPointerAction): void;
	/** Injects a text input event as if the specified string was typed on a keyboard. */
	SendTextInput(text: string): void;
	/** Queues one touch event for one finger, as a touch screen would. */
	SendTouch(touchId: number, state: EnumInput<Enum.UserInputState>, position: Vector2): void;
}
/** An internal service that offers no functionality to developers. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VirtualInputManager) */
interface VirtualInputManager extends Instance {
	readonly _nominal_VirtualInputManager: unique symbol;
}
/** VirtualUser is a service that allows you to record the inputs of a user, and then play it back to a limited extent. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VirtualUser) */
interface VirtualUser extends Instance {
	readonly _nominal_VirtualUser: unique symbol;
}
/** Service that schedules and runs viewability checks for immersive ad instances in a place. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VisibilityCheckDispatcher) */
interface VisibilityCheckDispatcher extends Instance {
	readonly _nominal_VisibilityCheckDispatcher: unique symbol;
}
/** The Visit service is a backend service used by Roblox. Its functions are not accessible to developers in any form. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Visit) */
interface Visit extends Instance {
	readonly _nominal_Visit: unique symbol;
}
/** VoiceChatService is responsible for voice chat's high-level functionality. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/VoiceChatService) */
interface VoiceChatService extends Instance {
	readonly _nominal_VoiceChatService: unique symbol;
	/** Determines which distance attenuation curve the default voice chat setup uses when `AudioDeviceInput` and `AudioEmitter` objects are generated. */
	DefaultDistanceAttenuation: Enum.VoiceChatDistanceAttenuationType;
	/** Controls whether each voice-eligible player can be heard as though they were speaking through their character. */
	EnableDefaultVoice: boolean;
	/** Controls whether voice chat is represented and controlled by `AudioDeviceInput` objects. */
	UseAudioApi: Enum.AudioApiRollout;
	/** Returns chat group IDs that indicate which players can voice chat together. @yields */
	GetChatGroupsAsync(players: readonly Instance[]): string[][];
	/** Returns whether or not the given user has voice enabled. @yields */
	IsVoiceEnabledForUserIdAsync(userId: User | number): boolean;
}
/** Maintains a streaming connection. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WebStreamClient) */
interface WebStreamClient extends RBXObject {
	readonly _nominal_WebStreamClient: unique symbol;
	/** The current `WebStreamClientState` of the client. */
	readonly ConnectionState: Enum.WebStreamClientState;
	/** Closes the client, aborting the ongoing request. */
	Close(): void;
	/** Enqueues data to be transmitted to the server over the streaming connection. */
	Send(data: string): void;
	/** Fires when the streaming connection is closed, either by the server or by a call to `WebStreamClient:Close()`. */
	readonly Closed: RBXScriptSignal<() => void>;
	/** Fires if an error is received while establishing the connection or during the connection lifetime. */
	readonly Error: RBXScriptSignal<(responseStatusCode: number, errorMessage: string) => void>;
	/** Fires each time a message is received from the server. */
	readonly MessageReceived: RBXScriptSignal<(message: string) => void>;
	/** Fires when the a connection is successfully established between the client and server, allowing for events to begin streaming. */
	readonly Opened: RBXScriptSignal<(responseStatusCode: number, headers: string) => void>;
}
/** A type of `BasePart` that has a wedge shape. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WedgePart) */
interface WedgePart extends FormFactorPart {
	readonly _nominal_WedgePart: unique symbol;
}
/** Holds two `BaseParts` together in a fixed relative position, regardless of whether they're touching. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Weld) */
interface Weld extends JointInstance {
	readonly _nominal_Weld: unique symbol;
}
/** Connects two `BaseParts` together such that their relative position and orientation remain the same. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WeldConstraint) */
interface WeldConstraint extends Instance {
	readonly _nominal_WeldConstraint: unique symbol;
	/** Indicates if the WeldConstraint is currently active in the world. */
	readonly Active: boolean;
	/** Toggles the constraint on and off. */
	Enabled: boolean;
	/** The first part connected by the constraint. */
	Part0: BasePart | undefined;
	/** The second part connected by the constraint. */
	Part1: BasePart | undefined;
}
/** Connects one or more `Instances` to form a processing graph of their streams. At the moment, only audio streams are supported, but this may expand in the future. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Wire) */
interface Wire extends Instance {
	readonly _nominal_Wire: unique symbol;
	/** Denotes whether the `Wire` is carrying a stream of data. */
	readonly Connected: boolean;
	/** The `Instance` producing a stream to be carried over the wire. */
	SourceInstance: Instance | undefined;
	/** The name of the pin on `SourceInstance` that is producing a stream. */
	SourceName: string;
	/** The `Instance` to receive a stream from `SourceInstance`. */
	TargetInstance: Instance | undefined;
	/** The name of the pin on `TargetInstance` that is receiving a stream. */
	TargetName: string;
}
/** Renders a wireframe adornment consisting of one or more lines onto a `BasePart` (including `Terrain`) or into the `Workspace`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WireframeHandleAdornment) */
interface WireframeHandleAdornment extends HandleAdornment {
	readonly _nominal_WireframeHandleAdornment: unique symbol;
	/** The XYZ scale of the wireframe adornment. */
	Scale: Vector3;
	/** Thickness of the wireframe adornment's lines in pixels. */
	Thickness: number;
	/** Adds a line to the wireframe adornment from a starting point to an ending point relative to the center of the `Adornee`. */
	AddLine(from: Vector3, to: Vector3): void;
	/** Adds one or more lines to the wireframe adornment using an array. */
	AddLines(points: readonly Vector3[]): void;
	/** Adds multiple line segments to the wireframe adornment in a sequence from point to point. */
	AddPath(points: readonly Vector3[], loop: boolean): void;
	/** Adds a text label to the wireframe adornment. */
	AddText(point: Vector3, text: string, size?: number): void;
	/** Instantly clears all lines and text in the wireframe adornment. */
	Clear(): void;
}
/** `Workspace` houses 3D objects which are rendered to the 3D world. Objects not descending from it will not be rendered or physically interact with the world. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/Workspace) */
interface Workspace extends WorldRoot {
	readonly _nominal_Workspace: unique symbol;
	/** The air density at ground level, used in the aerodynamic force model. */
	AirDensity: number;
	/** Controls the strength of turbulence present in the wind velocity field, affecting the aerodynamic force model. */
	AirTurbulenceIntensity: number;
	/** Determines whether assets created by other users can be sold in the game. */
	AllowThirdPartySales: boolean;
	/** Sets the server authority mode. */
	AuthorityMode: Enum.AuthorityMode;
	/** Specifies the animation throttling mode for the local client. */
	ClientAnimatorThrottling: Enum.ClientAnimatorThrottlingMode;
	/** The `Camera` object being used by the local player. */
	CurrentCamera: Camera | undefined;
	/** The amount of time, in seconds, that the game has been running. */
	DistributedGameTime: number;
	/** Controls whether parts that fall below `Workspace.FallenPartsDestroyHeight` are automatically destroyed. */
	FallHeightEnabled: boolean;
	/** Determines the height at which falling `BaseParts` and their ancestor `Models` are removed from `Workspace`. */
	FallenPartsDestroyHeight: number;
	/** Determines whether changes made from the client will replicate to the server or not. @deprecated This property is discontinued. */
	readonly FilteringEnabled: boolean;
	/** Specifies the global wind vector for animated terrain grass, dynamic clouds, and particles. */
	GlobalWind: Vector3;
	/** Determines the acceleration due to gravity applied to falling `BaseParts`. */
	Gravity: number;
	/** The world position at which new objects are placed when inserted from the toolbox. */
	InsertPoint: Vector3;
	/** Deprecated setting that configured the interpolation throttling mode; it no longer takes effect. @deprecated This property should not be used for new work. */
	readonly InterpolationThrottling: Enum.InterpolationThrottlingMode;
	/** Sets the Luau type checking mode for scripts in the experience. */
	LuauTypeCheckMode: Enum.LuauTypeCheckMode;
	/** Controls whether the experimental next generation physics solver is enabled. */
	NextGenerationPhysicsSolver: Enum.RolloutState;
	/** Controls whether the engine can make predictive streaming decisions. */
	PredictiveStreamingMode: Enum.PredictiveStreamingMode;
	/** Controls how often the server sends replicated state updates to clients. */
	ReplicationFrequency: Enum.ReplicationMode;
	/** Controls how much per-player bandwidth the server uses to replicate state. */
	ReplicationThroughput: Enum.ReplicationMode;
	/** Controls whether animation retargeting is enabled for character animations. */
	Retargeting: Enum.AnimatorRetargetingMode;
	/** Configures how the engine decides when to stream content away from players. */
	StreamOutBehavior: Enum.StreamOutBehavior;
	/** Whether content streaming is enabled for the place. */
	StreamingEnabled: boolean;
	/** Determines whether streaming integrity mode is active. */
	StreamingIntegrityMode: Enum.StreamingIntegrityMode;
	/** Minimum distance that content will be streamed to players with high priority. */
	StreamingMinRadius: number;
	/** Maximum distance that content will be streamed to players. */
	StreamingTargetRadius: number;
	/** A reference to the `Terrain` object parented to the `Workspace`. */
	readonly Terrain: Terrain;
	/** Returns the number of `BaseParts` that are deemed physically active, due to being recently under the influence of physics. */
	GetNumAwakeParts(): number;
	/** Returns an integer, between 0 and 100, representing the percentage of real time that physics simulation is currently being throttled to. */
	GetPhysicsThrottling(): number;
	/** Returns the number of frames per second that physics is currently being simulated at. */
	GetRealPhysicsFPS(): number;
	/** Returns the server's Unix time in seconds. */
	GetServerTimeNow(): number;
	/** Creates joints between the specified `Parts` and any touching parts depending on the parts' surfaces and the specified joint creation mode. */
	JoinToOutsiders(objects: readonly Instance[], jointType: EnumInput<Enum.JointCreationMode>): void;
	/** Returns `true` if the game has the PGS Physics solver enabled. */
	PGSIsEnabled(): boolean;
	/** Breaks all joints between the specified `BaseParts` and other `BaseParts`. */
	UnjoinFromOutsiders(objects: readonly Instance[]): void;
	/** Fires when persistent models have been sent to the specified player. */
	readonly PersistentLoaded: RBXScriptSignal<(player: Player) => void>;
}
/** Extends limited physics to its children. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WorldModel) */
interface WorldModel extends WorldRoot {
	readonly _nominal_WorldModel: unique symbol;
	/** Determines whether this `WorldModel` uses `Workspace` collision groups or its own independent collision groups for queries. */
	UseWorkspaceCollisionGroups: boolean;
}
/** Base class for handling physics simulation and 3D spatial queries. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WorldRoot) */
interface WorldRoot extends Model {
	readonly _nominal_WorldRoot: unique symbol;
	/** Returns true if any of the given `BasePart` are touching any other parts. */
	ArePartsTouchingOthers(partList: readonly Instance[], overlapIgnored?: number): boolean;
	/** Casts a block shape in a given direction and returns a `RaycastResult` if the shape hits a `BasePart` or `Terrain` cell. */
	Blockcast(cframe: CFrame, size: Vector3, direction: Vector3, params?: RaycastParams): RaycastResult | undefined;
	/** Moves an array of `BaseParts` to an array of `CFrames`. */
	BulkMoveTo(partList: readonly Instance[], cframeList: readonly CFrame[], eventMode?: EnumInput<Enum.BulkMoveMode>): void;
	/** Sets the collision status between two groups in this world. */
	CollisionGroupSetCollidable(name1: string, name2: string, collidable: boolean): void;
	/** Returns whether the two groups will collide in this world. */
	CollisionGroupsAreCollidable(name1: string, name2: string): boolean;
	/** Returns the first `BasePart` or `Terrain` cell intersecting with the given `Ray`. @deprecated This function has been deprecated. Use `WorldRoot:Raycast()` along with `RaycastParams` for new work. */
	FindPartOnRay(ray: Ray, ignoreDescendantsInstance?: Instance, terrainCellsAreCubes?: boolean, ignoreWater?: boolean): LuaTuple<[part: BasePart | undefined, position: Vector3, normal: Vector3, material: Enum.Material]>;
	/** Returns the first `BasePart` or `Terrain` cell intersecting with the given `Ray` that isn't in, nor is a descendant of an object in, the given ignore list. @deprecated This function has been deprecated. Use `WorldRoot:Raycast()` along with `RaycastParams` for new work. */
	FindPartOnRayWithIgnoreList(ray: Ray, ignoreDescendantsTable: readonly Instance[], terrainCellsAreCubes?: boolean, ignoreWater?: boolean): LuaTuple<[part: BasePart | undefined, position: Vector3, normal: Vector3, material: Enum.Material]>;
	/** Returns the first `BasePart` or `Terrain` cell intersecting with the given `Ray` that is in, or is a descendant of an object in, the given inclusion list. @deprecated This function has been deprecated. Use `WorldRoot:Raycast()` along with `RaycastParams` for new work. */
	FindPartOnRayWithWhitelist(ray: Ray, whitelistDescendantsTable: readonly Instance[], ignoreWater?: boolean): LuaTuple<[part: BasePart | undefined, position: Vector3, normal: Vector3, material: Enum.Material]>;
	/** Returns an array of `BaseParts` in the given `Region3`. @deprecated This function has been deprecated. Use `WorldRoot:GetPartBoundsInBox()` along with `OverlapParams` for new work. */
	FindPartsInRegion3(region: Region3, ignoreDescendantsInstance?: Instance, maxParts?: number): BasePart[];
	/** Returns an array of `BaseParts` in the given `Region3` that aren't in, or a descendant of an entry in, the given ignore list. @deprecated This function has been deprecated. Use `WorldRoot:GetPartBoundsInBox()` along with `OverlapParams` for new work. */
	FindPartsInRegion3WithIgnoreList(region: Region3, ignoreDescendantsTable: readonly Instance[], maxParts?: number): BasePart[];
	/** Returns an array of `BaseParts` in the given `Region3` that are in, or descendant of an entry in, the given inclusion list. @deprecated This function has been deprecated. Use `WorldRoot:GetPartBoundsInBox()` along with `OverlapParams` for new work. */
	FindPartsInRegion3WithWhiteList(region: Region3, whitelistDescendantsTable: readonly Instance[], maxParts?: number): BasePart[];
	/** Returns the maximum number of collision groups in this world. */
	GetMaxCollisionGroups(): number;
	/** Returns an array of parts whose bounding boxes overlap a given box. */
	GetPartBoundsInBox(cframe: CFrame, size: Vector3, overlapParams?: OverlapParams): BasePart[];
	/** Returns an array of parts whose bounding boxes overlap a given sphere. */
	GetPartBoundsInRadius(position: Vector3, radius: number, overlapParams?: OverlapParams): BasePart[];
	/** Returns an array of parts whose occupied space is shared with the given part. */
	GetPartsInPart(part: BasePart, overlapParams?: OverlapParams): BasePart[];
	/** Returns a table with info on all of this world's collision groups. */
	GetRegisteredCollisionGroups(): CollisionGroupInfo[];
	/** Checks if a collision group is registered in this world. */
	IsCollisionGroupRegistered(name: string): boolean;
	/** Returns a bool indicating whether there are no `BaseParts` within the given `Region3`. @deprecated This function has been deprecated. Use `WorldRoot:GetPartBoundsInBox()` along with `OverlapParams` for new work. */
	IsRegion3Empty(region: Region3, ignoreDescendentsInstance?: Instance): boolean;
	/** Returns a boolean indicating whether there are no `BaseParts` within the given `Region3`, ignoring any `BaseParts` that are descendants of the objects within the given ignore list. @deprecated This function has been deprecated. Use `WorldRoot:GetPartBoundsInBox()` along with `OverlapParams` for new work. */
	IsRegion3EmptyWithIgnoreList(region: Region3, ignoreDescendentsTable: readonly Instance[]): boolean;
	/** Casts a ray using an origin, direction, and optional `RaycastParams`, then returns a `RaycastResult` if an eligible object or terrain intersects the ray. */
	Raycast(origin: Vector3, direction: Vector3, raycastParams?: RaycastParams): RaycastResult | undefined;
	/** Registers a new collision group in this world with the given name. */
	RegisterCollisionGroup(name: string): void;
	/** Renames specified collision group in this world. */
	RenameCollisionGroup(from: string, to: string): void;
	/** Casts the shape of a given `BasePart` in a direction and returns a `RaycastResult` if the shape hits a `BasePart` or `Terrain` cell. */
	Shapecast(part: BasePart, direction: Vector3, params?: RaycastParams, cframeOverride?: CFrame, sizeOverride?: Vector3): RaycastResult | undefined;
	/** Casts a spherical shape in a given direction and returns a `RaycastResult` if the shape hits a `BasePart` or `Terrain` cell. */
	Spherecast(position: Vector3, radius: number, direction: Vector3, params?: RaycastParams): RaycastResult | undefined;
	/** Unregisters the collision group for the given name in this world. */
	UnregisterCollisionGroup(name: string): void;
	/** @deprecated This deprecated function is a variant of `WorldRoot:FindPartOnRay()` which should be used instead. */
	findPartOnRay(ray: Ray, ignoreDescendantsInstance?: Instance, terrainCellsAreCubes?: boolean, ignoreWater?: boolean): LuaTuple<[part: BasePart | undefined, position: Vector3, normal: Vector3, material: Enum.Material]>;
	/** @deprecated This deprecated function is a variant of `WorldRoot:FindPartsInRegion3()` which should be used instead. */
	findPartsInRegion3(region: Region3, ignoreDescendantsInstance?: Instance, maxParts?: number): BasePart[];
}
/** Allows for the real-time deformation of a `MeshPart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WrapDeformer) */
interface WrapDeformer extends BaseWrap {
	readonly _nominal_WrapDeformer: unique symbol;
	/** Returns an `EditableMesh` (currently unskinned) equivalent to the deformed parent mesh. @yields */
	CreateEditableMeshAsync(): EditableMesh | undefined;
	/** Returns a `CFrame` deformed comparably to the `MeshPart`. @yields */
	GetDeformedCFrameAsync(originalCFrame: CFrame): CFrame;
	/** Sets the cage mesh used to deform against a sibling `WrapTarget` cage mesh. */
	SetCageMeshContent(content: Content, cageOrigin?: CFrame): void;
}
/** The WrapLayer object defines a 3D accessory's inner and outer surfaces and other properties related to layering accessories. These surfaces, or the Inner Cage and Outer Cage, are similar to collision boxes, and describe the surfaces of which other 3D accessories can be placed without clipping or breaking. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WrapLayer) */
interface WrapLayer extends BaseWrap {
	readonly _nominal_WrapLayer: unique symbol;
	/** Determines whether this WrapLayer automatically transfers skinning data from the underlying body mesh to the clothing mesh. */
	AutoSkin: Enum.WrapLayerAutoSkin;
	/** `CFrame` is used to adjust a binding point for clothing item mesh. Could be used to move and rotate clothing items. This property is intended for fine-tuning only and it is heavily optional. */
	BindOffset: CFrame;
	/** Allows for disabling of the `WrapLayer` object as if it does not exist. */
	Enabled: boolean;
	/** A fitting map that, per vertex, allows the layer's fit to move and scale along the avatar root's X, Y, and Z axes independently, without rotating. */
	NonUniformScaleContent: Content;
	/** Controls the composition order for layered clothing. */
	Order: number;
	/** Controls how much underlying clothing items inflate the current clothing item. @deprecated */
	Puffiness: number;
	/** The reference mesh that defines the Inner Cage of the `WrapLayer`, stored as a `Content` value. */
	ReferenceMeshContent: Content;
	/** AssetID for reference mesh used to define Inner Cage of a 3D object. */
	ReferenceMeshId: string;
	/** Reference mesh offset relative to parent MeshPart (in the parent MeshPart space) */
	ReferenceOrigin: CFrame;
	/** Reference mesh offset relative to parent MeshPart (in the world space) */
	readonly ReferenceOriginWorld: CFrame;
	/** A fitting map that, per vertex, allows the layer's fit to move, rotate, and uniformly scale. */
	RotateUniformScaleContent: Content;
	/** Allows slight shrinking/expanding of the resulting render mesh, without affecting any other layers. @deprecated */
	readonly ShrinkFactor: number;
	/** Controls how strongly this layer's inner cage is held to the underlying body or clothing it wraps, versus being allowed to reshape to fit this layer. */
	TargetShaping: number;
	/** A fitting map that, per vertex, allows the layer's fit to move and uniformly scale, without rotating. */
	UniformScaleContent: Content;
}
/** The WrapTarget object defines a target. A target is the 3D body with only an outer surface, or an Outer Cage. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WrapTarget) */
interface WrapTarget extends BaseWrap {
	readonly _nominal_WrapTarget: unique symbol;
	/** Defines how much the body mesh can be compressed by clothing. @deprecated */
	Stiffness: number;
	/** Creates a new `EditableImage` in cage UV space from a texture in the parent `MeshPart`'s UV space. @yields */
	CreateTextureInCageSpaceAsync(texture: EditableImage, options?: CageTextureOptions): EditableImage | undefined;
	/** Creates a new `EditableImage` in the parent `MeshPart`'s UV space from a texture in cage UV space. @yields */
	CreateTextureInTargetSpaceAsync(texture: EditableImage, wrapTextureTransfer: WrapTextureTransfer): EditableImage | undefined;
}
/** `WrapTextureTransfer` allows a parent `Decal` to be wrapped around its parent `MeshPart` based on the cage of its `WrapTarget`. [Creator Hub](https://create.roblox.com/docs/reference/engine/classes/WrapTextureTransfer) */
interface WrapTextureTransfer extends Instance {
	readonly _nominal_WrapTextureTransfer: unique symbol;
	/** An optional reference mesh used for pruning and validating the target cage. */
	ReferenceCageMeshContent: Content;
	/** Determines the maximum bound of the UV space to include in the transfer. */
	UVMaxBound: Vector2;
	/** Determines the minimum bound of the UV space to include in the transfer. */
	UVMinBound: Vector2;
	/** Prepares and caches projection data for using this `WrapTextureTransfer` with projected `EditableImage` operations. @yields */
	PrepareProjectionMeshDataAsync(): void;
}
/** The services by name, for `game.GetService`. */
interface Services {
	AdService: AdService;
	AnalyticsService: AnalyticsService;
	AnimationClipProvider: AnimationClipProvider;
	AssetDeliveryProxy: AssetDeliveryProxy;
	AssetService: AssetService;
	AvatarCreationService: AvatarCreationService;
	AvatarEditorService: AvatarEditorService;
	BadgeService: BadgeService;
	BrowserService: BrowserService;
	CacheableContentProvider: CacheableContentProvider;
	CaptureService: CaptureService;
	ChangeHistoryService: ChangeHistoryService;
	Chat: Chat;
	ClusterPacketCache: ClusterPacketCache;
	CollectionService: CollectionService;
	CommerceService: CommerceService;
	ConfigService: ConfigService;
	ConfigureServerService: ConfigureServerService;
	ContentProvider: ContentProvider;
	ContextActionService: ContextActionService;
	ControllerService: ControllerService;
	CookiesService: CookiesService;
	CoreGui: CoreGui;
	CoreGuiConfiguration: CoreGuiConfiguration;
	CreatorStoreService: CreatorStoreService;
	DataStoreService: DataStoreService;
	Debris: Debris;
	DebugSettings: DebugSettings;
	DraftsService: DraftsService;
	DraggerService: DraggerService;
	EncodingService: EncodingService;
	ExperienceNotificationService: ExperienceNotificationService;
	FlagStandService: FlagStandService;
	FriendService: FriendService;
	GamePassService: GamePassService;
	GameSettings: GameSettings;
	GamepadService: GamepadService;
	GenerationService: GenerationService;
	Geometry: Geometry;
	GeometryService: GeometryService;
	GroupService: GroupService;
	GuiService: GuiService;
	GuidRegistryService: GuidRegistryService;
	HSRDataContentProvider: HSRDataContentProvider;
	HapticService: HapticService;
	HeapProfilerService: HeapProfilerService;
	HeightmapImporterService: HeightmapImporterService;
	Hopper: Hopper;
	HttpService: HttpService;
	ILegacyStudioBridge: ILegacyStudioBridge;
	IncrementalPatchBuilder: IncrementalPatchBuilder;
	InsertService: InsertService;
	InstanceFileSyncService: InstanceFileSyncService;
	IntegrityService: IntegrityService;
	JointsService: JointsService;
	KeyboardService: KeyboardService;
	KeyframeSequenceProvider: KeyframeSequenceProvider;
	Lighting: Lighting;
	LocalizationService: LocalizationService;
	LogService: LogService;
	LoginService: LoginService;
	LuaSettings: LuaSettings;
	LuaWebService: LuaWebService;
	MLService: MLService;
	MarketplaceService: MarketplaceService;
	MatchmakingService: MatchmakingService;
	MaterialService: MaterialService;
	MemoryStoreService: MemoryStoreService;
	MeshContentProvider: MeshContentProvider;
	MessagingService: MessagingService;
	ModerationService: ModerationService;
	MouseService: MouseService;
	NetworkClient: NetworkClient;
	NetworkServer: NetworkServer;
	NetworkSettings: NetworkSettings;
	OpenCloudService: OpenCloudService;
	PackageService: PackageService;
	PathfindingService: PathfindingService;
	PhysicsService: PhysicsService;
	PhysicsSettings: PhysicsSettings;
	PlaceSettings: PlaceSettings;
	PlayerViewService: PlayerViewService;
	Players: Players;
	PluginConnectionService: PluginConnectionService;
	PluginDebugService: PluginDebugService;
	PluginGuiService: PluginGuiService;
	PluginManagementService: PluginManagementService;
	PluginService: PluginService;
	PointsService: PointsService;
	PolicyService: PolicyService;
	ProcessInstancePhysicsService: ProcessInstancePhysicsService;
	ProximityPromptService: ProximityPromptService;
	PublishService: PublishService;
	RecommendationService: RecommendationService;
	ReflectionService: ReflectionService;
	RemoteCommandService: RemoteCommandService;
	RemoteDebuggerServer: RemoteDebuggerServer;
	RenderSettings: RenderSettings;
	ReplicatedFirst: ReplicatedFirst;
	ReplicatedStorage: ReplicatedStorage;
	RunService: RunService;
	SceneAnalysisService: SceneAnalysisService;
	ScriptContext: ScriptContext;
	ScriptDebuggerService: ScriptDebuggerService;
	ScriptEditorService: ScriptEditorService;
	ScriptProfilerService: ScriptProfilerService;
	ScriptService: ScriptService;
	Selection: Selection;
	SelectionHighlightManager: SelectionHighlightManager;
	SerializationService: SerializationService;
	ServerScriptService: ServerScriptService;
	ServerStorage: ServerStorage;
	SharedTableRegistry: SharedTableRegistry;
	SlimContentProvider: SlimContentProvider;
	SocialService: SocialService;
	SolidModelContentProvider: SolidModelContentProvider;
	SoundService: SoundService;
	SpawnerService: SpawnerService;
	StarterGui: StarterGui;
	StarterPack: StarterPack;
	StarterPlayer: StarterPlayer;
	Stats: Stats;
	StopWatchReporter: StopWatchReporter;
	Studio: Studio;
	StudioCaptureService: StudioCaptureService;
	StudioDeviceSimulatorService: StudioDeviceSimulatorService;
	StudioService: StudioService;
	StudioTestService: StudioTestService;
	TaskScheduler: TaskScheduler;
	Teams: Teams;
	TeleportService: TeleportService;
	TestService: TestService;
	TextBoxService: TextBoxService;
	TextChatService: TextChatService;
	TextService: TextService;
	TimerService: TimerService;
	TouchInputService: TouchInputService;
	TweenService: TweenService;
	UniqueIdLookupService: UniqueIdLookupService;
	UserGameSettings: UserGameSettings;
	UserInputService: UserInputService;
	UserService: UserService;
	VRService: VRService;
	VideoCaptureService: VideoCaptureService;
	VideoService: VideoService;
	VirtualInputManager: VirtualInputManager;
	VirtualUser: VirtualUser;
	VisibilityCheckDispatcher: VisibilityCheckDispatcher;
	Visit: Visit;
	VoiceChatService: VoiceChatService;
	Workspace: Workspace;
}
/** The classes that `new Instance` makes, by name. */
interface CreatableInstances {
	Accessory: Accessory;
	AccessoryDescription: AccessoryDescription;
	Accoutrement: Accoutrement;
	Actor: Actor;
	AdGui: AdGui;
	AdPortal: AdPortal;
	AdvancedDragger: AdvancedDragger;
	AirController: AirController;
	AlignOrientation: AlignOrientation;
	AlignPosition: AlignPosition;
	AngularVelocity: AngularVelocity;
	Animation: Animation;
	AnimationConstraint: AnimationConstraint;
	AnimationController: AnimationController;
	AnimationNodeDefinition: AnimationNodeDefinition;
	AnimationPlayer: AnimationPlayer;
	AnimationRigData: AnimationRigData;
	AnimationValueNodeDefinition: AnimationValueNodeDefinition;
	AnimationValueOutputDefinition: AnimationValueOutputDefinition;
	Animator: Animator;
	ArcHandles: ArcHandles;
	Atmosphere: Atmosphere;
	AtmosphereSensor: AtmosphereSensor;
	Attachment: Attachment;
	AudioAnalyzer: AudioAnalyzer;
	AudioChannelMixer: AudioChannelMixer;
	AudioChannelSplitter: AudioChannelSplitter;
	AudioChorus: AudioChorus;
	AudioCompressor: AudioCompressor;
	AudioDeviceInput: AudioDeviceInput;
	AudioDeviceOutput: AudioDeviceOutput;
	AudioDistortion: AudioDistortion;
	AudioEcho: AudioEcho;
	AudioEmitter: AudioEmitter;
	AudioEqualizer: AudioEqualizer;
	AudioFader: AudioFader;
	AudioFilter: AudioFilter;
	AudioFlanger: AudioFlanger;
	AudioGate: AudioGate;
	AudioLimiter: AudioLimiter;
	AudioListener: AudioListener;
	AudioPitchShifter: AudioPitchShifter;
	AudioPlayer: AudioPlayer;
	AudioRecorder: AudioRecorder;
	AudioReverb: AudioReverb;
	AudioSearchParams: AudioSearchParams;
	AudioSpeechToText: AudioSpeechToText;
	AudioStreamReader: AudioStreamReader;
	AudioStreamWriter: AudioStreamWriter;
	AudioTextToSpeech: AudioTextToSpeech;
	AudioTremolo: AudioTremolo;
	AvatarAccessoryRules: AvatarAccessoryRules;
	AvatarAnimationRules: AvatarAnimationRules;
	AvatarBodyRules: AvatarBodyRules;
	AvatarClothingRules: AvatarClothingRules;
	AvatarCollisionRules: AvatarCollisionRules;
	AvatarRules: AvatarRules;
	Backpack: Backpack;
	BallSocketConstraint: BallSocketConstraint;
	Beam: Beam;
	BillboardGui: BillboardGui;
	BinaryStringValue: BinaryStringValue;
	BindableEvent: BindableEvent;
	BindableFunction: BindableFunction;
	BlockMesh: BlockMesh;
	BloomEffect: BloomEffect;
	BlurEffect: BlurEffect;
	BodyAngularVelocity: BodyAngularVelocity;
	BodyColors: BodyColors;
	BodyForce: BodyForce;
	BodyGyro: BodyGyro;
	BodyPartDescription: BodyPartDescription;
	BodyPosition: BodyPosition;
	BodyThrust: BodyThrust;
	BodyVelocity: BodyVelocity;
	Bone: Bone;
	BoolValue: BoolValue;
	BoxHandleAdornment: BoxHandleAdornment;
	BrickColorValue: BrickColorValue;
	BubbleChatMessageProperties: BubbleChatMessageProperties;
	BuoyancySensor: BuoyancySensor;
	CFrameValue: CFrameValue;
	Camera: Camera;
	CanvasGroup: CanvasGroup;
	CharacterMesh: CharacterMesh;
	ChorusSoundEffect: ChorusSoundEffect;
	ClickDetector: ClickDetector;
	ClimbController: ClimbController;
	Clouds: Clouds;
	Color3Value: Color3Value;
	ColorCorrectionEffect: ColorCorrectionEffect;
	ColorGradingEffect: ColorGradingEffect;
	CompositeValueCurve: CompositeValueCurve;
	CompressorSoundEffect: CompressorSoundEffect;
	ConeHandleAdornment: ConeHandleAdornment;
	Configuration: Configuration;
	ControllerManager: ControllerManager;
	ControllerPartSensor: ControllerPartSensor;
	CornerWedgePart: CornerWedgePart;
	CurveAnimation: CurveAnimation;
	CustomEvent: CustomEvent;
	CustomEventReceiver: CustomEventReceiver;
	CustomLog: CustomLog;
	CylinderHandleAdornment: CylinderHandleAdornment;
	CylinderMesh: CylinderMesh;
	CylindricalConstraint: CylindricalConstraint;
	DataStoreGetOptions: DataStoreGetOptions;
	DataStoreIncrementOptions: DataStoreIncrementOptions;
	DataStoreOptions: DataStoreOptions;
	DataStoreSetOptions: DataStoreSetOptions;
	Decal: Decal;
	DepthOfFieldEffect: DepthOfFieldEffect;
	Dialog: Dialog;
	DialogChoice: DialogChoice;
	DigitsRigDescription: DigitsRigDescription;
	DistortionSoundEffect: DistortionSoundEffect;
	DoubleConstrainedValue: DoubleConstrainedValue;
	DragDetector: DragDetector;
	Dragger: Dragger;
	EchoSoundEffect: EchoSoundEffect;
	EqualizerSoundEffect: EqualizerSoundEffect;
	EulerRotationCurve: EulerRotationCurve;
	ExperienceInviteOptions: ExperienceInviteOptions;
	Explosion: Explosion;
	FaceControls: FaceControls;
	FileMesh: FileMesh;
	Fire: Fire;
	Flag: Flag;
	FlagStand: FlagStand;
	FlangeSoundEffect: FlangeSoundEffect;
	FloatCurve: FloatCurve;
	FloorWire: FloorWire;
	FluidForceSensor: FluidForceSensor;
	Folder: Folder;
	ForceField: ForceField;
	Frame: Frame;
	FunctionalTest: FunctionalTest;
	GeneratedFolder: GeneratedFolder;
	GetTextBoundsParams: GetTextBoundsParams;
	Glue: Glue;
	GroundController: GroundController;
	GuiMain: GuiMain;
	Handles: Handles;
	HapticEffect: HapticEffect;
	Hat: Hat;
	HiddenSurfaceRemovalAsset: HiddenSurfaceRemovalAsset;
	Highlight: Highlight;
	HingeConstraint: HingeConstraint;
	Hint: Hint;
	Hole: Hole;
	HopperBin: HopperBin;
	Humanoid: Humanoid;
	HumanoidController: HumanoidController;
	HumanoidDescription: HumanoidDescription;
	HumanoidRigDescription: HumanoidRigDescription;
	IKControl: IKControl;
	ImageButton: ImageButton;
	ImageHandleAdornment: ImageHandleAdornment;
	ImageLabel: ImageLabel;
	InputAction: InputAction;
	InputActionLabel: InputActionLabel;
	InputBinding: InputBinding;
	InputContext: InputContext;
	IntConstrainedValue: IntConstrainedValue;
	IntValue: IntValue;
	IntersectOperation: IntersectOperation;
	Keyframe: Keyframe;
	KeyframeMarker: KeyframeMarker;
	KeyframeSequence: KeyframeSequence;
	LineForce: LineForce;
	LineHandleAdornment: LineHandleAdornment;
	LinearVelocity: LinearVelocity;
	LocalScript: LocalScript;
	LocalizationTable: LocalizationTable;
	MakeupDescription: MakeupDescription;
	ManualGlue: ManualGlue;
	ManualWeld: ManualWeld;
	MarkerCurve: MarkerCurve;
	MaterialVariant: MaterialVariant;
	MeshPart: MeshPart;
	Message: Message;
	Model: Model;
	ModuleScript: ModuleScript;
	Motor: Motor;
	Motor6D: Motor6D;
	MotorFeature: MotorFeature;
	NegateOperation: NegateOperation;
	NoCollisionConstraint: NoCollisionConstraint;
	NumberPose: NumberPose;
	NumberValue: NumberValue;
	ObjectValue: ObjectValue;
	Pants: Pants;
	Part: Part;
	PartOperation: PartOperation;
	PartOperationAsset: PartOperationAsset;
	ParticleEmitter: ParticleEmitter;
	ParticleEmitter2D: ParticleEmitter2D;
	Path2D: Path2D;
	PathfindingLink: PathfindingLink;
	PathfindingModifier: PathfindingModifier;
	PitchShiftSoundEffect: PitchShiftSoundEffect;
	Plane: Plane;
	PlaneConstraint: PlaneConstraint;
	Player: Player;
	PluginAction: PluginAction;
	PluginCapabilities: PluginCapabilities;
	PointLight: PointLight;
	Pose: Pose;
	PrismaticConstraint: PrismaticConstraint;
	ProceduralModel: ProceduralModel;
	ProximityPrompt: ProximityPrompt;
	PyramidHandleAdornment: PyramidHandleAdornment;
	RayValue: RayValue;
	ReflectionMetadata: ReflectionMetadata;
	ReflectionMetadataCallbacks: ReflectionMetadataCallbacks;
	ReflectionMetadataClass: ReflectionMetadataClass;
	ReflectionMetadataClasses: ReflectionMetadataClasses;
	ReflectionMetadataEnum: ReflectionMetadataEnum;
	ReflectionMetadataEnumItem: ReflectionMetadataEnumItem;
	ReflectionMetadataEnums: ReflectionMetadataEnums;
	ReflectionMetadataEvents: ReflectionMetadataEvents;
	ReflectionMetadataFunctions: ReflectionMetadataFunctions;
	ReflectionMetadataMember: ReflectionMetadataMember;
	ReflectionMetadataProperties: ReflectionMetadataProperties;
	ReflectionMetadataYieldFunctions: ReflectionMetadataYieldFunctions;
	RemoteEvent: RemoteEvent;
	RemoteFunction: RemoteFunction;
	ReverbSoundEffect: ReverbSoundEffect;
	RigidConstraint: RigidConstraint;
	RocketPropulsion: RocketPropulsion;
	RodConstraint: RodConstraint;
	RopeConstraint: RopeConstraint;
	Rotate: Rotate;
	RotateP: RotateP;
	RotateV: RotateV;
	RotationCurve: RotationCurve;
	ScreenGui: ScreenGui;
	Script: Script;
	ScrollingFrame: ScrollingFrame;
	Seat: Seat;
	SelectionBox: SelectionBox;
	SelectionPartLasso: SelectionPartLasso;
	SelectionPointLasso: SelectionPointLasso;
	SelectionSphere: SelectionSphere;
	Shirt: Shirt;
	ShirtGraphic: ShirtGraphic;
	SkateboardController: SkateboardController;
	SkateboardPlatform: SkateboardPlatform;
	Skin: Skin;
	Sky: Sky;
	Smoke: Smoke;
	Snap: Snap;
	Sound: Sound;
	SoundGroup: SoundGroup;
	Sparkles: Sparkles;
	SpawnLocation: SpawnLocation;
	SpecialMesh: SpecialMesh;
	SphereHandleAdornment: SphereHandleAdornment;
	SpotLight: SpotLight;
	SpringConstraint: SpringConstraint;
	StandalonePluginScripts: StandalonePluginScripts;
	StarterGear: StarterGear;
	StringValue: StringValue;
	StyleDerive: StyleDerive;
	StyleLink: StyleLink;
	StyleQuery: StyleQuery;
	StyleRule: StyleRule;
	StyleSheet: StyleSheet;
	SunRaysEffect: SunRaysEffect;
	SurfaceAppearance: SurfaceAppearance;
	SurfaceGui: SurfaceGui;
	SurfaceLight: SurfaceLight;
	SurfaceSelection: SurfaceSelection;
	SwimController: SwimController;
	Team: Team;
	TeleportOptions: TeleportOptions;
	TerrainDetail: TerrainDetail;
	TerrainRegion: TerrainRegion;
	TextBox: TextBox;
	TextButton: TextButton;
	TextChannel: TextChannel;
	TextChannelWindow: TextChannelWindow;
	TextChatCommand: TextChatCommand;
	TextChatMessageProperties: TextChatMessageProperties;
	TextGenerator: TextGenerator;
	TextLabel: TextLabel;
	Texture: Texture;
	Tool: Tool;
	Torque: Torque;
	TorsionSpringConstraint: TorsionSpringConstraint;
	Trail: Trail;
	TremoloSoundEffect: TremoloSoundEffect;
	TrussPart: TrussPart;
	Tween: Tween;
	UIAspectRatioConstraint: UIAspectRatioConstraint;
	UIBlur: UIBlur;
	UICorner: UICorner;
	UIDragDetector: UIDragDetector;
	UIFlexItem: UIFlexItem;
	UIGradient: UIGradient;
	UIGridLayout: UIGridLayout;
	UIListLayout: UIListLayout;
	UIPadding: UIPadding;
	UIPageLayout: UIPageLayout;
	UIScale: UIScale;
	UIShadow: UIShadow;
	UISizeConstraint: UISizeConstraint;
	UIStroke: UIStroke;
	UITableLayout: UITableLayout;
	UITextSizeConstraint: UITextSizeConstraint;
	UnionOperation: UnionOperation;
	UniversalConstraint: UniversalConstraint;
	UnreliableRemoteEvent: UnreliableRemoteEvent;
	ValueCurve: ValueCurve;
	Vector3Curve: Vector3Curve;
	Vector3Value: Vector3Value;
	VectorForce: VectorForce;
	VehicleController: VehicleController;
	VehicleSeat: VehicleSeat;
	VelocityMotor: VelocityMotor;
	VideoDisplay: VideoDisplay;
	VideoFrame: VideoFrame;
	VideoPlayer: VideoPlayer;
	ViewportCamera: ViewportCamera;
	ViewportFrame: ViewportFrame;
	WedgePart: WedgePart;
	Weld: Weld;
	WeldConstraint: WeldConstraint;
	Wire: Wire;
	WireframeHandleAdornment: WireframeHandleAdornment;
	WorldModel: WorldModel;
	WrapDeformer: WrapDeformer;
	WrapLayer: WrapLayer;
	WrapTarget: WrapTarget;
	WrapTextureTransfer: WrapTextureTransfer;
}
/** Every class of instances by name. */
interface Instances extends Services, CreatableInstances {
	AnimationClip: AnimationClip;
	AnimationTrack: AnimationTrack;
	AssetPatchSettings: AssetPatchSettings;
	AudioPages: AudioPages;
	BackpackItem: BackpackItem;
	BanHistoryPages: BanHistoryPages;
	BaseCoreGuiConfiguration: BaseCoreGuiConfiguration;
	BasePart: BasePart;
	BasePlayerGui: BasePlayerGui;
	BaseRemoteEvent: BaseRemoteEvent;
	BaseScript: BaseScript;
	BaseWrap: BaseWrap;
	BevelMesh: BevelMesh;
	BodyMover: BodyMover;
	BubbleChatConfiguration: BubbleChatConfiguration;
	CapturesPages: CapturesPages;
	CapturesViewConfiguration: CapturesViewConfiguration;
	CatalogPages: CatalogPages;
	ChannelTabsConfiguration: ChannelTabsConfiguration;
	CharacterAppearance: CharacterAppearance;
	ChatInputBarConfiguration: ChatInputBarConfiguration;
	ChatWindowConfiguration: ChatWindowConfiguration;
	ChatWindowMessageProperties: ChatWindowMessageProperties;
	ClientReplicator: ClientReplicator;
	Clothing: Clothing;
	Constraint: Constraint;
	Controller: Controller;
	ControllerBase: ControllerBase;
	ControllerSensor: ControllerSensor;
	DataModel: DataModel;
	DataModelMesh: DataModelMesh;
	DataStore: DataStore;
	DataStoreInfo: DataStoreInfo;
	DataStoreKey: DataStoreKey;
	DataStoreKeyInfo: DataStoreKeyInfo;
	DataStoreKeyPages: DataStoreKeyPages;
	DataStoreListingPages: DataStoreListingPages;
	DataStoreObjectVersionInfo: DataStoreObjectVersionInfo;
	DataStorePages: DataStorePages;
	DataStoreVersionPages: DataStoreVersionPages;
	DockWidgetPluginGui: DockWidgetPluginGui;
	DynamicRotate: DynamicRotate;
	FaceInstance: FaceInstance;
	Feature: Feature;
	File: File;
	FormFactorPart: FormFactorPart;
	FriendPages: FriendPages;
	GenericSettings: GenericSettings;
	GlobalDataStore: GlobalDataStore;
	GlobalSettings: GlobalSettings;
	GuiBase: GuiBase;
	GuiBase2d: GuiBase2d;
	GuiBase3d: GuiBase3d;
	GuiButton: GuiButton;
	GuiLabel: GuiLabel;
	GuiObject: GuiObject;
	HandleAdornment: HandleAdornment;
	HandlesBase: HandlesBase;
	InputObject: InputObject;
	Instance: Instance;
	InstanceAdornment: InstanceAdornment;
	InventoryPages: InventoryPages;
	JointInstance: JointInstance;
	LayerCollector: LayerCollector;
	Light: Light;
	LuaSourceContainer: LuaSourceContainer;
	ManualSurfaceJointInstance: ManualSurfaceJointInstance;
	MemStorageConnection: MemStorageConnection;
	MemoryStoreHashMap: MemoryStoreHashMap;
	MemoryStoreHashMapPages: MemoryStoreHashMapPages;
	MemoryStoreQueue: MemoryStoreQueue;
	MemoryStoreSortedMap: MemoryStoreSortedMap;
	Mouse: Mouse;
	NetworkMarker: NetworkMarker;
	NetworkPeer: NetworkPeer;
	NetworkReplicator: NetworkReplicator;
	OpenCloudApiV1: OpenCloudApiV1;
	OrderedDataStore: OrderedDataStore;
	OutfitPages: OutfitPages;
	PVAdornment: PVAdornment;
	PVInstance: PVInstance;
	PackageLink: PackageLink;
	Pages: Pages;
	PartAdornment: PartAdornment;
	Path: Path;
	Platform: Platform;
	PlayerGui: PlayerGui;
	PlayerListConfiguration: PlayerListConfiguration;
	PlayerMouse: PlayerMouse;
	PlayerScripts: PlayerScripts;
	Plugin: Plugin;
	PluginDragEvent: PluginDragEvent;
	PluginGui: PluginGui;
	PluginManager: PluginManager;
	PluginManagerInterface: PluginManagerInterface;
	PluginMenu: PluginMenu;
	PluginMouse: PluginMouse;
	PluginToolbar: PluginToolbar;
	PluginToolbarButton: PluginToolbarButton;
	PoseBase: PoseBase;
	PostEffect: PostEffect;
	RecommendationPages: RecommendationPages;
	ReflectionMetadataItem: ReflectionMetadataItem;
	RunningAverageItemDouble: RunningAverageItemDouble;
	RunningAverageItemInt: RunningAverageItemInt;
	RunningAverageTimeIntervalItem: RunningAverageTimeIntervalItem;
	ScreenshotHud: ScreenshotHud;
	ScriptDocument: ScriptDocument;
	SelectionLasso: SelectionLasso;
	SelfViewConfiguration: SelfViewConfiguration;
	SensorBase: SensorBase;
	ServerReplicator: ServerReplicator;
	ServiceProvider: ServiceProvider;
	SlidingBallConstraint: SlidingBallConstraint;
	SoundEffect: SoundEffect;
	StandardPages: StandardPages;
	StarterCharacterScripts: StarterCharacterScripts;
	StarterPlayerScripts: StarterPlayerScripts;
	StatsItem: StatsItem;
	Status: Status;
	StudioScreenshotCapture: StudioScreenshotCapture;
	StudioTheme: StudioTheme;
	StyleBase: StyleBase;
	SurfaceGuiBase: SurfaceGuiBase;
	TeleportAsyncResult: TeleportAsyncResult;
	Terrain: Terrain;
	TextChatConfigurations: TextChatConfigurations;
	TextChatMessage: TextChatMessage;
	TextFilterResult: TextFilterResult;
	TextFilterTranslatedResult: TextFilterTranslatedResult;
	TextSource: TextSource;
	TotalCountTimeIntervalItem: TotalCountTimeIntervalItem;
	TouchTransmitter: TouchTransmitter;
	Translator: Translator;
	TriangleMeshPart: TriangleMeshPart;
	TweenBase: TweenBase;
	UIBase: UIBase;
	UIComponent: UIComponent;
	UIConstraint: UIConstraint;
	UIGridStyleLayout: UIGridStyleLayout;
	UILayout: UILayout;
	UserSettings: UserSettings;
	ValueBase: ValueBase;
	WorldRoot: WorldRoot;
}
/** Every class by name, also those whose values are no instances. */
interface Objects extends Instances {
	Capture: Capture;
	ConfigSnapshot: ConfigSnapshot;
	EditableImage: EditableImage;
	EditableMesh: EditableMesh;
	Logger: Logger;
	MLSession: MLSession;
	Object: RBXObject;
	PluginConnection: PluginConnection;
	ScreenshotCapture: ScreenshotCapture;
	TestCase: TestCase;
	TestExecutionContext: TestExecutionContext;
	TestFailure: TestFailure;
	TestResult: TestResult;
	TestRunResult: TestRunResult;
	TestSuite: TestSuite;
	VideoCapture: VideoCapture;
	VideoSampler: VideoSampler;
	VirtualInput: VirtualInput;
	WebStreamClient: WebStreamClient;
}
