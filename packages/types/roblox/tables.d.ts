// What Roblox's tables hold. The reference says it in words only, so these are written by hand.

// --- Analytics, assets, avatars, badges, captures

/** What an `AdGui` tells its callback about an ad. */
interface AdEventInfo {
	PlayerId: number;
	AdEventType: Enum.AdEventType;
}

/** Whether an ad can be shown right now. */
interface GetAdAvailabilityNowResult {
	AdAvailabilityResult: Enum.AdAvailabilityResult;
}

/** Whether a player may see a campaign. */
interface GetCampaignEligibilityResult {
	IsEligible: boolean;
}

/** Where an error that is reported came from. */
interface AnalyticsDebugInfo {
	errorCode?: string;
	stackTrace?: string;
}

/** The groups a player belongs to, for telling players apart. */
interface PlayerSegments {
	/** False when there is no data; the other fields are then `Unknown`. */
	HasData: boolean;
	ActivePayerStatus: Enum.ActivePayerStatus;
	WhenUserFirstPlayed: Enum.WhenUserFirstPlayed;
	PlatformSpenderStatus: Enum.PlayerPlatformSpenderStatus;
	ExperienceActivationStatus: Enum.ExperienceActivationStatus;
	EngagementLevel: Enum.EngagementLevel;
	PlatformActivationStatus: Enum.PlayerPlatformActivationStatus;
	UserNewReturningStatus: Enum.UserNewReturningStatus;
	UserAcquisitionSource: Enum.UserAcquisitionSource;
}

/** Extra values to split analytics charts by, keyed by the names of `Enum.AnalyticsCustomFieldKeys`. */
interface AnalyticsCustomFields {
	CustomField01?: string | number;
	CustomField02?: string | number;
	CustomField03?: string | number;
}

/** A loaded animation clip that can be sampled at any time. */
interface ClipEvaluator {
	readonly _nominal_ClipEvaluator: unique symbol;
}

/** One set of textures to be layered into a decal. */
interface DecalLayer {
	/** Its alpha channel says how much the whole layer shows. */
	ColorMap: Content;
	RoughnessMap?: Content;
	MetalnessMap?: Content;
	NormalMap?: Content;
}

/** What a new asset, or a new version of one, is called and who owns it. */
interface CreateAssetOptions {
	Name?: string;
	Description?: string;
	CreatorId?: number;
	CreatorType?: Enum.AssetCreatorType;
	/** Only for a model. */
	IsPackage?: boolean;
}

/** The textures of a new decal; at least one is needed, each wraps an `EditableImage`. */
interface DecalContentMaps {
	TextureContent?: Content;
	NormalMapContent?: Content;
	MetalnessMapContent?: Content;
	RoughnessMapContent?: Content;
}

/** How big a new editable image is. */
interface EditableImageOptions {
	Size?: Vector2;
}

/** How an editable mesh made from a mesh behaves. */
interface EditableMeshOptions {
	/** When true, vertices can be changed but not added or removed. */
	FixedSize?: boolean;
}

/** The fidelity of a new mesh part. */
interface CreateMeshPartAsyncOptions {
	CollisionFidelity?: Enum.CollisionFidelity;
	RenderFidelity?: Enum.RenderFidelity;
	FluidFidelity?: Enum.FluidFidelity;
}

/** How an asset is published. */
interface CreatePlatformContentOptions {
	Name?: string;
	Description?: string;
	CreatorId?: number;
	CreatorType?: Enum.AssetCreatorType;
	/** Only for a model. */
	IsPackage?: boolean;
	/** The asset to publish a new version of; not with the fields above. */
	UpdateTarget?: string | Content;
}

/** The textures of a new surface appearance. */
interface SurfaceAppearanceMaps {
	ColorMap?: Content;
	MetalnessMap?: Content;
	NormalMap?: Content;
	RoughnessMap?: Content;
	EmissiveMask?: Content;
}

/** What is known about one sound; only the id when it could not be fetched. */
interface AudioMetadata {
	AssetId: string;
	Title?: string;
	Artist?: string;
	/** In seconds. */
	Duration?: number;
	AudioType?: Enum.AudioSubType;
}

/** A bundle and what is in it. */
interface BundleInfo {
	Id: number;
	Name: string;
	Description: string;
	BundleType: string;
	Items: BundleItemInfo[];
}

/** One item of a bundle. */
interface BundleItemInfo {
	Id: number;
	Name: string;
	Type: string;
	AssetType?: string;
	/** Only for a dynamic head. */
	SupportsHeadShapes?: boolean;
}

/** Where and how a place is saved. */
interface SavePlaceOptions {
	SaveWithoutPublish?: boolean;
	/** The place to save over, this one by default. */
	PlaceId?: number;
}

/** Volume, from 0 to 1, by angle in degrees, from 0 to 180. */
type AngleAttenuationCurve = Map<number, number>;

/** Volume, from 0 to 1, by distance. */
type DistanceAttenuationCurve = Map<number, number>;

/** An accessory to set up with an avatar. */
interface AutoSetupAccessory {
	AccessoryType: Enum.AccessoryType;
	IsLayered: boolean;
	Instance: Model;
}

/** The models to set up as an avatar. */
interface AutoSetupParams {
	Body?: Model;
	Accessories: readonly AutoSetupAccessory[];
}

/** How far a slow job has come. */
interface GenerationProgress {
	/** From 0 to 1. */
	Progress: number;
}

/** What a 2D preview of an avatar is made from. */
interface AvatarPreviewParams {
	SessionId: string;
	FileId: string;
	TextPrompt?: string;
}

/** What an avatar is generated from. */
interface AvatarGenerationParams {
	SessionId: string;
	PreviewId: string;
}

/** A token with which players pay to create an avatar item. */
interface AvatarCreationTokenDetails {
	Name: string;
	Description: string;
	UniverseId: number;
	CreatorId: number;
	CreatorType: Enum.CreatorType;
	OnSale: boolean;
	Price: number;
	OffSaleReasons: string[];
}

/** What avatar assets must keep to, to pass validation. */
interface ValidationRules {
	MeshRules: MeshValidationRules;
	TextureRules: TextureValidationRules;
	BodyPartRules: Map<Enum.AssetType, BodyPartValidationRules>;
	AccessoryRules: Map<Enum.AssetType, AccessoryValidationRules>;
	MakeupRules: MakeupValidationRules;
}

/** Limits for meshes. */
interface MeshValidationRules {
	BodyPartMaxTriangles: Map<Enum.AssetType, number>;
	AccessoryMaxTriangles: number;
	MeshVertColor: Color3;
	CageMeshMaxDistanceFromRenderMesh: number;
}

/** Limits for textures. */
interface TextureValidationRules {
	MaxTextureSize: number;
}

/** The smallest and biggest a body part may be. */
interface AvatarSizeBounds {
	MinSize: Vector3;
	MaxSize: Vector3;
}

/** Where an attachment may be. */
interface AttachmentBounds {
	LowerBound: Vector3;
	UpperBound: Vector3;
}

/** Limits for one kind of body part. */
interface BodyPartValidationRules {
	Bounds: { Classic: AvatarSizeBounds; ProportionsSlender: AvatarSizeBounds; ProportionsNormal: AvatarSizeBounds };
	/** By part name, then by attachment name. */
	SubParts: Map<string, Map<string, AttachmentBounds>>;
}

/** An attachment that a kind of accessory may use. */
interface AccessoryAttachmentRule {
	Size: Vector3;
	Offset: Vector3;
	Name: string;
}

/** Limits for one kind of accessory. */
interface AccessoryValidationRules {
	Attachments: AccessoryAttachmentRule[];
	RigidAllowed: boolean;
}

/** A rectangle of texture coordinates. */
interface UVBounds {
	MinBound: Vector2;
	MaxBound: Vector2;
}

/** Limits for makeup. */
interface MakeupValidationRules {
	ReferenceCageMeshId: number;
	WrapTextureTransferUVBounds: UVBounds;
	/** By makeup kind, then by area of the face such as `Lips`. */
	ExcludeUVBounds: Map<Enum.AssetType, Map<string, UVBounds>>;
	IncludeUVBounds: Map<Enum.AssetType, UVBounds>;
}

/** One makeup asset to publish as part of a look. */
interface MakeupAssetEntry {
	TokenId: string;
	Instance: Instance;
	AvatarAssetType: Enum.AvatarAssetType;
	/** The order within the look. */
	SortOrder: number;
}

/** How the upload of one makeup asset went. */
interface MakeupAssetResult {
	Result: Enum.PromptCreateAssetResult;
	AssetId?: string;
}

/** A session in which a player may generate avatars. */
interface AvatarGenerationSession {
	SessionId: string;
	Allowed2DGenerations: number;
	Allowed3DGenerations: number;
	SessionTime: number;
}

/** A body color that players can pick. */
interface AvatarRulesBodyColorsPalette {
	BrickColorId: number;
	Name: string;
	/** The name that the reference gives for the full palette. */
	NexColor?: string;
	/** The name that the reference gives for the basic palette. */
	HexColor?: string;
}

/** How many assets of one type an avatar can wear. */
interface AvatarRulesWearableAssetType {
	MaxNumber: number;
	Id: number;
	Name: string;
}

/** The clothes given to an avatar that has none. */
interface AvatarRulesDefaultClothing {
	DefaultShirtAssetIds: number[];
	DefaultPantAssetIds: number[];
}

/** The rules that every Roblox avatar follows. */
interface PlatformAvatarRules {
	PlayerAvatarTypes: string[];
	Scales: object;
	WearableAssetTypes: AvatarRulesWearableAssetType[];
	BodyColorsPalette: AvatarRulesBodyColorsPalette[];
	BasicBodyColorsPalette: AvatarRulesBodyColorsPalette[];
	MinimumDeltaEBodyColorDifference: number;
	ProportionsAndBodyTypeEnabledForUser: boolean;
	DefaultClothingAssetLists: AvatarRulesDefaultClothing;
	BundlesEnabledForUser: boolean;
	EmotesEnabledForUser: boolean;
}

/** The lower price that Premium members pay. */
interface PremiumPricing {
	PremiumDiscountPercentage: number;
	PremiumPriceInRobux: number;
}

/** One item inside a bundle of the catalog. */
interface BundledItemDetails {
	Id: number;
	Name: string;
	Type: string;
	AssetType?: string;
	/** Only for a dynamic head. */
	SupportsHeadShapes?: boolean;
	Owned?: boolean;
}

/** What the catalog tells of an asset and a bundle alike. */
interface ItemDetailsBase {
	Id: number;
	Name: string;
	Description: string;
	ProductId?: number;
	ItemStatus?: string[];
	ItemRestrictions?: string[];
	CollectibleItemId?: string;
	TotalQuantity?: number;
	UnitsAvailableForConsumption?: number;
	QuantityLimitPerUser?: number;
	HasResellers?: boolean;
	OffSaleDeadline?: string;
	/** In Robux; 0 when free or not for sale. */
	Price?: number;
	PremiumPricing?: PremiumPricing;
	LowestPrice?: number;
	LowestResalePrice?: number;
	PriceStatus?: string;
	SaleLocationType?:
		| "NotApplicable"
		| "ShopOnly"
		| "MyExperiencesOnly"
		| "ShopAndMyExperiences"
		| "ExperiencesById"
		| "ShopAndAllExperiences"
		| "ExperiencesDevApiOnly"
		| "ShopAndExperiencesById";
	PurchaseCount?: number;
	FavoriteCount?: number;
	CreatorType: "User" | "Group";
	CreatorTargetId: number;
	CreatorName: string;
	CreatorHasVerifiedBadge: boolean;
}

/** A single asset of the catalog. */
interface AssetItemDetails extends ItemDetailsBase {
	ItemType: "Asset";
	AssetType: string;
	/** Only for a dynamic head. */
	SupportsHeadShapes?: boolean;
}

/** A bundle of the catalog. */
interface BundleItemDetails extends ItemDetailsBase {
	ItemType: "Bundle";
	BundleType: string;
	BundledItems: BundledItemDetails[];
	/** Whether the skin tone can be matched. */
	IsRecolorable?: boolean;
}

/** An asset or a bundle of the catalog. */
type ItemDetails = AssetItemDetails | BundleItemDetails;

/** What is told in addition when one item is asked for. */
interface ItemOwnership {
	Owned: boolean;
	IsPurchasable: boolean;
	/** Who sells it, for the calls that buy it. */
	ExpectedSellerId: number;
	/** The universe it was made in, when a game made it. */
	CreatingUniverseId?: number;
}

/** An asset that is suggested. */
interface RecommendedAsset {
	Item: { AssetId: number; Name: string; Price?: number; PremiumPrice?: number };
	Creator: { CreatorId: number; CreatorType: string; Name: string };
	Product: {
		Id: number;
		PriceInRobux?: number;
		IsForSale: boolean;
		IsResellable: boolean;
		IsLimited: boolean;
		IsLimitedUnique: boolean;
		TotalPrivateSales: number;
		OffsaleDeadline?: string;
		IsFree: boolean;
	};
}

/** A bundle that is suggested. */
interface RecommendedBundle {
	Id: number;
	Name: string;
	Description: string;
	BundleType: string;
	Items: BundledItemDetails[];
	Creator: { Id: number; Name: string; Type: string };
	Product: {
		Id: number;
		Type: string;
		IsPublicDomain: boolean;
		IsForSale: boolean;
		PriceInRobux?: number;
		PremiumPricing?: PremiumPricing;
	};
}

/** One asset of a saved outfit. */
interface OutfitAsset {
	AssetType: { Id: number; Name: string };
	CurrentVersionId: number;
	Id: number;
	Name: string;
	SupportsHeadShapes?: boolean;
}

/** A saved outfit. */
interface OutfitDetails {
	Assets: OutfitAsset[];
	BodyColors: {
		HeadColor: Color3;
		LeftArmColor: Color3;
		LeftLegColor: Color3;
		RightArmColor: Color3;
		RightLegColor: Color3;
		TorsoColor: Color3;
	};
	Id: number;
	IsEditable: boolean;
	Name: string;
	OutfitType: string;
	PlayerAvatarType: string;
	Scale: { BodyType: number; Depth: number; Head: number; Height: number; Proportion: number; Width: number };
}

/** A badge and how often it is won. */
interface BadgeInfo {
	Name: string;
	Description: string;
	IconImageId: number;
	IsEnabled: boolean;
	AwardCount: number;
	PastDayAwardCount: number;
	/** From 0 to 1: the share of players who got it in the past day. */
	Rarity: number;
}

/** A badge that a player owns. */
interface UserBadge {
	BadgeId: number;
	AwardedDate: DateTime;
}

/** One patch of contact between a part and another. */
interface CollisionSummary {
	/** Simulation time in seconds. */
	Time: number;
	/** The part that was subscribed. */
	Part0: BasePart;
	Part1: BasePart;
	Point: Vector3;
	Normal: Vector3;
	/** Of `Part1` as seen from `Part0`. */
	RelativeVelocity: Vector3;
	/** In square studs; 0 for an edge or corner. */
	Area: number;
}

/** A screenshot that was saved to the gallery. */
interface CaptureSavedInfo {
	contentId: string;
	filePath: string;
	type: unknown;
}

/** How a screenshot is taken. */
interface CaptureParams {
	UICaptureMode?: Enum.UICaptureMode;
}

/** A message of the old chat system, as a chat callback gets it. */
interface ChatCallbackMessage {
	/** Set to false to stop the message. */
	ShouldDeliver: boolean;
	ExtraData: { NameColor?: Color3 };
}

/** Settings of the old bubble chat, by name. */
interface BubbleChatSettings {
	BackgroundColor3?: Color3;
	TextSize?: number;
	Font?: Enum.Font;
	[setting: string]: unknown;
}

/** How a commerce product is shown. */
interface CommerceItemInfo {
	Name: string;
	Description: string;
	IconImageAssetId: number;
	/** A price as text, with its currency. */
	DisplayPrice: string;
	IsPurchasable: boolean;
}

/** A physical product that is sold in the game. */
interface CommerceProductInfo {
	IsForSale: boolean;
	Item: CommerceItemInfo;
	/** What buying it grants. */
	Benefits: unknown;
}

/** An action bound to input. */
interface BoundActionInfo {
	stackOrder: number;
	priorityLevel: number;
	createTouchButton: boolean;
	inputTypes: (Enum.KeyCode | Enum.UserInputType | Enum.PlayerActions)[];
	description?: string;
	title?: string;
	image?: string;
}

/** The first entry of the list of jobs: the name of each value. */
interface SchedulerJobTitles {
	name: string;
	averageDutyCycle: string;
	averageStepsPerSecond: string;
	averageStepTime: string;
	averageError: string;
	isRunning: string;
}

/** A job of the task scheduler. */
interface SchedulerJobInfo {
	name: string;
	averageDutyCycle: number;
	averageStepsPerSecond: number;
	averageStepTime: number;
	averageError: number;
	isRunning: boolean;
}

// --- Editable images

/** Where an image is projected from, in the local space of the mesh. */
interface ProjectionParams {
	/** Where the projector faces. */
	Direction: Vector3;
	Position: Vector3;
	Size: Vector3;
	/** The up vector of the projector. */
	Up: Vector3;
}

/** The brush of `EditableImage.DrawImageProjected`. */
interface BrushConfig {
	AlphaBlendType?: Enum.ImageAlphaType;
	ColorBlendType?: Enum.ImageCombineType;
	/** The image that is projected. */
	Decal: EditableImage;
	/** The angle in degrees at which the edges start to fade. */
	FadeAngle?: number;
	/** From 0 to 1: how much of the projection goes into the result. */
	BlendIntensity?: number;
}

/** The brush of `EditableImage.SampleImageProjected`. */
interface SampleImageProjectedBrushConfig {
	AlphaBlendType?: Enum.ImageAlphaType;
	ColorBlendType?: Enum.ImageCombineType;
	/** The angle in degrees at which the projection starts to fade; 180 does not fade. */
	FadeAngle?: number;
}

/** How `EditableImage.DrawImageTransformed` draws. */
interface DrawImageTransformedOptions {
	CombineType?: Enum.ImageCombineType;
	SamplingMode?: Enum.ResamplerMode;
	/** The point of the source image to scale and turn around; its center if left out. */
	PivotPoint?: Vector2;
	AlphaBlendType?: Enum.ImageAlphaType;
}

// --- Editable meshes

/** A bone to add to an editable mesh. */
interface BoneProperties {
	/** No two bones of a mesh have the same name. */
	Name: string;
	ParentId?: number;
	/** Where the bone is in the bind pose, in the space of the mesh. */
	CFrame: CFrame;
	/** A virtual bone can only be bound to a `FaceControls`. */
	Virtual: boolean;
}

// --- Generation

/** What `GenerationService.GenerateMeshAsync` makes a mesh from. */
interface GenerateMeshInputs {
	Prompt: string;
}

/** More about the mesh to generate. */
interface GenerateMeshOptions {
	/** The size to aim for; the result may differ. */
	SuggestedSize?: Vector3;
}

/** What a model is generated from: give `TextPrompt`, `Image` or both. */
interface GenerateModelInputs {
	TextPrompt?: string;
	Image?: Content;
	/** About how large the object shall be. */
	Size?: Vector3;
	MaxTriangles?: number;
	GenerateTextures?: boolean;
}

/** The parts that a generated model has: one of the two keys. */
type GenerateModelSchema =
	| { PredefinedSchema: "Car5" | "Body1"; SchemaDefinition?: never }
	| { SchemaDefinition: { Groups: readonly string[] }; PredefinedSchema?: never };

/** What Roblox tells about a generation. */
interface GenerationMetadata {
	UUID: string;
}

/** Where a model generation job stands. */
interface ModelGenerationStatus {
	JobId: string;
	Status: "Running" | "Completed" | "Failed" | "Canceled";
	ModelId: string;
	IdempotencyKey?: string;
	/** Why the job failed. */
	Error?: string;
	AssetId?: unknown;
}

/** Which generation models to list. */
interface ListGenerationModelsQuery {
	query?: string;
	category?: string;
	limit?: number;
	cursor?: string;
	tags?: unknown;
}

/** A model generation job to start. */
interface ModelGenerationRequest {
	ModelId: string;
	/** The fields that the schema of the model asks for. */
	Input: ReadonlyMap<string, unknown> | Record<string, unknown>;
	IdempotencyKey?: string;
	DisplayName?: string;
}

// --- Solid modeling

/** A constraint, weld or collision filter to keep after a solid modeling operation. A missing parent means: drop it. */
interface ConstraintRecommendation {
	Attachment?: Attachment;
	Constraint?: Constraint;
	AttachmentParent?: BasePart;
	ConstraintParent?: BasePart;
	WeldConstraint?: WeldConstraint;
	WeldConstraintParent?: BasePart;
	WeldConstraintPart0?: BasePart;
	WeldConstraintPart1?: BasePart;
	NoCollisionConstraint?: NoCollisionConstraint;
	NoCollisionConstraintParent?: BasePart;
	NoCollisionConstraintPart0?: BasePart;
	NoCollisionConstraintPart1?: BasePart;
}

/** How `GeometryService.CalculateConstraintsToPreserve` chooses. */
interface CalculateConstraintsToPreserveConfig {
	/** An attachment that ends up farther from the surface than this loses its parent. */
	tolerance?: number;
	weldConstraintPreserve?: Enum.WeldConstraintPreserve;
	dropAttachmentsWithoutConstraints?: boolean;
}

/** The fidelities of the parts that a solid modeling operation makes. */
interface SolidFidelityConfig {
	CollisionFidelity?: Enum.CollisionFidelity;
	RenderFidelity?: Enum.RenderFidelity;
	FluidFidelity?: Enum.FluidFidelity;
}

/** Options of `UnionAsync`, `IntersectAsync`, `SubtractAsync` and `FragmentAsync` of `GeometryService`. */
interface GeometryServiceAsyncMethodConfig extends SolidFidelityConfig {
	/** Whether pieces that do not touch become parts of their own. */
	SplitApart?: boolean;
}

/** Options of `GeometryService.SplitApartAsync`. */
interface SplitApartConfig extends SolidFidelityConfig {
	/** Whether each piece keeps the `CFrame` of its input. */
	UseOffCenterCoordinates?: boolean;
}

/** One part that `GeometryService.FragmentAsync` made. */
interface FragmentPiece {
	Instance: MeshPart;
	/** Which entry of the sites it came from, counted from 1. */
	Index: number;
}

/** One part that `GeometryService.SplitApartAsync` made. */
interface SplitApartPiece {
	Instance: PartOperation | MeshPart;
	/** Which of the inputs it came from, counted from 1. */
	Index: number;
}

/** Where to put the sites of fragments. Give both `Origin` and `Radius`, or neither. */
interface GenerateFragmentSitesOptions {
	/** About how far apart the sites are. */
	SiteSpacing?: number;
	Origin?: Vector3;
	Radius?: number;
}

// --- Data stores

/** The value of one key that `BatchGetAsync` found. */
interface BatchGetEntry {
	value: unknown;
}

/** Has no effect. */
type BatchDataStoreGetOptions = object;

// --- Groups

/** The owner of a group. */
interface GroupOwner {
	Name: string;
	Id: number;
}

/** A role of a group. */
interface GroupRole {
	Name: string;
	/** From 0 to 255. */
	Rank: number;
}

/** What `GroupService.GetGroupInfoAsync` tells of a group. */
interface GroupInfo {
	Name: string;
	Id: number;
	/** Missing when the group has no owner. */
	Owner?: GroupOwner;
	EmblemUrl: string;
	Description: string;
	Roles: GroupRole[];
}

/** One group of a player, from `GroupService.GetGroupsAsync`. */
interface GetGroupsAsyncResult {
	Name: string;
	Id: number;
	EmblemUrl: string;
	EmblemId: number;
	/** @deprecated A player may have several roles: use `GetRolesInGroupAsync`. */
	Rank: number;
	/** @deprecated A player may have several roles: use `GetRolesInGroupAsync`. */
	Role: string;
	IsPrimary: boolean;
	/** @deprecated Always false. */
	IsInClan: boolean;
}

/** One role that a user holds in a group. */
interface UserGroupRole extends GroupRole {
	Id: number;
}

/** The roles that a user holds in a group. */
interface RolesInGroup {
	IsMember: boolean;
	/** From the highest to the lowest. */
	Roles: UserGroupRole[];
}

// --- Notifications

/** A button of a notification. */
interface ButtonInfo {
	Text: string;
	ButtonType: Enum.NotificationButtonType;
	OnActivated: () => void;
}

/** A notification to show. */
interface NotificationInfo {
	Title?: string;
	Text?: string;
	/** An image asset. */
	Icon?: string;
	Buttons?: readonly ButtonInfo[];
	OnDisplay?: () => void;
	OnDismiss?: () => void;
}

// --- HTTP

/** Headers that a program sends. */
type HttpHeaders = ReadonlyMap<string, string | Secret> | Record<string, string | Secret>;

/** A request of `HttpService.RequestAsync`. */
interface RequestAsyncRequest {
	Url: string | Secret;
	Method?: "GET" | "HEAD" | "POST" | "PUT" | "DELETE" | "OPTIONS" | "TRACE" | "PATCH";
	Headers?: HttpHeaders;
	/** Not with `GET` or `HEAD`. */
	Body?: string;
	Compress?: Enum.HttpCompression;
	/** In seconds. */
	Timeout?: number;
}

/** What the server answered. */
interface RequestAsyncResponse {
	/** Whether the status code is from 200 to 299. */
	Success: boolean;
	StatusCode: number;
	StatusMessage: string;
	Headers: Map<string, string>;
	Body: string;
}

// --- Avatars

/** Emote asset ids by the name of the emote. */
type EmoteDictionary = Map<string, number[]>;

/** An emote in a slot. */
interface EquippedEmote {
	Slot: number;
	Name: string;
}

/** The equipped emotes. */
type EquippedEmotes = EquippedEmote[];

/** One accessory of a `HumanoidDescription`. */
interface AccessoriesInfo {
	AccessoryType: Enum.AccessoryType;
	AssetId: number;
	IsLayered?: boolean;
	/** Rigid accessories have none. */
	Order?: number;
	Puffiness?: number;
}

// --- Input

/** The state of an input action: which one it is depends on the action's `Type`. */
type InputActionState = boolean | number | Vector2 | Vector3;

// --- Sets and free assets

/** A set of assets. Roblox gives every value as a string. */
interface SetInfo {
	Name: string;
	Description: string;
	ImageAssetId: string;
	CreatorName: string;
	AssetSetId: string;
	/** The same as `AssetSetId`. */
	CategoryId: string;
	SetType: string;
}

/** A model of a set. */
interface CollectionInfo {
	AssetId: number;
	/** The set it comes from. */
	AssetSetId: number;
	AssetVersionId: number;
	IsTrusted: number;
	Name: string;
	CreatorName: string;
}

/** One asset that a search for free assets found. */
interface FreeSearchResultItem {
	Name: string;
	AssetId: number;
	AssetVersionId: number;
	CreatorName: string;
}

/** A page of a search for free assets. */
interface FreeSearchResult {
	CurrentStartIndex: number;
	TotalCount: number;
	Results: FreeSearchResultItem[];
}

// --- Device trust

/** What the player's device passed. A measure that the device does not have reads `true`. */
interface PlayerDeviceTrustMeasures {
	IsPlatformVersionSecure: boolean;
	IsPlatformBootSecure: boolean;
	IsAppSecure: boolean;
}

// --- Localization

/** One entry of a localization table. */
interface LocalizationEntry {
	Key: string;
	Source: string;
	Context: string;
	Example?: string;
	/** The translations by locale. */
	Values: Map<string, string>;
}

/** An entry that a script puts into a localization table. */
interface LocalizationEntryInput {
	Key: string;
	Source: string;
	Context: string;
	Example?: string;
	/** The translations by locale. */
	Values: ReadonlyMap<string, string> | Record<string, string>;
}

// --- Logs

/** The values that go with a log message and fill its `{key}` places. */
type LogContext = ReadonlyMap<string, unknown> | Record<string, unknown> | readonly unknown[];

/** One message of the log history. */
interface LogInfo {
	message: string;
	messageType: Enum.MessageType;
	/** In seconds. */
	timestamp: number;
	/** Only for a message that was logged with values. */
	context?: Map<string, unknown>;
}

// --- Machine learning

/** Numbers in nested lists, in the shape of a model's output. */
type Tensor = number[] | Tensor[];

/** Numbers in nested lists, in the shape of a model's input. */
type TensorInput = readonly number[] | readonly TensorInput[];

// --- Receipts

/** A developer product that a player bought. */
interface ReceiptInfo {
	PurchaseId: string;
	/** The player's user id. */
	PlayerId: number;
	ProductId: number;
	PlaceIdWherePurchased: number;
	CurrencySpent: number;
	CurrencyType: Enum.CurrencyType;
	ProductPurchaseChannel: Enum.ProductPurchaseChannel;
}

/** What a handler of `BindReceiptHandler` gets. */
interface BoundReceiptInfo {
	PurchaseId: string;
	/** The player's user id. */
	PlayerId: number;
	PlaceIdWherePurchased: number;
	ReceiptType: Enum.ReceiptType;
	/** Only for a developer product. */
	ProductId?: number;
	/** Only for a developer product. */
	CurrencyType?: Enum.CurrencyType;
	CurrencySpent: number;
	/** Only for a transfer of Robux. */
	TransferRequestId?: string;
}

// --- Bulk purchases

/** How one item is to be bought. */
interface PromptBulkPurchaseOption {
	Type: Enum.PurchaseOption;
	Value?: number;
}

/** One item of a bulk purchase prompt. */
interface PromptBulkPurchaseItem {
	Type: Enum.MarketplaceProductType;
	Id: string;
	/** At most one. */
	PurchaseOptions?: readonly PromptBulkPurchaseOption[];
}

/** What became of one item of a bulk purchase. */
interface PromptBulkPurchaseFinishedItem {
	type: Enum.MarketplaceProductType;
	id: string;
	status: Enum.MarketplaceItemPurchaseStatus;
}

/** What became of a bulk purchase prompt. */
interface PromptBulkPurchaseFinishedResults {
	RobuxSpent: number;
	Items: PromptBulkPurchaseFinishedItem[];
}

// --- Products

/** One discount on a price. */
interface PriceDiscountDetail {
	Type: string;
	AmountInRobux: number;
	Percent: number;
}

/** Who made a product. */
interface ProductCreatorInfo {
	CreatorType: "User" | "Group";
	CreatorTargetId: number;
	HasVerifiedBadge: boolean;
	Name: string;
	/** Use `CreatorTargetId`. */
	Id: number;
}

/** What is known of a collectible and its resales. */
interface CollectiblesItemDetails {
	CollectibleLowestAvailableResaleItemInstanceId?: unknown;
	CollectibleLowestAvailableResaleProductId?: unknown;
	CollectibleLowestResalePrice?: number;
	IsForSale?: boolean;
	IsLimited?: boolean;
	TotalQuantity?: number;
}

/** Where a product can be sold. */
interface ProductSaleLocation {
	/** The number of an `Enum.ProductLocationRestriction`. */
	SaleLocationType: number;
	UniverseIds?: number[];
}

/** An asset, developer product or pass. Which fields it has depends on which of them it is. */
interface ProductInfo {
	Name: string;
	Description?: string;
	PriceInRobux?: number;
	UserBasePriceInRobux?: number;
	PriceDiscountDetails?: PriceDiscountDetail[];
	ProductId?: number;
	ProductType?: string;
	/** In ISO 8601. */
	Created?: string;
	/** In ISO 8601. */
	Updated?: string;
	ContentRatingTypeId?: number;
	MinimumMembershipLevel?: number;
	IsPublicDomain?: boolean;
	TargetId?: number;
	Creator?: ProductCreatorInfo;
	AssetId?: number;
	AssetTypeId?: number;
	IconImageAssetId?: number;
	IsForSale?: boolean;
	IsLimited?: boolean;
	IsLimitedUnique?: boolean;
	IsNew?: boolean;
	Remaining?: number;
	Sales?: number;
	CollectibleItemId?: string;
	CollectibleProductId?: string;
	CollectiblesItemDetails?: CollectiblesItemDetails;
	CanBeSoldInThisGame?: boolean;
	SaleLocation?: ProductSaleLocation;
}

/** An asset of the catalog or the Creator Store. */
interface AssetProductInfo extends ProductInfo {
	AssetId: number;
}

/** A developer product. */
interface DeveloperProductInfo extends ProductInfo {
	ProductId: number;
}

/** A pass. */
type GamePassProductInfo = ProductInfo;

/** The price level of one user's region. */
interface PriceLevelInfo {
	UserId: number;
	/** From 1 to 1000. */
	PriceLevel: number;
}

/** A game pass or developer product to rank. */
interface MarketplaceProductIdentifier {
	InfoType: Enum.InfoType;
	Id: number;
}

/** A product in the order that suits the player. */
interface RankedItem {
	ProductIdentifier: MarketplaceProductIdentifier;
	ProductInfo: ProductInfo;
}

// --- Subscriptions

/** A player's Roblox subscription. */
interface RobloxSubscriptionDetails {
	IsSubscribed: boolean;
	/** Whether the player subscribed in this game. */
	IsOriginExperience: boolean;
	/** Only when `IsOriginExperience` is true. */
	StartTime?: DateTime;
}

/** A subscription that a game sells. */
interface SubscriptionInfo {
	Name: string;
	Description: string;
	IconImageAssetId: number;
	SubscriptionPeriod: Enum.SubscriptionPeriod;
	/** The price in the player's currency, to show. */
	DisplayPrice: string;
	DisplaySubscriptionPeriod: string;
	SubscriptionProviderName: string;
	IsForSale: boolean;
	/** To compare subscriptions; it is not the price. */
	PriceTier: number;
	/** 0 when it cannot be bought with Robux. */
	PriceInRobux: number;
}

/** Why a subscription ended. */
interface ExpirationDetails {
	ExpirationReason: Enum.SubscriptionExpirationReason;
}

/** A player's subscription. */
interface UserSubscriptionDetails {
	SubscriptionState: Enum.SubscriptionState;
	NextRenewTime?: DateTime;
	ExpireTime?: DateTime;
	/** Only when it has expired. */
	ExpirationDetails?: ExpirationDetails;
}

/** One paid period of a subscription. */
interface UserSubscriptionPaymentHistory {
	CycleStartTime: DateTime;
	CycleEndTime: DateTime;
	PaymentStatus: Enum.SubscriptionPaymentStatus;
}

/** Whether a player is subscribed. */
interface UserSubscriptionStatus {
	IsSubscribed: boolean;
	IsRenewing: boolean;
}

// --- Matchmaking

/** What a server attribute of matchmaking holds. */
type ServerAttributeValue = string | number | boolean;

// --- Memory stores and messages

/** One item of a sorted map. */
interface SortedMapItem {
	key: string;
	value: unknown;
	sortKey?: number | string;
}

/** Where a range of a sorted map begins or ends. */
interface SortedMapBound {
	key?: string;
	sortKey?: number | string;
}

/** A message of a topic. */
interface TopicMessage {
	Data: unknown;
	/** When it was sent, in seconds since 1970. */
	Sent: number;
}

// --- Moderation

/** What moderation found. */
interface ReviewableContentModerationResult {
	Category: unknown;
	/** Only when something breaks the rules. */
	Labels?: Enum.ModerationResultLabel[];
}

/** News of the review of some content. */
interface ReviewableContentEvent {
	Id: string;
	State: unknown;
	/** The string that the content was registered with. */
	Ref?: string;
	ModerationResult?: ReviewableContentModerationResult;
}

/** A player's image or video. */
interface ReviewableCapture {
	/** The player who owns it. */
	UserId: number;
	/** From `CreateReviewableContentKey`. */
	ContentKey: string;
}

/** An image or a video to review. */
type ReviewableContentItem = { Image: ReviewableCapture; Video?: never } | { Video: ReviewableCapture; Image?: never };

/** Content to have reviewed. */
interface CreateReviewableContentParams {
	Id?: string;
	Ref?: string;
	/** One item for now. */
	Content: readonly ReviewableContentItem[];
}

// --- Open Cloud

/** A model of Open Cloud, with its properties in PascalCase. */
interface OpenCloudModel {
	readonly _nominal_OpenCloudModel: unique symbol;
	[property: string]: unknown;
}

// --- Paths and physics

/** What an agent that follows a path can do. */
interface AgentParameters {
	AgentRadius?: number;
	AgentHeight?: number;
	AgentCanJump?: boolean;
	AgentCanClimb?: boolean;
	WaypointSpacing?: number;
	/** The cost of crossing a material or a modifier, by its name. */
	Costs?: ReadonlyMap<string, number> | Record<string, number>;
}

/** A collision group. */
interface CollisionGroupInfo {
	name: string;
	/** For Roblox's own use. */
	mask: number;
}

/** A collision group with its id. */
interface NumberedCollisionGroupInfo extends CollisionGroupInfo {
	id: number;
}

// --- Players

/** Where a player's camera is. */
interface PlayerCameraState {
	CFrame: CFrame;
	/** In degrees. */
	FieldOfView: number;
	/** In pixels. */
	ViewportSize: Vector2;
}

/** A friend who plays this game now. */
interface FriendInUniverseInfo {
	User: User;
	PlaceId: number;
	/** The `JobId` of the server. */
	GameId: string;
}

/** A friend who is online. */
interface FriendOnlineInfo {
	/** The friend's user id. */
	VisitorId: number;
	UserName: string;
	DisplayName: string;
	LastOnline: string;
	IsOnline: boolean;
	LastLocation: string;
	PlaceId?: number;
	/** The `JobId` of the server. */
	GameId?: string;
	LocationType: number;
}

/** How a player came to the game. */
interface GameJoinContext {
	JoinSource: Enum.JoinSource;
	ItemType?: Enum.AvatarItemType;
	AssetId?: string;
	OutfitId?: string;
	AssetType?: Enum.AssetType;
}

/** What came with a player who joined. */
interface PlayerJoinInfo {
	/** The game the player teleported from. */
	SourceGameId?: number;
	/** The place the player teleported from. */
	SourcePlaceId?: number;
	ReferredByPlayerId?: number;
	/** The user ids of those who teleported together. */
	Members?: number[];
	TeleportData?: unknown;
	LaunchData?: string;
	GameJoinContext?: GameJoinContext;
}

/** Whom to ban, for how long and why. */
interface BanConfigType {
	/** At most 50. */
	UserIds: readonly number[];
	ApplyToUniverse?: boolean;
	/** In seconds, or -1 for good. */
	Duration: number;
	/** What the player is told. */
	DisplayReason: string;
	/** What only the game sees. */
	PrivateReason: string;
	ExcludeAltAccounts?: boolean;
	ApplyDeviceBlock?: boolean;
}

/** Whom to unban. */
interface UnbanConfigType {
	/** At most 50. */
	UserIds: readonly number[];
	ApplyToUniverse?: boolean;
}

/** The kind of an asset. */
interface CharacterAppearanceAssetType {
	name: string;
	id: number;
}

/** An asset that an avatar wears. */
interface CharacterAppearanceAsset {
	id: number;
	name: string;
	assetType: CharacterAppearanceAssetType;
}

/** The `BrickColor` numbers of the body. */
interface CharacterAppearanceBodyColors {
	headColorId: number;
	torsoColorId: number;
	leftArmColorId: number;
	rightArmColorId: number;
	leftLegColorId: number;
	rightLegColorId: number;
}

/** The sizes of the body. */
interface CharacterAppearanceScales {
	bodyType: number;
	head: number;
	height: number;
	proportion: number;
	depth: number;
	width: number;
}

/** What a user's avatar looks like. */
interface CharacterAppearanceInfo {
	assets: CharacterAppearanceAsset[];
	bodyColors: CharacterAppearanceBodyColors;
	bodyColor3s: Map<string, Color3>;
	defaultPantsApplied: boolean;
	defaultShirtApplied: boolean;
	emotes: object;
	playerAvatarType: "R15" | "R6";
	scales: CharacterAppearanceScales;
}

/** How a user's profile looks. */
interface ProfileConfiguration {
	BackgroundAssetId?: number;
	FrameAssetId?: number;
}

// --- Plugins

/** What a plugin drags. */
interface PluginDragData {
	/** Where it comes from. */
	Sender?: string;
	/** The kind of `Data`. */
	MimeType?: string;
	Data?: string;
	MouseIcon?: string | Content;
	DragIcon?: string | Content;
	/** Where the cursor holds `DragIcon`, in pixels. */
	HotSpot?: Vector2;
}

// --- Policy

/** What the rules allow for a player. */
interface PolicyInfo {
	AreAdsAllowed: boolean;
	ArePaidRandomItemsRestricted: boolean;
	IsContentSharingAllowed: boolean;
	IsEligibleToPurchaseCommerceProduct: boolean;
	IsEligibleToPurchaseSubscription: boolean;
	IsPaidItemTradingAllowed: boolean;
	IsPhotoToAvatarAllowed: boolean;
	IsSubjectToChinaPolicies: boolean;
	/** An old field: always empty. */
	AllowedExternalLinkReferences: unknown[];
	IsEndlessContentLoadAllowed: boolean;
	IsEndlessContentAutoplayAllowed: boolean;
}

// --- Recommendations

/** Which list of recommendations to make. */
interface GenerateRecommendationItemListRequest {
	ConfigName:
		| "MaximizeTimespent"
		| "MaximizeReactions"
		| "MaximizePlays"
		| "MaximizeEngagement"
		| "PlayerSpecific"
		| "RecentlyAdded"
		| "MaximizeJoins"
		| "PlayerOwnedItems";
	/** Where the list is shown. */
	LocationId: string;
	PageSize: number;
	/** One tag at most. */
	BoostCustomTags?: readonly string[];
	CustomContexts?: ReadonlyMap<string, unknown> | Record<string, unknown>;
}

/** One part of what an item is made of. */
interface RecommendationItemAttribute {
	AssetId?: number;
	Text?: string;
	Description?: string;
	SeekStartTime?: number;
	SeekEndTime?: number;
	TrimStartTime?: number;
	TrimEndTime?: number;
}

/** Who an item belongs to. */
interface RecommendationCreator {
	CreatorId: number;
	CreatorType: Enum.CreatorType;
}

/** An item that can be recommended. */
interface RecommendationItem {
	ItemId: string;
	/** The game's own id for it. */
	ReferenceId: string;
	TracingId: string;
	Creator?: RecommendationCreator;
	Attributes?: RecommendationItemAttribute[];
	CustomTags?: string[];
	Visibility: Enum.RecommendationItemVisibility;
}

/** More about what a player did with an item. */
interface RecommendationActionEventDetails {
	Weight?: number;
	DestinationPlaceId?: number;
	CommentText?: string;
	ReactionType?: string;
}

/** More about how a player saw an item. */
interface RecommendationImpressionEventDetails {
	/** In seconds. */
	Duration?: number;
	Weight?: number;
	ItemPosition?: number;
	DepartureIntent?: Enum.RecommendationDepartureIntent;
}

/** The ids of an item that was just registered. */
interface RegisteredRecommendationItem {
	ItemId: string;
	ReferenceId: string;
}

/** A new item to recommend. */
interface RegisterRecommendationItemRequest {
	ContentType: Enum.RecommendationItemContentType;
	ReferenceId: string;
	/** In seconds. */
	Duration?: number;
	Attributes?: readonly RecommendationItemAttribute[];
	CustomTags?: readonly string[];
	Visibility?: Enum.RecommendationItemVisibility;
}

/** What to change on an item. What is left out stays as it is. */
interface UpdateRecommendationItemRequest {
	ItemId: string;
	ReferenceId?: string;
	Creator?: RecommendationCreator;
	/** In seconds. */
	Duration?: number;
	Visibility?: Enum.RecommendationItemVisibility;
	Attributes?: readonly RecommendationItemAttribute[];
	CustomTags?: readonly string[];
}

// --- Reflection

/** A type as reflection tells it. */
type ReflectionType = unknown;

/** Which classes to tell of. */
interface ReflectionClassFilter {
	Security?: SecurityCapabilities;
	/** Only classes that derive from this one. */
	IsA?: string;
	ExcludeDisplay?: boolean;
}

/** Which members to tell of. */
interface ReflectionMemberFilter {
	Security?: SecurityCapabilities;
	ExcludeInherited?: boolean;
	ExcludeDisplay?: boolean;
	/** For methods only. */
	ExcludeEphemeral?: boolean;
}

/** How Studio shows a member. */
interface ReflectedDisplay {
	DeprecationMessage?: string;
}

/** How Studio shows a class or property. */
interface ReflectedCategoryDisplay extends ReflectedDisplay {
	Category: string;
}

/** What it takes to use a class. */
interface ReflectedClassPermits {
	GetService?: SecurityCapabilities;
	New?: SecurityCapabilities;
}

/** A class of Roblox's API. */
interface ReflectedClass {
	Name: string;
	/** Whether it can be saved. */
	Serialized: boolean;
	Superclass?: string;
	Subclasses: string[];
	Display?: ReflectedCategoryDisplay;
	Permits: ReflectedClassPermits;
}

/** A parameter of an event. */
interface ReflectedParameter {
	Name: string;
	Type: ReflectionType;
}

/** A parameter of a method. */
interface ReflectedMethodParameter extends ReflectedParameter {
	DefaultValue?: unknown;
}

/** What it takes to listen to an event. */
interface ReflectedEventPermits {
	Listen?: SecurityCapabilities;
}

/** An event of a class. */
interface ReflectedEvent {
	Name: string;
	/** The class that has it first. */
	Owner: string;
	Parameters: ReflectedParameter[];
	Display?: ReflectedDisplay;
	Permits: ReflectedEventPermits;
}

/** What it takes to call a method. */
interface ReflectedMethodPermits {
	Call?: SecurityCapabilities;
	CallParallel?: SecurityCapabilities;
}

/** A method of a class. */
interface ReflectedMethod {
	Name: string;
	/** The class that has it first. */
	Owner: string;
	Parameters: ReflectedMethodParameter[];
	ReturnType: ReflectionType;
	CanYield: boolean;
	Display?: ReflectedDisplay;
	Permits: ReflectedMethodPermits;
	ReleaseState: "Ephemeral" | "Stable";
	/** What a method that will not last is for. */
	Context?: string;
}

/** What it takes to read and write a property. */
interface ReflectedPropertyPermits {
	Read?: SecurityCapabilities;
	ReadParallel?: SecurityCapabilities;
	Write?: SecurityCapabilities;
	WriteParallel?: SecurityCapabilities;
}

/** A property of a class. */
interface ReflectedProperty {
	Name: string;
	/** The class that has it first. */
	Owner: string;
	/** Whether it is saved and sent. */
	Serialized: boolean;
	Type: ReflectionType;
	ContentType?: Enum.AssetType;
	Display?: ReflectedCategoryDisplay;
	Permits: ReflectedPropertyPermits;
}

// --- Mispredictions

/** The two values of something that was guessed wrong. */
interface MispredictedValue {
	Predicted: unknown;
	Authoritative: unknown;
}

/** An instance that the client guessed wrong. */
interface MispredictedInstance {
	Instance: Instance;
	Properties?: Map<string, MispredictedValue>;
	Attributes?: Map<string, MispredictedValue>;
}

/** What it took to set a wrong guess right. */
interface MispredictionStats {
	ResimulationTime: number;
}

// --- Scene analysis

/** A name and how much it takes or how many there are. */
interface SceneAnalysisEntry {
	Name: string;
	Size: number;
}

/** An instance that uses an asset. */
interface SceneAnalysisOwner {
	/** The full path. */
	Name: string;
	ClassName: string;
}

/** The memory of an animation clip. */
interface AnimationClipMemory extends SceneAnalysisEntry {
	AssetId: string;
	Owners: SceneAnalysisOwner[];
	Children?: never;
}

/** The clips of animators that are not in the data model. */
interface UnparentedAnimationMemory extends SceneAnalysisEntry {
	Name: "Not In DataModel";
	Children: AnimationClipMemory[];
	AssetId?: never;
	Owners?: never;
}

/** The memory of loaded animation clips. */
interface AnimationMemoryResult extends SceneAnalysisEntry {
	Name: "AnimationMemory";
	Children: (AnimationClipMemory | UnparentedAnimationMemory)[];
}

/** The memory of an audio asset under one instance. */
interface AudioAssetMemory extends SceneAnalysisEntry {
	AssetId: string;
	Children?: never;
	Owners?: never;
}

/** The audio assets under one parent. */
interface AudioGroupMemory extends SceneAnalysisEntry {
	Children: AudioAssetMemory[];
	AssetId?: never;
	Owners?: never;
}

/** An instance that plays an audio asset. */
interface AudioMemoryOwner extends SceneAnalysisOwner {
	ClassName: "Sound" | "AudioPlayer";
}

/** An audio asset with owners under several parents. */
interface SharedAudioMemory extends SceneAnalysisEntry {
	AssetId: string;
	Owners: AudioMemoryOwner[];
	Children?: never;
}

/** The memory of loaded audio. */
interface AudioMemoryResult extends SceneAnalysisEntry {
	Name: "AudioMemory";
	Children: (AudioAssetMemory | AudioGroupMemory | SharedAudioMemory)[];
}

/** The instances of one category. */
interface InstanceCategoryComposition extends SceneAnalysisEntry {
	Name:
		| "3D Objects"
		| "Physics"
		| "UI"
		| "Lights"
		| "PostProcessing"
		| "Scripts"
		| "Audio"
		| "Animation"
		| "Values"
		| "Character"
		| "Textures"
		| "Meshes"
		| "Particles"
		| "Services & Storage"
		| "Misc"
		| "Unclassified";
	/** By class. */
	Children: SceneAnalysisEntry[];
}

/** How many instances of each kind there are. */
interface InstanceCompositionResult extends SceneAnalysisEntry {
	Name: "InstanceComposition";
	Children: InstanceCategoryComposition[];
}

/** The memory of one service's scripts of one kind. */
interface ScriptGroupMemory extends SceneAnalysisEntry {
	Name: "ModuleScripts" | "Scripts";
	/** By script. */
	Children: SceneAnalysisEntry[];
}

/** The memory of one service's scripts. */
interface ScriptServiceMemory extends SceneAnalysisEntry {
	Children: ScriptGroupMemory[];
}

/** The memory of scripts, in bytes. */
interface ScriptMemoryResult extends SceneAnalysisEntry {
	Name: "ScriptMemory";
	Children: ScriptServiceMemory[];
}

/** Triangles and draw calls. */
interface TriangleSizes {
	Triangles: number;
	Drawcalls: number;
}

/** What one render pass draws. */
interface RenderPassComposition {
	Name:
		| "Opaque"
		| "Transparent"
		| "Terrain"
		| "Grass"
		| "UI"
		| "Decal"
		| "Cloud"
		| "GenericPostProcess"
		| "SSAO"
		| "DOF"
		| "Particles"
		| "Sky"
		| "Shadows"
		| "Undefined";
	Sizes: TriangleSizes;
}

/** What is drawn, by render pass. */
interface TriangleCompositionResult {
	Name: "TriangleComposition";
	Sizes: TriangleSizes;
	Children: RenderPassComposition[];
}

/** The instances outside the data model that one script holds. */
interface UnparentedScriptInstances extends SceneAnalysisEntry {
	/** By class. */
	Children: SceneAnalysisEntry[];
}

/** The instances outside the data model that scripts still hold. */
interface UnparentedInstancesResult extends SceneAnalysisEntry {
	Name: "UnparentedInstances";
	Children: UnparentedScriptInstances[];
}

// --- Coverage and the debugger

/** How often one function ran. */
interface FunctionCoverage {
	Name: string;
	Line: number;
	Hits: number;
}

/** How often the code of one script ran. */
interface ScriptCoverage {
	Script: Instance;
	/** The hits of each line, -1 where a line never ran or was left out, and of each function. */
	readonly GetHits: () => LuaTuple<[lines: number[], functions: FunctionCoverage[]]>;
}

/** Why the debugger stopped. */
interface ScriptDebugStopped {
	Reason: Enum.ScriptStoppedReason;
	ThreadIds: number[];
	/** The error, when an error stopped it. */
	ExceptionText?: string;
}

/** A breakpoint to set. */
interface ScriptBreakpoint {
	/** The first line is 1. */
	Line: number;
	Enabled?: boolean;
	/** A Luau expression that has to hold. */
	Condition?: string;
	/** Luau expressions to print. */
	LogMessage?: string;
	/** Whether to go on without a stop. */
	ContinueExecution?: boolean;
}

/** Whether a breakpoint was set, and where. */
interface ScriptBreakpointResult {
	Verified: boolean;
	Line: number;
	/** Why it was not set. */
	Message?: string;
}

/** What an expression gave in the debugger. */
interface ScriptEvaluateResult {
	Result: string;
	Type: string;
	/** Above 0 when `GetVariables` can look inside. */
	VariablesReference: number;
}

/** A variable in the debugger. */
interface ScriptVariable {
	Name: string;
	Value: string;
	Type: string;
	Scope: Enum.ScriptVariableScope;
	/** Above 0 when `GetVariables` can look inside. */
	VariablesReference: number;
}

/** One call on the stack. */
interface DebugStackFrame {
	Id: number;
	Name: string;
	ScriptPath: string;
	Line: number;
}

/** The stack of a stopped thread, the innermost call first. */
interface DebugStackTraceResult {
	Frames: DebugStackFrame[];
	/** When the stack is read in parts. */
	TotalFrames?: number;
}

/** A stopped thread. */
interface ScriptDebugThread {
	Id: number;
	Name: string;
}

// --- Script editor

/** A line and a byte offset in it. */
interface ScriptPosition {
	line: number;
	character: number;
}

/** A span of text in a script, without its end. */
interface ScriptRange {
	start: ScriptPosition;
	end: ScriptPosition;
}

/** One replacement in a batch of edits. */
interface ScriptTextEdit {
	NewText: string;
	StartLine: number;
	StartCharacter: number;
	EndLine: number;
	EndCharacter: number;
}

/** A span of a script that was replaced, and the new text. */
interface TextDocumentChange {
	range: ScriptRange;
	text: string;
}

/** How to open a script in the editor. */
interface OpenScriptDocumentOptions {
	/** Opens in a preview tab. */
	Temporary?: boolean;
	/** Lines and characters count from 1. */
	HighlightRange?: { Start: { Line: number; Character: number }; End: { Line: number; Character: number } };
	/** Makes the script read-only from the start. */
	InitialReadOnlyReasons?: readonly string[];
}

/** Where the editor is completing. */
interface AutocompleteRequest {
	position: ScriptPosition;
	textDocument: { document?: ScriptDocument; script?: LuaSourceContainer };
}

/** One entry of the completion menu. */
interface AutocompleteItem {
	label: string;
	kind?: Enum.CompletionItemKind;
	tags?: Enum.CompletionItemTag[];
	detail?: string;
	documentation?: { value: string };
	overloads?: number;
	/** An `https` address on create.roblox.com. */
	learnMoreLink?: string;
	codeSample?: string;
	preselect?: boolean;
	textEdit?: { newText: string; insert?: ScriptRange; replace: ScriptRange };
}

/** The completions that the callbacks pass on. */
interface AutocompleteResponse {
	items: AutocompleteItem[];
}

/** The script that is going to be analyzed. */
interface ScriptAnalysisRequest {
	script?: LuaSourceContainer;
}

/** A warning on a span of a script. */
interface ScriptDiagnostic {
	range: ScriptRange;
	code?: string;
	message: string;
	severity?: Enum.Severity;
	codeDescription?: { href: string };
}

/** What a script analysis callback found. */
interface ScriptAnalysisResponse {
	diagnostics: ScriptDiagnostic[];
}

// --- Script profiler

/** A kind of frame task in a profile. */
interface ScriptProfilerCategory {
	Name: string;
	/** Counts from 1 into `Nodes`. */
	NodeId: number;
}

/** A node of the call graph of a profile. */
interface ScriptProfilerNode {
	/** In microseconds. */
	TotalDuration: number;
	FunctionIds?: number[];
	NodeIds?: number[];
}

/** A function in a profile. */
interface ScriptProfilerFunction {
	/** In microseconds. */
	TotalDuration: number;
	Name?: string;
	Source?: string;
	Line?: number;
	/** Bit 0 is native code, bit 1 a plugin. */
	Flags?: number;
}

/** A session of the script profiler. */
interface ScriptProfilerData {
	Version: number;
	/** In milliseconds. */
	SessionStartTime: number;
	/** In milliseconds. */
	SessionEndTime: number;
	Categories: ScriptProfilerCategory[];
	Nodes: ScriptProfilerNode[];
	Functions: ScriptProfilerFunction[];
}

// --- Social

/** An event of an experience. */
interface ExperienceEvent {
	Id: string;
	Title: string;
	Subtitle: string;
	Description: string;
	DisplayTitle: string;
	DisplaySubtitle: string;
	DisplayDescription: string;
	/** The first one is the main picture. */
	ThumbnailIds: number[];
	StartTime: TimeValueTable;
	EndTime: TimeValueTable;
	HasStarted: boolean;
	HasEnded: boolean;
	Status: Enum.ExperienceEventStatus;
	UserRsvpStatus?: Enum.RsvpStatus;
}

/** A member of a party who is in the experience. */
interface PartyMemberInfo {
	UserId: number;
	PlaceId: number;
	JobId: string;
	PrivateServerId?: string;
	ReservedServerAccessCode?: string;
}

/** Which feedback prompt to show. */
interface PromptFeedbackOptions {
	/** An item of `Enum.FeedbackType`. */
	FeedbackType?: EnumItem;
}

/** How to make a share link. */
interface LinkSharingOptions {
	/** Where the link leads once it has expired. */
	FallbackLinkId?: string;
	ExpirationSeconds?: number;
	PreviewTitle?: string;
	PreviewDescription?: string;
	PreviewAssetId?: number;
	/** Read back with `Player.GetJoinData`. */
	LaunchData?: string;
}

// --- Core scripts

/** A message of the legacy chat. */
interface MakeSystemMessageConfig {
	Text: string;
	Color?: Color3;
	Font?: Enum.Font;
	TextSize?: number;
}

/** A notification at the bottom right of the screen. */
interface SendNotificationConfig {
	Title: string;
	Text: string;
	Icon?: string;
	/** In seconds. */
	Duration?: number;
	/** Invoked with the text of the button that the player pressed. */
	Callback?: BindableFunction;
	Button1?: string;
	Button2?: string;
}

/** How the avatar context menu looks. */
interface AvatarContextMenuTheme {
	BackgroundColor?: Color3;
	BackgroundTransparency?: number;
	BackgroundImage?: string;
	BackgroundImageTransparency?: number;
	BackgroundImageScaleType?: Enum.ScaleType;
	BackgroundImageSliceCenter?: Rect;
	NameTagColor?: Color3;
	NameUnderlineColor?: Color3;
	ButtonFrameColor?: Color3;
	ButtonFrameTransparency?: number;
	ButtonColor?: Color3;
	ButtonTransparency?: number;
	ButtonHoverColor?: Color3;
	ButtonHoverTransparency?: number;
	ButtonUnderlineColor?: Color3;
	ButtonImage?: string;
	ButtonImageScaleType?: Enum.ScaleType;
	ButtonImageSliceCenter?: Rect;
	Font?: Enum.Font;
	TextColor?: Color3;
	TextScale?: number;
	LeaveMenuImage?: string;
	ScrollLeftImage?: string;
	ScrollRightImage?: string;
	SelectedCharacterIndicator?: MeshPart;
	Size?: UDim2;
	MinSize?: Vector2;
	MaxSize?: Vector2;
	AspectRatio?: number;
	AnchorPoint?: Vector2;
	OnScreenPosition?: UDim2;
	OffScreenPosition?: UDim2;
}

/** What `StarterGui.GetCore` gives, by name. */
interface GettableCores {
	PointsNotificationsActive: boolean;
	BadgesNotificationsActive: boolean;
	AvatarContextMenuEnabled: boolean;
	ChatActive: boolean;
	ChatWindowSize: UDim2;
	ChatWindowPosition: UDim2;
	ChatBarDisabled: boolean;
	GetBlockedUserIds: number[];
	PlayerBlockedEvent: BindableEvent;
	PlayerUnblockedEvent: BindableEvent;
	PlayerMutedEvent: BindableEvent;
	PlayerUnmutedEvent: BindableEvent;
	PlayerFriendedEvent: BindableEvent;
	PlayerUnfriendedEvent: BindableEvent;
	DevConsoleVisible: boolean;
	VRRotationIntensity: "Low" | "High" | "Smooth";
}

/** What `StarterGui.SetCore` takes, by name. */
interface SettableCores {
	PointsNotificationsActive: boolean;
	BadgesNotificationsActive: boolean;
	AvatarContextMenuEnabled: boolean;
	ChatActive: boolean;
	ChatWindowSize: UDim2;
	ChatWindowPosition: UDim2;
	ChatBarDisabled: boolean;
	ResetButtonCallback: boolean | BindableEvent;
	ChatMakeSystemMessage: MakeSystemMessageConfig;
	SendNotification: SendNotificationConfig;
	TopbarEnabled: boolean;
	DevConsoleVisible: boolean;
	PromptSendFriendRequest: Player;
	PromptUnfriend: Player;
	PromptBlockPlayer: Player;
	PromptUnblockPlayer: Player;
	AvatarContextMenuTarget: Player;
	AddAvatarContextMenuOption: Enum.AvatarContextMenuOption | readonly [name: string, event: BindableEvent];
	/** A custom option is removed by its name. */
	RemoveAvatarContextMenuOption: Enum.AvatarContextMenuOption | string | readonly [name: string, event: BindableEvent];
	AvatarContextMenuTheme: AvatarContextMenuTheme;
	CoreGuiChatConnections: object;
}

// --- Studio

/** A font of Studio's own settings, which the reference does not describe. */
type QFont = unknown;

/** A folder of Studio's own settings, which the reference does not describe. */
type QDir = unknown;

/** What to capture, and in what form. */
interface StudioScreenshotOptions {
	Position?: Vector2;
	CaptureSize: Vector2;
	OutputSize: Vector2;
	/** Needed when `OutputSize` differs from `CaptureSize`. */
	ResampleMode?: Enum.ResamplerMode;
	Format?: Enum.StudioCaptureScreenshotFormat;
	UICaptureMode?: Enum.UICaptureMode;
}

/** A device of your own for the device simulator. */
interface NewDeviceConfiguration {
	/** Not "default". */
	Name: string;
	Width: number;
	Height: number;
	/** In DPI. */
	PixelDensity: number;
	DeviceForm?: Enum.DeviceForm;
	ResolutionScale?: number;
	PortraitKeyboardHeight?: number;
	LandscapeKeyboardHeight?: number;
}

/** A device of the device simulator. */
interface DeviceConfiguration {
	DeviceId: string;
	Name: string;
	Width: number;
	Height: number;
	/** In DPI. */
	PixelDensity: number;
	DeviceForm: Enum.DeviceForm;
	/** Whether a user made it. */
	IsCustom: boolean;
	ResolutionScale: number;
	PortraitKeyboardHeight: number;
	LandscapeKeyboardHeight: number;
}

/** The icon of a class in the Explorer, as properties of an image label. */
interface ClassIcon {
	Image: string;
	ImageRectOffset: Vector2;
	ImageRectSize: Vector2;
}

// --- Styles

/** The conditions of a style query, by name. */
interface StyleQueryConditions {
	AspectRatioRange: NumberRange;
	MaxSize: Vector2;
	MinSize: Vector2;
	PreferredInput: Enum.PreferredInput;
	PreferredTextSize: Enum.PreferredTextSize;
	ReducedMotionEnabled: boolean;
	ViewportDisplaySize: Enum.DisplaySize;
}

// --- Terrain

/** Voxel data, by x, then y, then z. */
type VoxelArray<T> = readonly (readonly (readonly T[])[])[];

/** Voxel data that Roblox gives, with its size in voxels. */
type VoxelGrid<T> = T[][][] & { Size: Vector3 };

/** The names of the voxel channels. */
type VoxelChannelId = "SolidMaterial" | "SolidMaterialIndex" | "SolidOccupancy" | "LiquidOccupancy";

/** The channels that were read, each by x, then y, then z. */
interface VoxelChannels {
	Size: Vector3;
	SolidMaterial?: Enum.Material[][][];
	/** Material slots, 0 to 63. */
	SolidMaterialIndex?: number[][][];
	SolidOccupancy?: number[][][];
	LiquidOccupancy?: number[][][];
}

/** The channels to write. Not both `SolidMaterial` and `SolidMaterialIndex`. */
interface VoxelChannelsToWrite {
	SolidMaterial?: VoxelArray<Enum.Material>;
	SolidMaterialIndex?: VoxelArray<number>;
	SolidOccupancy?: VoxelArray<number>;
	LiquidOccupancy?: VoxelArray<number>;
}

// --- Tests

/** The settings of a test or of a suite. */
interface TestRegistrationOptions {
	Tags?: readonly string[];
	/** From 0, for no limit, to 86400. */
	TimeoutSec?: number;
}

/** Which tests to run. A test has to fit every field that is set. */
interface TestRunFilter {
	TestId?: string;
	Suite?: string;
	/** A part of the test's name, as plain text. */
	NamePattern?: string;
	/** One of these is enough. */
	IncludeTags?: readonly string[];
}

// --- Text

/** What to ask the text generator. */
interface TextGenerationRequest {
	UserPrompt?: string;
	/** From an earlier response, to go on with that conversation. */
	ContextToken?: string;
	MaxTokens?: number;
	/** A JSON Schema that the answer has to fit. */
	JsonSchema?: string;
}

/** What the text generator answered. */
interface TextGenerationResponse {
	GeneratedText: string;
	ContextToken: string;
	Model: string;
}

/** One face of a font family. */
interface FontFaceInfo {
	Name: string;
	Weight: Enum.FontWeight;
	Style: Enum.FontStyle;
}

/** A font family and its faces. */
interface FontFamilyInfo {
	Name: string;
	Faces: FontFaceInfo[];
}

// --- Tweens, users, video, input

/** Who a user is. */
interface UserInfo {
	Id: number;
	Username: string;
	DisplayName: string;
	HasVerifiedBadge: boolean;
}

/** A frame of a video. */
interface VideoSample {
	/** In seconds. */
	Time: number;
	Image: Content;
}

/** How to sample a video. */
interface VideoSamplerOptions {
	Size?: Enum.VideoSampleSize;
}

/** A turn of the wheel, a pan or a pinch. */
interface VirtualInputPointerAction {
	Wheel?: number;
	Pan?: Vector2;
	Pinch?: number;
}

// --- World

/** Which part of the cage's UV space to fill. */
interface CageTextureOptions {
	MinUVBounds?: Vector2;
	MaxUVBounds?: Vector2;
}

// --- Entries of pages

/** A place of the game. */
interface GamePlaceInfo {
	Name: string;
	PlaceId: number;
}

/** A sound in the Creator Store. */
interface AudioListing {
	Id: number;
	Title: string;
	Artist: string;
	AudioType: string;
	Description: string;
	/** In seconds. */
	Duration: number;
	Tags: string[];
	IsEndorsed: boolean;
	CreateTime: string;
	UpdateTime: string;
	Creator: { Id: number; Name: string; Type: number; IsVerifiedCreator: boolean };
}

/** A ban of a player, or its end. */
interface BanHistoryEntry {
	/** `false` when it ended a ban. */
	Ban: boolean;
	/** What the player was told. */
	DisplayReason: string;
	PrivateReason: string;
	/** In ISO 8601. */
	StartTime: string;
	/** In seconds; -1 for good. */
	Duration: number;
	/** -1 when it holds in every place of the game. */
	PlaceId: number;
}

/** A friend of a player. */
interface FriendInfo {
	Id: number;
	Username: string;
	DisplayName: string;
}

/** An outfit that a player saved. */
interface OutfitInfo {
	Id: number;
	Name: string;
	IsEditable: boolean;
}

/** Something that a player owns. */
interface AvatarInventoryItem {
	AssetId: number;
	AssetType: string;
	Name: string;
	/** In ISO 8601. */
	Created: string;
	CreatedTime: DateTime;
}

// --- Times

/** A moment by its parts, in UTC or in local time. */
interface TimeValueTable {
	Year: number;
	/** From 1 to 12. */
	Month: number;
	/** From 1 to 31. */
	Day: number;
	Hour: number;
	Minute: number;
	Second: number;
	Millisecond: number;
}

// --- Answers of callbacks

/** What to do with a player whose device was judged. */
interface PlayerDeviceTrustResult {
	Action: Enum.PlayerDeviceTrustDecision;
	/** What a rejected player reads. */
	Message?: string;
}

/** How the debugger goes on. */
interface ScriptResumeAction {
	steppedType: Enum.DebuggerResumeType;
	/** The thread to step; a step needs it. */
	threadId?: number;
}

/** Where a call takes place. */
interface CallInviteTarget {
	PlaceId: number;
	ReservedServerAccessCode: string;
}
