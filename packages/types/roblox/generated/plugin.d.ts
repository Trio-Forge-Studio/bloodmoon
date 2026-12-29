// Written by packages/types/write.mjs: do not edit it. What the reference leaves open is said in packages/types/known/.
// From the engine reference of Roblox (https://github.com/Roblox/creator-docs, 544668251d73, Studio 0.751.0.7511605), (c) Roblox Corporation,
// under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changed by us: turned into TypeScript, descriptions cut
// short, types made more exact. Roblox has no part in this file.
/// <reference path="../index.d.ts" />
interface AnimationClipProvider {
	/** Returns a `AnimationClip` from a given asset URL. @deprecated This function is deprecated and can lead to the game freezing until the animation is loaded. Developers are recommended to use `GetAnimationClipAsync` instead. */
	GetAnimationClip(assetId: string): AnimationClip;
	/** Returns a `AnimationClip` from the supplied assetId. @deprecated This function is deprecated and can lead to the game freezing until the animation is loaded. Developers are recommended to use `GetAnimationClipAsync` instead. */
	GetAnimationClipById(assetId: number, useCache: boolean): AnimationClip;
}
interface ChangeHistoryService {
	/** Communicates to Studio that the identified recording is finished and to take the final operation to complete the recording. */
	FinishRecording(identifier: string, operation: EnumInput<Enum.FinishRecordingOperation>, finalOptions?: object): void;
	/** Returns whether there is an action available to redo and, if so, the name of that action. */
	GetCanRedo(): LuaTuple<[canRedo: boolean, name: string | undefined]>;
	/** Returns whether there is an action available to undo and, if so, the name of that action. */
	GetCanUndo(): LuaTuple<[canUndo: boolean, name: string | undefined]>;
	/** Returns whether the plugin currently has a recording in progress, optionally checking for a specific recording identifier. */
	IsRecordingInProgress(identifier?: string): boolean;
	/** Re-executes the most recently undone action, advancing forward through the undo/redo history. */
	Redo(): void;
	/** Clears the undo/redo history by collapsing it into a single base waypoint. */
	ResetWaypoints(): void;
	/** Sets whether or not the ChangeHistoryService is enabled. */
	SetEnabled(state: boolean): void;
	/** Sets a new waypoint which can be used as an undo or redo point. */
	SetWaypoint(name: string): void;
	/** Begins tracking changes made to the data model into a recording. */
	TryBeginRecording(name: string, displayName?: string): string | undefined;
	/** Reverts the most recent action, stepping backward through the undo/redo history. */
	Undo(): void;
	/** Fired when the user completes an action. Parameters come from `TryBeginRecording()` and `FinishRecording()`. */
	readonly OnRecordingFinished: RBXScriptSignal<(name: string, displayName: string | undefined, identifier: string | undefined, operation: Enum.FinishRecordingOperation, finalOptions: object | undefined) => void>;
	/** Fired when the user begins an action. Parameters come from `TryBeginRecording()`. */
	readonly OnRecordingStarted: RBXScriptSignal<(name: string, displayName: string | undefined) => void>;
	/** Fires after an action is redone, reporting the name of the action that was replayed. */
	readonly OnRedo: RBXScriptSignal<(waypoint: string) => void>;
	/** Fires after an action is undone, reporting the name of the action that was reverted. */
	readonly OnUndo: RBXScriptSignal<(waypoint: string) => void>;
}
interface DataModel {
	/** Returns a table containing basic information about the jobs performed by the task scheduler. */
	GetJobsInfo(): (SchedulerJobInfo | SchedulerJobTitles)[];
	/** Returns an array of `Instances` associated with the given content URL. @deprecated This item is deprecated. Do not use it for new work. */
	GetObjects(url: string): Instance[];
	/** Sets the `DataModel.PlaceId` of the current game instance. */
	SetPlaceId(placeId: number): void;
	/** Sets the `DataModel.GameId` of the current game instance to the given `universeId`. */
	SetUniverseId(universeId: number): void;
}
interface DebugSettings {
	/** Describes whether a `DataModel` is actively in memory, as an integer (where 1 = true, and 0 = false). */
	readonly DataModel: number;
	/** The number of instances active in the simulation. */
	readonly InstanceCount: number;
	/** Whether or not a stacktrace is displayed in the output for an error. */
	IsScriptStackTracingEnabled: boolean;
	/** Returns the number of internal DataModel jobs actively being processed. */
	readonly JobCount: number;
	/** The number of players currently in the active game-instance. */
	readonly PlayerCount: number;
	/** Whether or not sound warnings should be reported. */
	ReportSoundWarnings: boolean;
	/** The current client version of Roblox. Can also be retrieved by using the version() function. */
	readonly RobloxVersion: string;
	/** Sets the internal sampling method used to measure elapsed time with consistency across platforms. */
	TickCountPreciseOverride: Enum.TickCountSampleMethod;
}
interface File {
	/** The size of the file on disk, in bytes. */
	readonly Size: number;
	/** Reads the contents of the `File` as a string. */
	GetBinaryContents(): string;
	/** Gets a `rbxtemp://` asset ID for this `File`. */
	GetTemporaryId(): string;
}
interface GameSettings {
	/** @deprecated This property is deprecated. Do not use it for new work. */
	VideoCaptureEnabled: boolean;
}
interface HeapProfilerService {
	/** Yields until the Luau heap profile of the specified player's client is available, then returns it as a JSON string. @yields */
	ClientRequestDataAsync(player: Player): string;
	/** Yields until the server's Luau heap profile is available, then returns it as a JSON string. @yields */
	ServerRequestDataAsync(): string;
	/** Fires on the requesting machine with the compressed Luau heap profile produced for an earlier request. */
	readonly OnNewData: RBXScriptSignal<(player: Player | undefined, jsonString: buffer, id: number, compressedLength: number, uncompressedLength: number) => void>;
}
interface Instance {
	/** A deprecated property that used to protect `CoreGui` objects. @deprecated This property is deprecated and does not do anything. */
	RobloxLocked: boolean;
	/** Returns a coded string of the debug ID used internally by Roblox. */
	GetDebugId(scopeLength?: number): string;
}
interface InstanceFileSyncService {
	/** Returns an array of all instances currently involved in file synchronization. */
	GetAllInstances(): Instance[];
	/** Returns the synchronization status of a specific instance. */
	GetStatus(instance: Instance): Enum.InstanceFileSyncStatus;
	/** Returns the instance corresponding to a given file path. */
	GetSyncedInstance(filePath: string): Instance | undefined;
	/** Fires when the synchronization status of an instance changes. */
	readonly StatusChanged: RBXScriptSignal<(instance: Instance, status: Enum.InstanceFileSyncStatus) => void>;
}
interface KeyframeSequence {
	/** Contains the hip height of the `Humanoid` of the model that was used to author this `KeyframeSequence`. */
	AuthoredHipHeight: number;
}
interface KeyframeSequenceProvider {
	/** Returns a `KeyframeSequence` from a given asset URL. @deprecated This function is deprecated and can lead to the game freezing until the animation is loaded. Developers are recommended to use `KeyframeSequenceProvider:GetKeyframeSequenceAsync()` instead. */
	GetKeyframeSequence(assetId: string): KeyframeSequence;
	/** Returns a `KeyframeSequence` from the supplied assetId. @deprecated This function is deprecated and can lead to the game freezing until the animation is loaded. Developers are recommended to use `KeyframeSequenceProvider:GetKeyframeSequenceAsync()` instead. */
	GetKeyframeSequenceById(assetId: number, useCache: boolean): KeyframeSequence;
}
interface MaterialVariant {
	/** Determines the color of the surface. */
	ColorMap: string;
	/** Determines the color of the surface. Only supports asset URIs as textures. */
	ColorMapContent: Content;
	/** Determines the emissivity across the surface. */
	EmissiveMaskContent: Content;
	/** Determines which parts of the surface are metal and are non-metal. */
	MetalnessMap: string;
	/** Determines which parts of the surface are metal and are non-metal. Only supports asset URIs as textures. */
	MetalnessMapContent: Content;
	/** Modifies the lighting of the surface by adding bumps, dents, cracks, and curves without adding more polygons. */
	NormalMap: string;
	/** Modifies the lighting of the surface by adding bumps, dents, cracks, and curves without adding more polygons. Only supports asset URIs as textures. */
	NormalMapContent: Content;
	/** Determines the apparent roughness across the surface. */
	RoughnessMap: string;
	/** Determines the apparent roughness across the surface. Only supports asset URIs as textures. */
	RoughnessMapContent: Content;
}
interface MemStorageConnection {
	/** Ends the binding so its callback no longer runs when the associated memory-storage key changes. */
	Disconnect(): void;
}
interface NetworkPeer {
	/** Sets the maximum outgoing bandwidth that Roblox can use. */
	SetOutgoingKBPSLimit(limit: number): void;
}
interface NetworkSettings {
	/** The total device memory, in MiB, that the client emulates when testing under a simulated device. */
	EmulatedTotalMemoryInMB: number;
	/** Describes how much free memory is available, in MiBs. */
	readonly FreeMemoryMBytes: number;
	/** Adds jitter to playtest connections in the server-to-client direction. */
	InboundNetworkJitterMs: number;
	/** Sets the probability that packets on playtest connections from server to client are dropped. */
	InboundNetworkLossPercent: number;
	/** Adds latency to playtest connections in the server-to-client direction. */
	InboundNetworkMinDelayMs: number;
	/** Adds jitter to playtest connections in the client-to-server direction. */
	OutboundNetworkJitterMs: number;
	/** Sets the probability that packets on playtest connections from client to server are dropped. */
	OutboundNetworkLossPercent: number;
	/** Adds latency to playtest connections in the client-to-server direction. */
	OutboundNetworkMinDelayMs: number;
}
interface PhysicsSettings {
	/** When set to true, physically simulated objects will stop being simulated if they have little to no motion for a set period of time. */
	AllowSleep: boolean;
	/** When set to true, parts that are `BasePart.Anchored` will show a gray surface outline on the surface of the part's bounding box that is currently facing the ground. */
	AreAnchorsShown: boolean;
	/** When set to true, each physics assembly is assigned a unique color and the `Part` associated with the assembly are outlined with the color. Parts that are attached together by `JointInstance` will share the same color. */
	AreAssembliesShown: boolean;
	/** When set to true, parts that are actively being physically simulated will have a red outline. */
	AreAwakePartsHighlighted: boolean;
	/** When set to true, `Part` will be outlined with a specific color, depending on the state of its root simulation body. */
	AreBodyTypesShown: boolean;
	/** When set to true, each contact island will render `SelectionBox` adorns on the parts in contact islands, where each contact island is assigned a random color. */
	AreContactIslandsShown: boolean;
	/** When set to true, sphere adorns will be drawn at the contact points of each part where physics interactions are occurring. */
	AreContactPointsShown: boolean;
	/** When set to true, XYZ axes are rendered at the `BasePart.CFrame` of every part. */
	AreJointCoordinatesShown: boolean;
	/** When set to true, every individual mechanism of parts is given a unique color. */
	AreMechanismsShown: boolean;
	/** An ancient property that hasn't work correctly since late 2007. It's supposed to render an XYZ axis on the root part of a `Model`, but the axis rendering component doesn't work correctly. */
	AreModelCoordsShown: boolean;
	/** When set to true, parts that are not `BasePart.Anchored` will be highlighted. */
	AreNonAnchorsShown: boolean;
	/** When set to true, each player's character is outlined with a unique color, and each part that the player has network ownership over is outlined with the same color. */
	AreOwnersShown: boolean;
	/** An ancient property that hasn't worked correctly since late 2007. It's supposed to render a large XYZ axis in the center of each `BasePart`, but the axis rendering component doesn't work correctly. */
	ArePartCoordsShown: boolean;
	/** When set to true, a cylinder is drawn around each player's character, representing their `Player.SimulationRadius`. */
	AreRegionsShown: boolean;
	/** When set to true, shows terrain replication streaming regions. */
	AreTerrainReplicationRegionsShown: boolean;
	/** When set to true, parts that aren't aligned on the 1x1x1 grid will be outlined yellow. */
	AreUnalignedPartsShown: boolean;
	/** An ancient property that hasn't worked correctly since late 2007. It's supposed to render a large XYZ axis in the center of the world, but the axis rendering component doesn't work correctly. */
	AreWorldCoordsShown: boolean;
	/** When set to true, Roblox will fall back to using its legacy CSG solver when performing solid model operations. */
	DisableCSGv2: boolean;
	/** When set to true, disables CSGv3 for plugin solid modeling operations. */
	DisableCSGv3ForPlugins: boolean;
	/** When set to true, draws the swept volume and hit result of shapecast queries. */
	DrawShapecast: boolean;
	/** When set to true, forces the use of CSGv2 for solid modeling operations. */
	ForceCSGv2: boolean;
	/** When set to true, shows physics interpolation throttle information. */
	IsInterpolationThrottleShown: boolean;
	/** This property is supposed to show the `BasePart.ReceiveAge` of a part, but it does not work correctly. */
	IsReceiveAgeShown: boolean;
	/** When set to true, the joint connections of each part, and the states of their underlying primitive components are visualized as a spanning tree. */
	IsTreeShown: boolean;
	/** Controls the throttle rate of Roblox's physics engine. */
	PhysicsEnvironmentalThrottle: Enum.EnviromentalPhysicsThrottle;
	/** When set to true, the underlying collision geometry for `PartOperation` and `MeshPart` is rendered. */
	ShowDecompositionGeometry: boolean;
	/** If the `PhysicsSettings.PhysicsEnvironmentalThrottle` is set to `DefaultAuto`, this specifies the maximum time that the physics environmental throttle has to wait before it is allowed to automatically change. */
	ThrottleAdjustTime: number;
	/** If set to true, version 2 of Roblox's CSG solver will be used instead of version 1. */
	UseCSGv2: boolean;
}
interface Player {
	/** Sets the `AccountAge` of the player. */
	SetAccountAge(accountAge: number): void;
	/** Sets whether or not the player sees filtered chats, rather than normal chats. */
	SetSuperSafeChat(value: boolean): void;
}
interface Players {
	/** Makes the local player chat the given message. */
	Chat(message: string): void;
	/** Sets whether BubbleChat and ClassicChat are being used, and tells TeamChat and `Chat` what to do. */
	SetChatStyle(style?: EnumInput<Enum.ChatStyle>): void;
	/** Makes the local player chat the given message, which will only be viewable by users on the same team. */
	TeamChat(message: string): void;
}
interface Plugin {
	/** Sets the state of the calling plugin to activated. */
	Activate(exclusiveMouse: boolean): void;
	/** Creates a `DockWidgetPluginGui` given a `DockWidgetPluginGuiInfo`. @yields @deprecated This method has been superseded by `CreateDockWidgetPluginGuiAsync()`. */
	CreateDockWidgetPluginGui(pluginGuiId: string, dockWidgetPluginGuiInfo: DockWidgetPluginGuiInfo): DockWidgetPluginGui;
	/** Creates a `DockWidgetPluginGui` given a `DockWidgetPluginGuiInfo`. @yields */
	CreateDockWidgetPluginGuiAsync(pluginGuiId: string, dockWidgetPluginGuiInfo: DockWidgetPluginGuiInfo): DockWidgetPluginGui;
	/** Creates a `PluginAction` which represents a generic performable action in Studio with no directly‑associated `PluginToolbarButton`. */
	CreatePluginAction(actionId: string, text: string, statusTip: string, iconName?: string, allowBinding?: boolean): PluginAction;
	/** Creates a new plugin menu. */
	CreatePluginMenu(id: string, title?: string, icon?: string): PluginMenu;
	/** Creates a new `PluginToolbar` with the given name. */
	CreateToolbar(name: string): PluginToolbar;
	/** Deactivates the plugin. */
	Deactivate(): void;
	/** Returns the `JointCreationMode` the user has set in Studio's toolbar. */
	GetJoinMode(): Enum.JointCreationMode;
	/** Returns a `Mouse` that can be used while the plugin is active. */
	GetMouse(): PluginMouse;
	/** Returns the currently selected `RibbonTool`. */
	GetSelectedRibbonTool(): Enum.RibbonTool;
	/** Retrieves a previously stored value with the given key, or `nil` if the given key doesn't exist. */
	GetSetting(key: string): unknown;
	/** Returns the Studio user's userId if they're logged in, otherwise returns 0. @deprecated */
	GetStudioUserId(): number;
	/** Prompts the user to open a `.fbx` animation file that can be loaded onto the `rigModel`, then proceeds to insert the animation as a `KeyframeSequence` in the `Workspace`. @yields @deprecated */
	ImportFbxAnimation(rigModel: Instance, isR15?: boolean): KeyframeSequence;
	/** Prompts the user to open a `.fbx` animation file that can be loaded onto the `rigModel`, then proceeds to insert the animation as a `KeyframeSequence` in the `Workspace`. @yields */
	ImportFbxAnimationAsync(rigModel: Instance, isR15?: boolean): KeyframeSequence;
	/** Prompts the user to open a `.fbx` file, uploads the individual components of the model as meshes, and generates a character rig for use in animation, which is loaded into the `Workspace`. @yields @deprecated This method has been superseded by `ImportFbxRigAsync()`. */
	ImportFbxRig(isR15?: boolean): Model;
	/** Prompts the user to open a `.fbx` file, uploads the individual components of the model as meshes, and generates a character rig for use in animation, which is loaded into the `Workspace`. @yields */
	ImportFbxRigAsync(isR15?: boolean): Model;
	/** Intersects the given parts and returns the resulting `IntersectOperation`. */
	Intersect(objects: readonly Instance[]): IntersectOperation;
	/** Returns `true` if this plugin is currently active, after having been activated via the `Activate()` function. */
	IsActivated(): boolean;
	/** Returns `true` if this plugin is currently active with an exclusive mouse. */
	IsActivatedWithExclusiveMouse(): boolean;
	/** Negates the given parts and returns the resulting `NegateOperations`. */
	Negate(objects: readonly Instance[]): NegateOperation[];
	/** Used to open the given script instance in an editor window, in Roblox studio, at the given line. If no line is given as an argument it will default to 1. @deprecated This function is deprecated and should not be used in new work. Use `ScriptEditorService:OpenScriptDocumentAsync()` instead. */
	OpenScript(script: LuaSourceContainer, lineNumber?: number): void;
	/** Opens the context help window to the wiki page that `url` links to. */
	OpenWikiPage(url: string): void;
	/** Opens a window in Roblox Studio that prompts the user to select an existing `AssetType.Animation` asset. The `assetType` parameter must be `Animation`; other values are not supported and cause an error. @yields */
	PromptForExistingAssetId(assetType: string): number;
	/** Opens a window in Roblox Studio that prompts the user to select an existing `AssetType.Animation` asset. The `assetType` parameter must be `Animation`; other values are not supported and cause an error. @yields */
	PromptForExistingAssetIdAsync(assetType: string): number;
	/** Prompts the user to save their current selection with the specified file name. @yields @deprecated This method has been superseded by `PromptSaveSelectionAsync()`. */
	PromptSaveSelection(suggestedFileName?: string): boolean;
	/** Prompts the user to save their current selection with the specified file name. @yields */
	PromptSaveSelectionAsync(suggestedFileName?: string): boolean;
	/** Opens an upload window for the user's current selection. */
	SaveSelectedToRoblox(): void;
	/** Activates the specified Roblox Studio tool. */
	SelectRibbonTool(tool: EnumInput<Enum.RibbonTool>, position: UDim2): void;
	/** Separates the given `UnionOperations` and returns the resulting parts. */
	Separate(objects: readonly Instance[]): BasePart[];
	/** Stores a given value for later use under the given key. The value will persist even after Studio is closed. */
	SetSetting(key: string, value: unknown): void;
	/** Starts a drag action given a dictionary of parameters. */
	StartDrag(dragData: PluginDragData): void;
	/** Unions the given parts and returns the resulting `UnionOperation`. */
	Union(objects: readonly Instance[]): UnionOperation;
	/** Fired when the plugin is deactivated. */
	readonly Deactivation: RBXScriptSignal<() => void>;
	/** Fires immediately before the `Plugin` stops running. */
	readonly Unloading: RBXScriptSignal<() => void>;
}
interface PluginAction {
	/** Fires when the action is triggered. */
	readonly Triggered: RBXScriptSignal<() => void>;
}
interface PluginConnection {
	/** Whether this `PluginConnection` object is still connected. */
	readonly Connected: boolean;
	/** A unique ID for the target data model. */
	readonly TargetId: string;
	/** This `PluginConnectionTargetType` describes the relationship of the target data model to the current one. */
	readonly Type: Enum.PluginConnectionTargetType;
	/** Binds a callback to this `PluginConnection` to receive messages from `SendMessage()`. */
	BindToMessage(callback: (message: string | buffer) => void): RBXScriptConnection;
	/** Sends a payload to the remote data model. */
	SendMessage(message: string | buffer): void;
}
interface PluginConnectionService {
	/** Checks if the current data model context can ever have connections of a given type. */
	CanHaveConnectionType(type: EnumInput<Enum.PluginConnectionTargetType>): boolean;
	/** Returns a list of currently connected `PluginConnection` objects with the given connection type. */
	GetPluginConnectionsOfType(type: EnumInput<Enum.PluginConnectionTargetType>): PluginConnection[];
	/** Fires just after a new `PluginConnection` successfully connects. */
	readonly Connected: RBXScriptSignal<(conn: PluginConnection) => void>;
}
interface PluginGui {
	/** Returns the position of the mouse relative to the PluginGui. */
	GetRelativeMousePosition(): Vector2;
	/** Fires when the user releases their mouse when hovering over a PluginGui during a drag operation started by `Plugin:StartDrag()`. */
	readonly PluginDragDropped: RBXScriptSignal<(dragData: PluginDragData) => void>;
	/** Fires when the user's mouse enters a PluginGui during a drag operation started by `Plugin:StartDrag()`. */
	readonly PluginDragEntered: RBXScriptSignal<(dragData: PluginDragData) => void>;
	/** Fires when the user's mouse leaves a PluginGui during a drag operation started by `Plugin:StartDrag()`. */
	readonly PluginDragLeft: RBXScriptSignal<(dragData: PluginDragData) => void>;
	/** Fires when the user's mouse moves within a PluginGui during a drag operation started by `Plugin:StartDrag()`. */
	readonly PluginDragMoved: RBXScriptSignal<(dragData: PluginDragData) => void>;
	/** Fires when the user stops interacting with the window of the PluginGui. */
	readonly WindowFocusReleased: RBXScriptSignal<() => void>;
	/** Fires when the user begins interacting with the window of the PluginGui. */
	readonly WindowFocused: RBXScriptSignal<() => void>;
}
interface PluginManager {
	/** Creates a new `Plugin` object and returns it. @deprecated The steps to create a plugin have changed. To learn more, see `Plugin`. */
	CreatePlugin(): Plugin;
	/** Exports the place to an `.obj` file that is saved to the path chosen by the user in a file save dialogue. */
	ExportPlace(filePath: string): void;
	/** Exports the current `Selection` to an `.obj` file that is saved to the path chosen by the user in a file save dialogue. */
	ExportSelection(filePath: string): void;
}
interface PluginManagerInterface {
	/** Deprecated. Creates and returns a new `Plugin`; use `Plugin` instead. @deprecated The steps to create a plugin have changed. To learn more, see `Plugin`. */
	CreatePlugin(): Plugin;
	/** Exports the entire place to an `.obj` file saved to a path chosen by the user in a file save dialog. */
	ExportPlace(filePath: string): void;
	/** Exports the current `Selection` to an `.obj` file saved to a path chosen by the user in a file save dialog. */
	ExportSelection(filePath: string): void;
}
interface PluginMenu {
	/** Adds the given action to the menu. */
	AddAction(action: Instance): void;
	/** Adds the given menu as a separator. */
	AddMenu(menu: Instance): void;
	/** Creates a temporary action that is hidden from Studio's customize shortcuts window. */
	AddNewAction(actionId: string, text: string, icon?: string): PluginAction;
	/** Adds a separator between items in the menu. */
	AddSeparator(): void;
	/** Clears the menu. */
	Clear(): void;
	/** Shows the menu at the mouse cursor. Yields until either an item is selected or the menu is closed. @yields */
	ShowAsync(): PluginAction | undefined;
}
interface PluginMouse {
	/** Fired when Instances are being selected while the mouse is dragging. */
	readonly DragEnter: RBXScriptSignal<(instances: Instance[]) => void>;
}
interface PluginToolbar {
	/** Creates a `PluginToolbarButton` that allows the user to initiate a single, one-off action in Studio. */
	CreateButton(buttonId: string, tooltip: string, iconname: string, text?: string): PluginToolbarButton;
}
interface PluginToolbarButton {
	/** The content of the image used as the button's icon in the toolbar. Only supports asset URIs. */
	IconContent: Content;
	/** Sets the state of the plugin button. */
	SetActive(active: boolean): void;
	/** Fires when the user presses and releases their cursor on the button. */
	readonly Click: RBXScriptSignal<() => void>;
}
interface RenderSettings {
	/** Sets the starting quality level of the framerate manager. */
	AutoFRMLevel: number;
	/** Whether all scene updates will be given an unlimited budget, regardless of how computationally expensive it may be. */
	EagerBulkExecution: boolean;
	/** Sets the graphics quality level in Roblox Studio. */
	EditQualityLevel: Enum.QualityLevel;
	/** Toggles whether virtual reality (VR) mode is enabled. */
	"Enable VR Mode": boolean;
	/** Toggles the enabled state of the framerate manager. */
	EnableFRM: boolean;
	/** Sets whether materials should be generated per part, or per unique appearance in Roblox's exporter. */
	ExportMergeByMaterial: boolean;
	/** Specifies the behavior of the framerate manager. */
	FrameRateManager: Enum.FramerateManagerMode;
	/** The graphics API that Roblox will use on startup. */
	GraphicsMode: Enum.GraphicsMode;
	/** The size in bytes of the mesh cache. */
	MeshCacheSize: number;
	/** Studio only. Used to visually verify the quality of `MeshParts` at lower level of detail at close range. */
	MeshPartDetailLevel: Enum.MeshPartDetailLevel;
	/** Controls the quality level in Roblox Studio. */
	QualityLevel: Enum.QualityLevel;
	/** Whether Roblox Studio will automatically reload changes that are made to files in Roblox's `content` folder. */
	ReloadAssets: boolean;
	/** Whether a wireframe of polygons will be shown on all `PartOperation` objects. */
	RenderCSGTrianglesDebug: boolean;
	/** Whether bounding boxes are rendered around each individual rendered entity in the scene. */
	ShowBoundingBoxes: boolean;
	/** Studio only. Selects a debug rendering visualization overlay for the viewport. */
	ViewMode: Enum.ViewMode;
	/** Returns the maximum quality level. */
	GetMaxQualityLevel(): number;
}
interface RunService {
	/** Pauses the experience's simulation if it is running, suspending physics and scripts. */
	Pause(): void;
	/** Resets the current game to a waypoint set when `RunService:Run()` was called. @deprecated This item is deprecated and should not be used in new work. */
	Reset(): void;
	/** Runs the game's simulation, running physics and scripts. */
	Run(): void;
	/** Stops the experience's simulation if it is running. */
	Stop(): void;
}
interface ScriptContext {
	/** Limits how long a script is allowed to run without yielding. */
	SetTimeout(seconds: number): void;
}
interface ScriptDebuggerService {
	/** Adds a breakpoint to a script. If a breakpoint already exists on the same script and line, its data is replaced. */
	AddBreakpoint(scriptInstance: LuaSourceContainer, breakpoint: ScriptBreakpoint): ScriptBreakpointResult;
	/** Removes all breakpoints across all scripts. */
	ClearBreakpoints(): void;
	/** Evaluates a Luau expression in a stack frame's context. */
	Evaluate(expression: string, frameId?: number): ScriptEvaluateResult;
	/** Returns the root variables (locals, upvalues, globals) for a stack frame. */
	GetRootVariables(frameId: number): ScriptVariable[];
	/** Returns the call stack for a paused thread. */
	GetStackTrace(threadId: number, startFrame?: number): DebugStackTraceResult;
	/** Returns all paused Luau threads. */
	GetThreads(): ScriptDebugThread[];
	/** Drills into structured variables (tables, `Instances`). */
	GetVariables(variablesReference: number): ScriptVariable[];
	/** Requests the debugger to pause at the next safe point. */
	Pause(): void;
	/** Removes the breakpoint on the given script and line. */
	RemoveBreakpoint(scriptInstance: LuaSourceContainer, line: number): boolean;
	/** Controls when the debugger pauses on exceptions. */
	SetExceptionBreakMode(breakMode: EnumInput<Enum.DebugBreakModeType>): void;
	/** Fires when a previously paused thread resumes execution. */
	readonly Resumed: RBXScriptSignal<(threadIds: number[]) => void>;
	/** The primary callback for reacting to debugger pauses. Returns a resume action. */
	OnStopped: ((stopped: ScriptDebugStopped) => ScriptResumeAction | undefined) | undefined;
}
interface ScriptDocument {
	/** Adds reasons for the Script Editor UI to be read-only. Yields the current thread until the editor acknowledges the change. @yields */
	AddReadOnlyReasonsAsync(reasons: readonly string[]): void;
	/** Requests that the editor associated with this document close. Yields the current thread until the editor responds to the request. @yields */
	CloseAsync(): LuaTuple<[success: boolean, reason: string | undefined]>;
	/** Replaces the text in the specified range from (`startLine`, `startColumn`) to (`endLine`, `endColumn`) with newText. @yields */
	EditTextAsync(newText: string, startLine: number, startCharacter: number, endLine: number, endCharacter: number): LuaTuple<[success: boolean, reason: string | undefined]>;
	/** Asks the editor to set its cursor selection to the argument values. @yields */
	ForceSetSelectionAsync(cursorLine: number, cursorCharacter: number, anchorLine?: number, anchorCharacter?: number): LuaTuple<[success: boolean, reason: string | undefined]>;
	/** Returns the text of the specified line. When no argument is provided, returns the line of the current cursor position. */
	GetLine(lineIndex?: number): string;
	/** Returns the number of lines in the document. */
	GetLineCount(): number;
	/** Returns the reasons the Script Editor UI is currently read-only. */
	GetReadOnlyReasons(): string[];
	/** Returns the underlying `LuaSourceContainer` instance, if one exists, otherwise `nil`. */
	GetScript(): LuaSourceContainer | undefined;
	/** Gets the text selected in the editor, or an empty string if there is no selection. */
	GetSelectedText(): string;
	/** Returns the last known selection of the Script Editor in the format: `CursorLine, CursorChar, AnchorLine, AnchorChar`. If the Script Editor has no selection, `CursorLine == AnchorLine` and `CursorChar == AnchorChar`. */
	GetSelection(): LuaTuple<[cursorLine: number, cursorCharacter: number, anchorLine: number, anchorCharacter: number]>;
	/** Gets the larger of the cursor position and anchor. If the editor has no selection, they are the same value. */
	GetSelectionEnd(): LuaTuple<[line: number, character: number]>;
	/** Gets the smaller of the cursor position and anchor. If the editor has no selection, they are the same value. */
	GetSelectionStart(): LuaTuple<[line: number, character: number]>;
	/** Returns text from the open editor. */
	GetText(startLine?: number, startCharacter?: number, endLine?: number, endCharacter?: number): string;
	/** Returns the currently displayed line numbers in the editor change. */
	GetViewport(): LuaTuple<[startLine: number, endLine: number]>;
	/** Returns whether or not the editor has any text selected. */
	HasSelectedText(): boolean;
	/** Returns true if the `ScriptDocument` represents the Command bar. */
	IsCommandBar(): boolean;
	/** Returns true if the Script Editor UI is currently read-only. */
	IsReadOnly(): boolean;
	/** Applies a batch of text edits to the document as a single atomic operation. Yields the current thread until the editor responds. @yields */
	MultiEditTextAsync(edits: readonly ScriptTextEdit[]): LuaTuple<[success: boolean, reason: string | undefined]>;
	/** Removes reasons for the Script Editor UI to be read-only. Yields the current thread until the editor acknowledges the change. @yields */
	RemoveReadOnlyReasonsAsync(reasons: readonly string[]): void;
	/** Asks the editor to set its cursor selection to the argument values. @yields */
	RequestSetSelectionAsync(cursorLine: number, cursorCharacter: number, anchorLine?: number, anchorCharacter?: number): LuaTuple<[success: boolean, reason: string | undefined]>;
	/** Applies a batch of line-based text edits that appear in the editor as reviewable inline diffs, allowing users to accept or reject each change. @yields */
	ReviewableTextEditsAsync(changes: readonly { Text: string; StartLine: number; EndLine?: number }[]): LuaTuple<[success: boolean, reason: string | undefined]>;
	/** Fires when the ScriptDocument changes, including immediately after a text change. */
	readonly SelectionChanged: RBXScriptSignal<(positionLine: number, positionCharacter: number, anchorLine: number, anchorCharacter: number) => void>;
	/** Fires when the displayed line numbers in the editor change. */
	readonly ViewportChanged: RBXScriptSignal<(startLine: number, endLine: number) => void>;
}
interface ScriptEditorService {
	/** Removes a previously registered callback with the name `name`. */
	DeregisterAutocompleteCallback(name: string): void;
	/** Removes a previously registered callback with the name `name`. */
	DeregisterScriptAnalysisCallback(name: string): void;
	/** Returns the open `ScriptDocument` corresponding to the given `LuaSourceContainer`, or `nil` if the given script is not open. */
	FindScriptDocument(script: LuaSourceContainer): ScriptDocument | undefined;
	/** Returns the edit-time source for the given script. */
	GetEditorSource(script: LuaSourceContainer): string;
	/** Returns an array of the currently open script documents, including the command bar. */
	GetScriptDocuments(): ScriptDocument[];
	/** Requests that a Script Editor open the specified script. Returns (true, nil) if the request succeeds. Returns (false, string) if the request fails, with a string that describes the problem. @yields */
	OpenScriptDocumentAsync(script: LuaSourceContainer, options?: OpenScriptDocumentOptions): LuaTuple<[success: boolean, reason: string | undefined]>;
	/** Registers an autocomplete callback `callbackFunction` named `name` with priority `priority`. */
	RegisterAutocompleteCallback(name: string, priority: number, callbackFunction: (request: AutocompleteRequest, response: AutocompleteResponse) => AutocompleteResponse): void;
	/** Registers a Script Analysis callback `callbackFunction` named `name` with `priority`. */
	RegisterScriptAnalysisCallback(name: string, priority: number, callbackFunction: (request: ScriptAnalysisRequest) => ScriptAnalysisResponse): void;
	/** Generates new content from the old script and updates the script editor if it's open, or the `Script` instance if the script editor is closed. @yields */
	UpdateSourceAsync(script: LuaSourceContainer, callback: (oldContent: string) => string | undefined): void;
	/** Fires just after a `ScriptDocument` changes. */
	readonly TextDocumentDidChange: RBXScriptSignal<(document: ScriptDocument, changesArray: TextDocumentChange[]) => void>;
	/** Fires just before a `ScriptDocument` object is destroyed, which happens right after the script editor closes. */
	readonly TextDocumentDidClose: RBXScriptSignal<(oldDocument: ScriptDocument) => void>;
	/** Fires just after a `ScriptDocument` object is created and parented to the service, which happens right after the script editor opens. */
	readonly TextDocumentDidOpen: RBXScriptSignal<(newDocument: ScriptDocument) => void>;
}
interface ScriptProfilerService {
	/** Requests the current script profiling data from the specified player's client. */
	ClientRequestData(player: Player): void;
	/** Begins Luau script profiling for the specified player's client. */
	ClientStart(player: Player, frequency?: number): void;
	/** Stops Luau script profiling for the specified player's client. */
	ClientStop(player: Player): void;
	/** Parses a script-profiling JSON string into a structured Luau table. */
	DeserializeJSON(jsonString?: string): ScriptProfilerData | undefined;
	/** Requests the current script profiling data from the server. */
	ServerRequestData(): void;
	/** Begins Luau script profiling on the server. */
	ServerStart(frequency?: number): void;
	/** Stops Luau script profiling on the server. */
	ServerStop(): void;
	/** Fires when a new profiling data snapshot becomes available after a data request. */
	readonly OnNewData: RBXScriptSignal<(player: Player | undefined, jsonString: string) => void>;
}
interface Selection {
	/** Adds the given `Instances` to the current selection in Roblox Studio. */
	Add(instancesToAdd: readonly Instance[]): void;
	/** Returns an array of currently selected `Instances` in Roblox Studio. */
	Get(): Instance[];
	/** Removes the given `Instances` from the current selection in Roblox Studio. */
	Remove(instancesToRemove: readonly Instance[]): void;
	Remove(): void;
	/** Sets the currently selected objects in Roblox Studio to `Instances` in the given array. */
	Set(selection: readonly Instance[]): void;
}
interface SoundService {
	/** Opens the attenuation curve editor in Studio for the provided `AudioEmitter` or `AudioListener` instances. */
	OpenAttenuationCurveEditor(selectedCurveObjects: readonly Instance[]): void;
	/** Opens the directional curve editor in Studio for the provided `AudioEmitter` or `AudioListener` instances. */
	OpenDirectionalCurveEditor(selectedCurveObjects: readonly Instance[]): void;
}
interface StarterGui {
	/** Allows this service to process input like `PlayerGui` and `CoreGui` do. */
	ProcessUserInput: boolean;
}
interface StatsItem {
	/** Returns the StatsItem's value. */
	GetValue(): number;
	/** Returns the StatsItem's value as a formatted string. */
	GetValueString(): string;
}
interface Studio {
	/** Sets the color of TODO comments in the script editor. */
	"\"TODO\" Color": Color3;
	/** Sets the color of the `function` keyword in the script editor. */
	"\"function\" Color": Color3;
	/** Sets the color of the `local` keyword in the script editor. */
	"\"local\" Color": Color3;
	/** Sets the color of the `nil` keyword in the script editor. */
	"\"nil\" Color": Color3;
	/** Sets the color of the `self` keyword in the script editor. */
	"\"self\" Color": Color3;
	/** Sets the action Studio takes when stopping file sync. */
	ActionOnStopSync: Enum.ActionOnStopSync;
	/** Sets the color of active UI elements in Studio. */
	"Active Color": Color3;
	/** Sets the color of active UI elements when hovered in Studio. */
	"Active Hover Over Color": Color3;
	/** If set to true, Roblox Studio will attempt to transfer script changes that were made during a Play Solo session to the opened place. */
	"Always Save Script Changes": boolean;
	/** If set to true, the hover selection box that is shown when mousing over selectable objects in the `Workspace` will flash between `Hover Over Color` and `Select Color` based on the `Hover Animate Speed`. */
	"Animate Hover Over": boolean;
	/** Controls whether trailing whitespace is automatically removed from empty lines in the script editor. */
	"Auto Clean Empty Line": boolean;
	/** Controls whether the script editor automatically inserts a matching closing bracket. */
	"Auto Closing Brackets": boolean;
	/** Controls whether the script editor automatically inserts a matching closing quote. */
	"Auto Closing Quotes": boolean;
	/** Controls whether deleting an opening bracket or quote also removes its closing counterpart. */
	"Auto Delete Closing Brackets and Quotes": boolean;
	/** Sets the rule used to determine automatic indentation in the script editor. */
	"Auto Indent Rule": Enum.AutoIndentRule;
	/** Controls whether Studio automatically saves recovery files at a set interval. */
	"Auto-Recovery Enabled": boolean;
	/** Sets the interval in minutes at which Studio saves auto-recovery files. */
	"Auto-Recovery Interval (Minutes)": number;
	/** Specifies the background color of Roblox Studio's script editor. */
	"Background Color": Color3;
	/** Sets the scrolling mode of the `Advanced Objects` tab in Roblox Studio. */
	"Basic Objects Display Mode": Enum.ListDisplayMode;
	/** Sets the color of boolean literals in the script editor. */
	"Bool Color": Color3;
	/** Sets the color of brackets in the script editor. */
	"Bracket Color": Color3;
	/** Sets the color of built-in functions and keywords in the script editor. */
	"Built-in Function Color": Color3;
	/** Sets how many studs the camera will move forward or backwards when using the mouse wheel. */
	"Camera Mouse Wheel Speed": number;
	/** Sets the speed in studs/sec that the camera moves while holding down Shift with the movement keys. */
	"Camera Shift Speed": number;
	/** Sets the speed in studs/sec that the camera moves when movement keys are pressed. */
	"Camera Speed": number;
	/** Controls whether the camera zooms toward the mouse cursor position. */
	"Camera Zoom to Mouse Position": boolean;
	/** If set to true, the output will be automatically cleared when game sessions are switched. */
	"Clear Output On Start": boolean;
	/** Controls whether the command bar retains its input state between sessions. */
	CommandBarLocalState: boolean;
	/** Specifies the color of comments in Roblox Studio's script editor. */
	"Comment Color": Color3;
	/** Sets the color of the current line highlight in the script editor. */
	"Current Line Highlight Color": Color3;
	/** Sets the color of the current debugger line in the script editor. */
	"Debugger Current Line Color": Color3;
	/** Sets the color of debugger error lines in the script editor. */
	"Debugger Error Line Color": Color3;
	/** If set to true, deprecated objects will be shown in the Advanced Objects window, as well as the Object Browser. */
	DeprecatedObjectsShown: boolean;
	/** When set to true, the script editor and command bar will show an autocomplete menu while writing. */
	"Enable Autocomplete": boolean;
	/** Controls whether the CoreScript debugger is available in Studio. */
	"Enable CoreScript Debugger": boolean;
	/** Controls whether HTTP requests from plugins are sandboxed. */
	"Enable Http Sandboxing": boolean;
	/** Controls whether internal beta features are accessible in Studio. */
	"Enable Internal Beta Features": boolean;
	/** Controls whether internal developer features are accessible in Studio. */
	"Enable Internal Features": boolean;
	/** Controls whether opening a script creates a temporary tab that is replaced on the next open. */
	"Enable Temporary Tabs": boolean;
	/** Controls whether clicking a script in the Explorer opens it in a temporary tab. */
	"Enable Temporary Tabs In Explorer": boolean;
	/** Specifies the color of the wavy underline shown when malformed code is detected in the script editor. */
	"Error Color": Color3;
	/** Sets the highlight color of matches in the script editor's Find Selection operation (Ctrl+F). */
	"Find Selection Background Color": Color3;
	/** Specifies the font used in the script editor. */
	Font: QFont;
	/** Controls whether pasted code is automatically formatted in the script editor. */
	"Format On Paste": boolean;
	/** Controls whether code is automatically formatted as you type in the script editor. */
	"Format On Type": boolean;
	/** Sets the color of function names in the script editor. */
	"Function Name Color": Color3;
	/** Controls whether the current line is highlighted in the script editor. */
	"Highlight Current Line": boolean;
	/** Controls whether other occurrences of the word under the cursor are highlighted. */
	"Highlight Occurances": boolean;
	/** Sets the color of hint diagnostics in the script editor. */
	HintColor: Color3;
	/** Specifies how frequently the hover animation flashes when the mouse is hovering over a selectable object in the `Workspace`. */
	"Hover Animate Speed": Enum.HoverAnimateSpeed;
	/** Specifies the color that the hover selection box uses. */
	"Hover Over Color": Color3;
	/** Controls whether the script editor uses spaces instead of tabs for indentation. */
	"Indent Using Spaces": boolean;
	/** Sets the color of information diagnostics in the script editor. */
	InformationColor: Color3;
	/** Sets the text color of built-in Luau keywords. */
	"Keyword Color": Color3;
	/** Sets the thickness of the `Model.PrimaryPart` selection adornee. This value is constrained between 0 and 0.05. */
	"Line Thickness": number;
	/** Specifies whether or not the Lua Debugger feature is enabled. */
	LuaDebuggerEnabled: boolean;
	/** Controls whether the Lua debugger is enabled when Studio starts. */
	readonly LuaDebuggerEnabledAtStartup: boolean;
	/** Sets the color of Luau-specific keywords in the script editor. */
	"Luau Keyword Color": Color3;
	/** Sets the highlight color of double-clicked variables in the script editor. */
	"Matching Word Background Color": Color3;
	/** The maximum number of lines that can be displayed in the output. */
	"Maximum Output Lines": number;
	/** Sets the background color of menu items in Studio. */
	"Menu Item Background Color": Color3;
	/** Sets the color of method names in the script editor. */
	"Method Color": Color3;
	/** Specifies the color of numbers in Roblox Studio's script editor. */
	"Number Color": Color3;
	/** If set to true, audio being played will only be heard if the game window is being focused on. */
	"Only Play Audio from Window in Focus": boolean;
	/** Sets the text color of operator characters in the script editor. */
	"Operator Color": Color3;
	/** Specifies the font used by the output. */
	"Output Font": QFont;
	/** Sets the layout mode of the output. */
	"Output Layout Mode": Enum.OutputLayoutMode;
	/** Sets the highest permission level that APIs have to have in order to be shown in the Object Browser. See `PermissionLevelShown` for more info. */
	PermissionLevelShown: Enum.PermissionLevelShown;
	/** The directory where local plugins are stored. */
	PluginsDir: QDir;
	/** Sets the preferred font size in the script editor. */
	PreferredTextSize: Enum.PreferredTextSize;
	/** Sets the primary text color in Studio. */
	"Primary Text Color": Color3;
	/** Sets the color of property names in the script editor. */
	"Property Color": Color3;
	/** When set to true, Roblox Studio shortcuts will take priority over inputs being captured in the game window. */
	"Respect Studio shortcuts when game has focus": boolean;
	/** Sets the color of the column ruler in the script editor. */
	"Ruler Color": Color3;
	/** Sets the column positions at which vertical ruler lines are drawn in the script editor. */
	Rulers: string;
	/** Sets how Studio handles undo operations during runtime playback. */
	RuntimeUndoBehavior: Enum.RuntimeUndoBehavior;
	/** Sets the color preset applied to the script editor. */
	"Script Editor Color Preset": Enum.StudioScriptEditorColorPresets;
	/** Sets the background color of the script editor scrollbar in Studio. */
	"Script Editor Scrollbar Background Color": Color3;
	/** Sets the handle color of the script editor scrollbar in Studio. */
	"Script Editor Scrollbar Handle Color": Color3;
	/** The time (in seconds) a script can wait to be resumed before timing out. */
	ScriptTimeoutLength: number;
	/** Controls whether the script editor allows scrolling below the last line. */
	"Scroll Past Last Line": boolean;
	/** Sets the secondary text color in Studio. */
	"Secondary Text Color": Color3;
	/** The color of the selection box used with object selections in the `Workspace`. */
	"Select Color": Color3;
	/** Sets the color of the `Model.PrimaryPart` selection box. */
	"Select/Hover Color": Color3;
	/** Sets the background color of selected menu items in Studio. */
	"Selected Menu Item Background Color": Color3;
	/** Sets the color of selected text in Studio. */
	"Selected Text Color": Color3;
	/** Sets the background color of selected text in the script editor. */
	"Selection Background Color": Color3;
	/** Sets the text color of selected text in the script editor. */
	"Selection Color": Color3;
	/** Sets whether the pivot point is repositioned when parts are imported. */
	"Set Pivot of Imported Parts": boolean;
	/** If set to true, the `CoreGui` will be visible in the Explorer while the game is running. */
	"Show Core GUI in Explorer while Playing": boolean;
	/** If set to true, basic diagnostic information is shown in the bottom right. */
	"Show Diagnostics Bar": boolean;
	/** Controls whether FileSyncService is shown in the Explorer panel. */
	"Show FileSyncService": boolean;
	/** Controls whether hidden objects are visible in the Explorer panel. */
	"Show Hidden Objects in Explorer": boolean;
	/** If set to true, hovering over an object in the `Workspace` will show a selection box. */
	"Show Hover Over": boolean;
	/** When set to true, the navigation mesh used by the `PathfindingService` will be visualized. */
	"Show Navigation Mesh": boolean;
	/** When set to true, the `PluginGuiService` will be shown in Roblox Studio's explorer. */
	"Show Plugin GUI Service in Explorer": boolean;
	/** Controls whether whitespace characters are shown as visible glyphs in the script editor. */
	"Show Whitespace": boolean;
	/** Controls whether a plus button appears when hovering over items in the Explorer. */
	"Show plus button on hover in Explorer": boolean;
	/** Controls whether the cursor skips over a typed closing bracket or quote if one already exists. */
	"Skip Closing Brackets and Quotes": boolean;
	/** Specifies the color of strings in the script editor. */
	"String Color": Color3;
	/** Specifies how many spaces are used to represent a tab in the script editor. */
	"Tab Width": number;
	/** Specifies the color of normal text in the script editor. */
	"Text Color": Color3;
	/** If set to true, text in the script editor will be wrapped. */
	"Text Wrapping": boolean;
	/** Used to get/set current `theme` used by Studio. */
	Theme: StudioTheme;
	/** Sets the color of type annotations in the script editor. */
	TypeColor: Color3;
	/** Specifies the color scheme of Roblox Studio. @deprecated */
	readonly "UI Theme": Enum.UITheme;
	/** Specifies the color of the wavy underline shown when the script analyzer picks up a problem that should be addressed in the script editor. */
	"Warning Color": Color3;
	/** Sets the color of visible whitespace characters in the script editor. */
	"Whitespace Color": Color3;
	/** Returns a list of `themes` available in Studio. */
	GetAvailableThemes(): StudioTheme[];
	/** Event called when Studio's `theme` changes. */
	readonly ThemeChanged: RBXScriptSignal<() => void>;
}
interface StudioCaptureService {
	/** Returns whether a screenshot can currently be captured. */
	CanCaptureScreenshot(): boolean;
	/** Captures a screenshot of the active place according to the provided options. */
	CaptureScreenshot(screenshotOptions: StudioScreenshotOptions): StudioScreenshotCapture;
	/** Requests the user's permission for the plugin to capture screenshots from the Studio 3D view. @yields */
	RequestScreenshotPermissionAsync(): boolean;
}
interface StudioDeviceSimulatorService {
	/** Creates a custom device preset and returns its ID. @yields */
	CreateDeviceAsync(config: NewDeviceConfiguration): string;
	/** Returns the ID of the currently active device, or `"default"` if none is active. @yields */
	GetDeviceAsync(): string;
	/** Returns the configuration dictionary for the specified device. @yields */
	GetDeviceInfoAsync(deviceId: string): DeviceConfiguration;
	/** Returns an array of all available device IDs. @yields */
	GetDeviceListAsync(): string[];
	/** Returns the current simulated screen orientation. @yields */
	GetOrientationAsync(): Enum.ScreenOrientation;
	/** Returns the current simulated pixel density in DPI. @yields */
	GetPixelDensityAsync(): number;
	/** Returns the current simulated viewport resolution. @yields */
	GetResolutionAsync(): Vector2;
	/** Returns how the simulated resolution currently maps to the Studio viewport. @yields */
	GetScalingModeAsync(): Enum.DeviceSimulatorScalingMode;
	/** Removes a custom device from the catalog. @yields */
	RemoveDeviceAsync(deviceId: string): void;
	/** Activates the specified device or stops simulation if `"default"` is passed. @yields */
	SetDeviceAsync(deviceId: string): void;
	/** Sets the simulated screen orientation. @yields */
	SetOrientationAsync(orientation: EnumInput<Enum.ScreenOrientation>): void;
	/** Overrides the simulated pixel density in DPI for the current session. @yields */
	SetPixelDensityAsync(density: number): void;
	/** Overrides the simulated viewport resolution for the current session. @yields */
	SetResolutionAsync(width: number, height: number): void;
	/** Sets how the simulated resolution maps to the Studio viewport. @yields */
	SetScalingModeAsync(mode: EnumInput<Enum.DeviceSimulatorScalingMode>): void;
	/** Stops the active device simulation. @yields */
	StopSimulationAsync(): void;
	/** Updates the configuration of an existing custom device. @yields */
	UpdateDeviceAsync(deviceId: string, config: NewDeviceConfiguration): void;
	/** Fires when the active simulation state changes. */
	readonly ConfigurationChanged: RBXScriptSignal<() => void>;
}
interface StudioScreenshotCapture {
	/** The pixel format of the image data returned by `GetBuffer()`. */
	readonly BufferFormat: Enum.StudioCaptureScreenshotFormat;
	/** Reflects the current state of the capture as its image data is produced. */
	readonly BufferStatus: Enum.StudioCaptureBufferStatus;
	/** The size, in pixels, of the region available for capture from `Position` to the edge of the Studio view. */
	readonly OriginalSize: Vector2;
	/** The top-left corner, in pixels, of the captured region within the Studio view. */
	readonly Position: Vector2;
	/** The pixel dimensions of the captured image. */
	readonly Resolution: Vector2;
	/** Indicates which user-interface layers were included in the capture. */
	readonly UICaptureMode: Enum.UICaptureMode;
	/** Returns the captured image data as a buffer in the capture's pixel format. */
	GetBuffer(): buffer;
	/** Returns an array of error messages recorded during the capture. */
	GetErrors(): string[];
	/** Produces a new capture containing a resized copy of this capture's image. @yields */
	ScaleAsync(strategy: EnumInput<Enum.ResamplerMode>, newSize: Vector2): StudioScreenshotCapture;
}
interface StudioService {
	/** Provides a dictionary that allows the display of a class' Explorer window icon. */
	GetClassIcon(className: string): ClassIcon;
	/** Returns the Studio user's userId if they're logged in, otherwise returns 0. */
	GetUserId(): number;
	/** Prompts the current Studio user to select one file to add as a `File`. @yields @deprecated */
	PromptImportFile(fileTypeFilter?: readonly string[]): File | undefined;
	/** Prompts the current Studio user to select one file to add as a `File`. @yields */
	PromptImportFileAsync(fileTypeFilter?: readonly string[]): File | undefined;
	/** Prompts the current Studio user to select files to add as `Files`. @yields @deprecated */
	PromptImportFiles(fileTypeFilter?: readonly string[]): File[] | undefined;
	/** Prompts the current Studio user to select files to add as `Files`. @yields */
	PromptImportFilesAsync(fileTypeFilter?: readonly string[]): File[] | undefined;
}
interface StudioTestService {
	/** Plugin-facing. Indicates whether the session is the idle edit `DataModel` with no Studio test session running. */
	EditModeActive: boolean;
	/** Launches a multiplayer test session and yields until it completes. @yields */
	ExecuteMultiplayerTestAsync(numPlayers: number, args?: unknown): unknown;
	/** Starts a solo Test session and yields until it ends. @yields */
	ExecutePlayModeAsync(args?: unknown): unknown;
	/** Starts a Run test session and yields until it ends. @yields */
	ExecuteRunModeAsync(args?: unknown): unknown;
}
interface StudioTheme {
	/** Returns the color corresponding to the arguments provided. */
	GetColor(styleguideitem: EnumInput<Enum.StudioStyleGuideColor>, modifier?: EnumInput<Enum.StudioStyleGuideModifier>): Color3;
}
interface SurfaceAppearance {
	/** Determines the color and opacity of the surface. */
	ColorMap: string;
	/** Determines which parts of the surface are metal or non-metal. */
	MetalnessMap: string;
	/** Modifies the lighting of the surface by adding bumps, dents, cracks, and curves. */
	NormalMap: string;
	/** Determines the apparent roughness across the surface. */
	RoughnessMap: string;
}
interface Terrain {
	/** Transforms the legacy terrain engine into the new terrain engine. @deprecated Since all places now automatically use the new terrain engine, this method is obsolete. */
	ConvertToSmooth(): void;
}
interface TerrainDetail {
	/** Determines the color of the surface. */
	ColorMap: string;
	/** Determines the color of the surface. Only supports asset URIs as textures. */
	ColorMapContent: Content;
	/** Determines the emissivity across the surface. */
	EmissiveMaskContent: Content;
	/** Determines which parts of the surface are metal and are non-metal. */
	MetalnessMap: string;
	/** Determines which parts of the surface are metal and are non-metal. Only supports asset URIs as textures. */
	MetalnessMapContent: Content;
	/** Modifies the lighting of the surface by adding bumps, dents, cracks, and curves without adding more polygons. */
	NormalMap: string;
	/** Modifies the lighting of the surface by adding bumps, dents, cracks, and curves without adding more polygons. Only supports asset URIs as textures. */
	NormalMapContent: Content;
	/** Determines the apparent roughness across the surface. */
	RoughnessMap: string;
	/** Determines the apparent roughness across the surface. Only supports asset URIs as textures. */
	RoughnessMapContent: Content;
}
interface TerrainRegion {
	/** Transforms the TerrainRegion so it can be used with smooth terrain. @deprecated This item is a deprecated function of a legacy `Terrain` engine that has been removed. Do not use it for new work. */
	ConvertToSmooth(): void;
}
interface Workspace {
	/** Applies Roblox's recommended instance streaming settings to the `Workspace`. */
	ApplyRecommendedStreamingSettings(): boolean;
	/** Goes through all `BaseParts` given, breaking any joints connected to these parts. @deprecated This method is deprecated. Do not use it for new work. */
	BreakJoints(objects: readonly Instance[]): void;
	BreakJoints(): void;
	/** Goes through all `BaseParts` given. If any part's side has a `SurfaceType` that can make a joint it will create a joint with any adjacent parts. @deprecated This method is deprecated. Do not use it for new work. */
	MakeJoints(objects: readonly Instance[]): void;
	MakeJoints(): void;
	/** Positions and zooms the `Workspace.CurrentCamera` to show the extent of `BaseParts` currently in the `Workspace`. */
	ZoomToExtents(): void;
}
interface WorldRoot {
	/** Moves the specified part to the specified location via inverse kinematics rather than moving it there directly, to ensure any joints, constraints, or collisions that part is participating in remain physically satisfied. */
	IKMoveTo(part: BasePart, target: CFrame, translateStiffness?: number, rotateStiffness?: number, collisionsMode?: EnumInput<Enum.IKCollisionsMode>): void;
	/** Advances the simulation for parts in the world forward based on a specified time increment and an optional set of `BaseParts`. */
	StepPhysics(dt: number, parts?: readonly Instance[]): void;
}
/** The plugin that runs this script. */
declare const plugin: Plugin;
