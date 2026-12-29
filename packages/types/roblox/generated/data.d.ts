// Written by packages/types/write.mjs: do not edit it. What the reference leaves open is said in packages/types/known/.
// From the engine reference of Roblox (https://github.com/Roblox/creator-docs, 544668251d73, Studio 0.751.0.7511605), (c) Roblox Corporation,
// under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changed by us: turned into TypeScript, descriptions cut
// short, types made more exact. Roblox has no part in this file.
/** The names of the brick colors. */
type BrickColorName = "White" | "Grey" | "Light yellow" | "Brick yellow" | "Light green (Mint)" | "Light reddish violet" | "Pastel Blue" | "Light orange brown" | "Nougat" | "Bright red" | "Med. reddish violet" | "Bright blue" | "Bright yellow" | "Earth orange" | "Black" | "Dark grey" | "Dark green" | "Medium green" | "Lig. Yellowich orange" | "Bright green" | "Dark orange" | "Light bluish violet" | "Transparent" | "Tr. Red" | "Tr. Lg blue" | "Tr. Blue" | "Tr. Yellow" | "Light blue" | "Tr. Flu. Reddish orange" | "Tr. Green" | "Tr. Flu. Green" | "Phosph. White" | "Light red" | "Medium red" | "Medium blue" | "Light grey" | "Bright violet" | "Br. yellowish orange" | "Bright orange" | "Bright bluish green" | "Earth yellow" | "Bright bluish violet" | "Tr. Brown" | "Medium bluish violet" | "Tr. Medi. reddish violet" | "Med. yellowish green" | "Med. bluish green" | "Light bluish green" | "Br. yellowish green" | "Lig. yellowish green" | "Med. yellowish orange" | "Br. reddish orange" | "Bright reddish violet" | "Light orange" | "Tr. Bright bluish violet" | "Gold" | "Dark nougat" | "Silver" | "Neon orange" | "Neon green" | "Sand blue" | "Sand violet" | "Medium orange" | "Sand yellow" | "Earth blue" | "Earth green" | "Tr. Flu. Blue" | "Sand blue metallic" | "Sand violet metallic" | "Sand yellow metallic" | "Dark grey metallic" | "Black metallic" | "Light grey metallic" | "Sand green" | "Sand red" | "Dark red" | "Tr. Flu. Yellow" | "Tr. Flu. Red" | "Gun metallic" | "Red flip/flop" | "Yellow flip/flop" | "Silver flip/flop" | "Curry" | "Fire Yellow" | "Flame yellowish orange" | "Reddish brown" | "Flame reddish orange" | "Medium stone grey" | "Royal blue" | "Dark Royal blue" | "Bright reddish lilac" | "Dark stone grey" | "Lemon metalic" | "Light stone grey" | "Dark Curry" | "Faded green" | "Turquoise" | "Light Royal blue" | "Medium Royal blue" | "Rust" | "Brown" | "Reddish lilac" | "Lilac" | "Light lilac" | "Bright purple" | "Light purple" | "Light pink" | "Light brick yellow" | "Warm yellowish orange" | "Cool yellow" | "Dove blue" | "Medium lilac" | "Slime green" | "Smoky grey" | "Dark blue" | "Parsley green" | "Steel blue" | "Storm blue" | "Lapis" | "Dark indigo" | "Sea green" | "Shamrock" | "Fossil" | "Mulberry" | "Forest green" | "Cadet blue" | "Electric blue" | "Eggplant" | "Moss" | "Artichoke" | "Sage green" | "Ghost grey" | "Plum" | "Olivine" | "Laurel green" | "Quill grey" | "Crimson" | "Mint" | "Baby blue" | "Carnation pink" | "Persimmon" | "Maroon" | "Daisy orange" | "Pearl" | "Fog" | "Salmon" | "Terra Cotta" | "Cocoa" | "Wheat" | "Buttermilk" | "Mauve" | "Sunrise" | "Tawny" | "Cashmere" | "Khaki" | "Lily white" | "Seashell" | "Burgundy" | "Cork" | "Burlap" | "Beige" | "Oyster" | "Pine Cone" | "Fawn brown" | "Hurricane grey" | "Cloudy grey" | "Linen" | "Copper" | "Medium brown" | "Bronze" | "Flint" | "Dark taupe" | "Burnt Sienna" | "Institutional white" | "Mid gray" | "Really black" | "Really red" | "Deep orange" | "Alder" | "Dusty Rose" | "Olive" | "New Yeller" | "Really blue" | "Navy blue" | "Deep blue" | "Cyan" | "CGA brown" | "Magenta" | "Pink" | "Teal" | "Toothpaste" | "Lime green" | "Camo" | "Grime" | "Lavender" | "Pastel light blue" | "Pastel orange" | "Pastel violet" | "Pastel blue-green" | "Pastel green" | "Pastel yellow" | "Pastel brown" | "Royal purple" | "Hot pink";
/** A reward that can be granted to users upon watching rewarded video ads. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/AdReward) */
interface AdReward {
	readonly _nominal_AdReward: unique symbol;
}
/** The `Axes` data type is for the `ArcHandles` class to control which rotation axes are currently enabled. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Axes) */
interface Axes {
	readonly _nominal_Axes: unique symbol;
	/** Whether the back face is included. */
	readonly Back: boolean;
	/** Whether the bottom face is included. */
	readonly Bottom: boolean;
	/** Whether the front face is included. */
	readonly Front: boolean;
	/** Whether the left face is included. */
	readonly Left: boolean;
	/** Whether the right face is included. */
	readonly Right: boolean;
	/** Whether the top face is included. */
	readonly Top: boolean;
	/** Whether the X axis is enabled. */
	readonly X: boolean;
	/** Whether the Y axis is enabled. */
	readonly Y: boolean;
	/** Whether the Z axis is enabled. */
	readonly Z: boolean;
}
interface AxesConstructor {
	/** Creates a new Axes using list of axes and/or faces. NormalIds (faces) are converted to the corresponding axes. */
	new (...axes: (Enum.Axis | Enum.NormalId)[]): Axes;
}
declare const Axes: AxesConstructor;
/** A data type that provides a predefined list of named colors. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/BrickColor) */
interface BrickColor {
	readonly _nominal_BrickColor: unique symbol;
	/** The `Color3` associated with the `BrickColor`. */
	readonly Color: Color3;
	/** The name associated with the `BrickColor`. */
	readonly Name: BrickColorName;
	/** The unique number that identifies the `BrickColor`. */
	readonly Number: number;
	/** The blue component of the `BrickColor` (between 0 and 1). */
	readonly b: number;
	/** The green component of the `BrickColor` (between 0 and 1). */
	readonly g: number;
	/** The name associated with the `BrickColor`. @deprecated This property is functionally equivalent to `BrickColor.Name`. */
	readonly name: BrickColorName;
	/** The unique number that identifies the `BrickColor`. @deprecated This property is functionally equivalent to `BrickColor.Number`. */
	readonly number: number;
	/** The red component of the `BrickColor` (between 0 and 1). */
	readonly r: number;
}
interface BrickColorConstructor {
	/** Returns the "Black" `BrickColor`. */
	readonly Black: () => BrickColor;
	/** Returns the "Bright blue" `BrickColor`. */
	readonly Blue: () => BrickColor;
	/** Returns the "Dark stone grey" `BrickColor`. */
	readonly DarkGray: () => BrickColor;
	/** Returns the "Medium stone grey" `BrickColor`. */
	readonly Gray: () => BrickColor;
	/** Returns the "Dark green" `BrickColor`. */
	readonly Green: () => BrickColor;
	/** Returns a random `BrickColor`. @deprecated This function is functionally equivalent to `BrickColor.random()`. */
	readonly Random: () => BrickColor;
	/** Returns the "Bright red" `BrickColor`. */
	readonly Red: () => BrickColor;
	/** Returns the "White" `BrickColor`. */
	readonly White: () => BrickColor;
	/** Returns the "Bright yellow" `BrickColor`. */
	readonly Yellow: () => BrickColor;
	/** Constructs a `BrickColor` from its numerical index. */
	new (val: number): BrickColor;
	/** Constructs the closest `BrickColor` that can be matched to the specified RGB components. */
	new (r: number, g: number, b: number): BrickColor;
	/** Constructs a `BrickColor` from its name. */
	new (name: BrickColorName): BrickColor;
	/** Constructs the closest `BrickColor` that can be matched to the specified `Color3`. */
	new (color: Color3): BrickColor;
	/** Constructs a `BrickColor` from its palette index. */
	readonly palette: (paletteValue: number) => BrickColor;
	/** Returns a random `BrickColor`. */
	readonly random: () => BrickColor;
}
declare const BrickColor: BrickColorConstructor;
/** A data type that represents both a 3D position and orientation. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/CFrame) */
interface CFrame {
	readonly _nominal_CFrame: unique symbol;
	/** The forward-direction component of the `CFrame` object's orientation, equivalent to the negated form of `ZVector`. */
	readonly LookVector: Vector3;
	/** The 3D position of the `CFrame`. */
	readonly Position: Vector3;
	/** The right-direction component of the `CFrame` object's orientation. */
	readonly RightVector: Vector3;
	/** A copy of the `CFrame` with no translation. */
	readonly Rotation: CFrame;
	/** The up-direction component of the `CFrame` object's orientation. */
	readonly UpVector: Vector3;
	/** The X coordinate of the position. */
	readonly X: number;
	/** Equivalent to `RightVector`. */
	readonly XVector: Vector3;
	/** The Y coordinate of the position. */
	readonly Y: number;
	/** Equivalent to `UpVector`. */
	readonly YVector: Vector3;
	/** The Z coordinate of the position. */
	readonly Z: number;
	/** The Z component of the `CFrame` object's orientation. Equivalent to the third column of the rotation matrix. */
	readonly ZVector: Vector3;
	/** The forward-direction component of the `CFrame` object's orientation, equivalent to the negated form of `ZVector`. @deprecated This property is functionally equivalent to `CFrame.LookVector`. */
	readonly lookVector: Vector3;
	/** The 3D position of the `CFrame`. @deprecated This property is functionally equivalent to `CFrame.Position`. */
	readonly p: Vector3;
	/** The right-direction component of the `CFrame` object's orientation. @deprecated This property is functionally equivalent to `CFrame.RightVector`. */
	readonly rightVector: Vector3;
	/** The up-direction component of the `CFrame` object's orientation. @deprecated This property is functionally equivalent to `CFrame.UpVector`. */
	readonly upVector: Vector3;
	/** The X coordinate of the position. @deprecated This property is functionally equivalent to `CFrame.X`. */
	readonly x: number;
	/** The Y coordinate of the position. @deprecated This property is functionally equivalent to `CFrame.Y`. */
	readonly y: number;
	/** The Z coordinate of the position. @deprecated This property is functionally equivalent to `CFrame.Z`. */
	readonly z: number;
	/** Returns the angle, in radians, between the orientation of one `CFrame` and another. */
	AngleBetween(other: CFrame): number;
	/** Returns `true` if the other `CFrame` is sufficiently close to this `CFrame` in both position and rotation. */
	FuzzyEq(other: CFrame, epsilon?: number): boolean;
	/** Returns the values `x`, `y`, `z`, `R00`, `R01`, `R02`, `R10`, `R11`, `R12`, `R20`, `R21`, and `R22`, where `x` `y` `z` represent the position of the `CFrame` and `R00`‑`R22` represent its 3&times;3 rotation matrix. */
	GetComponents(): LuaTuple<[number, number, number, number, number, number, number, number, number, number, number, number]>;
	/** Returns the inverse of the `CFrame`. */
	Inverse(): CFrame;
	/** Returns a `CFrame` interpolated between itself and `goal` by the fraction `alpha`. */
	Lerp(goal: CFrame, alpha: number): CFrame;
	/** Returns an orthonormalized copy of the `CFrame`. */
	Orthonormalize(): CFrame;
	/** Receives one or more `Vector3` objects and returns them transformed from world to object space. */
	PointToObjectSpace(point: Vector3): Vector3;
	PointToObjectSpace(...points: Vector3[]): LuaTuple<Vector3[]>;
	/** Receives one or more `Vector3` objects and returns them transformed from object to world space. */
	PointToWorldSpace(point: Vector3): Vector3;
	PointToWorldSpace(...points: Vector3[]): LuaTuple<Vector3[]>;
	/** Returns a tuple containing a unit `Vector3` axis and a rotation angle in radians. */
	ToAxisAngle(): LuaTuple<[Vector3, number]>;
	/** Returns approximate angles that could be used to generate the `CFrame` using the optional `RotationOrder`. */
	ToEulerAngles(order?: EnumInput<Enum.RotationOrder>): LuaTuple<[number, number, number]>;
	/** Returns the approximate angles (in radians) that could be used to generate the `CFrame` using `RotationOrder.XYZ`. */
	ToEulerAnglesXYZ(): LuaTuple<[number, number, number]>;
	/** Returns the approximate angles (in radians) that could be used to generate the `CFrame` using `RotationOrder.YXZ`. */
	ToEulerAnglesYXZ(): LuaTuple<[number, number, number]>;
	/** Receives one or more `CFrame` objects and returns them transformed from world to object space. */
	ToObjectSpace(frame: CFrame): CFrame;
	ToObjectSpace(...frames: CFrame[]): LuaTuple<CFrame[]>;
	/** Returns the approximate angles (in radians) that could be used to generate the `CFrame` using the YXZ rotation order. */
	ToOrientation(): LuaTuple<[number, number, number]>;
	/** Receives one or more `CFrame` objects and returns them transformed from object to world space. */
	ToWorldSpace(frame: CFrame): CFrame;
	ToWorldSpace(...frames: CFrame[]): LuaTuple<CFrame[]>;
	/** Receives one or more `Vector3` objects and returns them rotated from world to object space. */
	VectorToObjectSpace(vector: Vector3): Vector3;
	VectorToObjectSpace(...vectors: Vector3[]): LuaTuple<Vector3[]>;
	/** Receives one or more `Vector3` objects and returns them rotated from object to world space. */
	VectorToWorldSpace(vector: Vector3): Vector3;
	VectorToWorldSpace(...vectors: Vector3[]): LuaTuple<Vector3[]>;
	/** Equivalent to `CFrame:GetComponents()`. */
	components(): LuaTuple<[number, number, number, number, number, number, number, number, number, number, number, number]>;
	/** Returns the inverse of the `CFrame`. @deprecated This method is functionally equivalent to `CFrame:Inverse()`. */
	inverse(): CFrame;
	/** Returns a `CFrame` interpolated between itself and `goal` by the fraction `alpha`. @deprecated This method is functionally equivalent to `CFrame:Lerp()`. */
	lerp(goal: CFrame, alpha: number): CFrame;
	/** Receives one or more `Vector3` objects and returns them transformed from world to object space. @deprecated This method is functionally equivalent to `CFrame:PointToObjectSpace()`. */
	pointToObjectSpace(...values: Vector3[]): LuaTuple<Vector3[]>;
	/** Receives one or more `Vector3` objects and returns them transformed from object to world space. @deprecated This method is functionally equivalent to `CFrame:PointToWorldSpace()`. */
	pointToWorldSpace(...values: Vector3[]): LuaTuple<Vector3[]>;
	/** Returns a tuple containing a unit `Vector3` axis and a rotation angle in radians. @deprecated This method is functionally equivalent to `CFrame:ToAxisAngle()`. */
	toAxisAngle(): LuaTuple<[Vector3, number]>;
	/** Returns approximate angles that could be used to generate the `CFrame` using the optional `RotationOrder`. @deprecated This method is functionally equivalent to `CFrame:ToEulerAngles()`. */
	toEulerAngles(order?: EnumInput<Enum.RotationOrder>): LuaTuple<[number, number, number]>;
	/** Returns the approximate angles (in radians) that could be used to generate the `CFrame` using `RotationOrder.XYZ`. @deprecated This method is functionally equivalent to `CFrame:ToEulerAnglesXYZ()`. */
	toEulerAnglesXYZ(): LuaTuple<[number, number, number]>;
	/** Returns the approximate angles (in radians) that could be used to generate the `CFrame` using `RotationOrder.YXZ`. @deprecated This method is functionally equivalent to `CFrame:ToEulerAnglesYXZ()`. */
	toEulerAnglesYXZ(): LuaTuple<[number, number, number]>;
	/** Receives one or more `CFrame` objects and returns them transformed from world to object space. @deprecated This method is functionally equivalent to `CFrame:ToObjectSpace()`. */
	toObjectSpace(...values: CFrame[]): LuaTuple<CFrame[]>;
	/** Returns the approximate angles (in radians) that could be used to generate the `CFrame` using the YXZ rotation order. @deprecated This method is functionally equivalent to `CFrame:ToOrientation()`. */
	toOrientation(): LuaTuple<[number, number, number]>;
	/** Receives one or more `CFrame` objects and returns them transformed from object to world space. @deprecated This method is functionally equivalent to `CFrame:ToWorldSpace()`. */
	toWorldSpace(...values: CFrame[]): LuaTuple<CFrame[]>;
	/** Receives one or more `Vector3` objects and returns them rotated from world to object space. @deprecated This method is functionally equivalent to `CFrame:VectorToObjectSpace()`. */
	vectorToObjectSpace(...values: Vector3[]): LuaTuple<Vector3[]>;
	/** Receives one or more `Vector3` objects and returns them rotated from object to world space. @deprecated This method is functionally equivalent to `CFrame:VectorToWorldSpace()`. */
	vectorToWorldSpace(...values: Vector3[]): LuaTuple<Vector3[]>;
	/** `a * b` */
	mul(other: CFrame): CFrame;
	/** `a * b` */
	mul(other: Vector3): Vector3;
	/** `a + b` */
	add(other: Vector3): CFrame;
	/** `a - b` */
	sub(other: Vector3): CFrame;
}
interface CFrameConstructor {
	/** An identity `CFrame` with no translation or rotation. */
	readonly identity: CFrame;
	/** Equivalent to `fromEulerAnglesXYZ()`. */
	readonly Angles: (rx: number, ry: number, rz: number) => CFrame;
	/** Returns a rotated `CFrame` from a unit `Vector3` and a rotation in radians. */
	readonly fromAxisAngle: (v: Vector3, r: number) => CFrame;
	/** Returns a rotated `CFrame` from angles `rx`, `ry`, and `rz` in radians. Rotations are applied in the optional `RotationOrder`. */
	readonly fromEulerAngles: (rx: number, ry: number, rz: number, order?: EnumInput<Enum.RotationOrder>) => CFrame;
	/** Returns a rotated `CFrame` from angles `rx`, `ry`, and `rz` in radians using `RotationOrder.XYZ`. */
	readonly fromEulerAnglesXYZ: (rx: number, ry: number, rz: number) => CFrame;
	/** Returns a rotated `CFrame` from angles `rx`, `ry`, and `rz` in radians using `RotationOrder.YXZ`. */
	readonly fromEulerAnglesYXZ: (rx: number, ry: number, rz: number) => CFrame;
	/** Returns a `CFrame` from a translation and the columns of a rotation matrix. */
	readonly fromMatrix: (pos: Vector3, vX: Vector3, vY: Vector3, vZ?: Vector3) => CFrame;
	/** Equivalent to `fromEulerAnglesYXZ()`. */
	readonly fromOrientation: (rx: number, ry: number, rz: number) => CFrame;
	/** Returns a `CFrame` representing the orientation needed to rotate from the first `Vector3` to the second, with the position set to zero. */
	readonly fromRotationBetweenVectors: (from: Vector3, to: Vector3) => CFrame;
	/** Returns a `CFrame` with the position of the first `Vector3` and an orientation directed along the second. */
	readonly lookAlong: (at: Vector3, direction: Vector3, up?: Vector3) => CFrame;
	/** Returns a `CFrame` with the position of the first `Vector3` and an orientation pointed toward the second. */
	readonly lookAt: (at: Vector3, lookAt: Vector3, up?: Vector3) => CFrame;
	/** Returns a blank identity `CFrame`. */
	new (): CFrame;
	/** Returns a `CFrame` with no rotation with the position of the provided `Vector3`. */
	new (pos: Vector3): CFrame;
	/** Returns a `CFrame` with the position of the first `Vector3` and an orientation pointed toward the second. */
	new (pos: Vector3, lookAt: Vector3): CFrame;
	/** Returns a `CFrame` with a position comprised of the provided `x`, `y`, and `z` components. */
	new (x: number, y: number, z: number): CFrame;
	/** Returns a `CFrame` from position (`x`, `y`, `z`) and quaternion (`qX`, `qY`, `qZ`, `qW`). */
	new (x: number, y: number, z: number, qX: number, qY: number, qZ: number, qW: number): CFrame;
	/** Returns a `CFrame` from position (`x`, `y`, `z`) with an orientation specified by the rotation matrix. */
	new (x: number, y: number, z: number, r00: number, r01: number, r02: number, r10: number, r11: number, r12: number, r20: number, r21: number, r22: number): CFrame;
}
declare const CFrame: CFrameConstructor;
/** Stores parameters used in catalog searches via `AvatarEditorService:SearchCatalogAsync()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/CatalogSearchParams) */
interface CatalogSearchParams {
	readonly _nominal_CatalogSearchParams: unique symbol;
	/** An array containing `AvatarAssetType` values to filter the search by. */
	AssetTypes: Enum.AvatarAssetType[];
	/** An array containing `BundleType` values to filter the search by. */
	BundleTypes: Enum.BundleType[];
	/** The category to filter the search by. */
	CategoryFilter: Enum.CatalogCategoryFilter;
	/** Search for items created by the given creator ID. */
	CreatorId: number;
	/** Search for items with the given creator name. */
	CreatorName: string;
	/** Search for items created by the given creator type. */
	CreatorType: Enum.CreatorTypeFilter;
	/** Whether off sale items should be included in the results. */
	IncludeOffSale: boolean;
	/** Specifies the number of items to return. Accepts `10`, `28`, `30`, `60`, and `120`. Defaults to `30`. */
	Limit: number;
	/** The maximum item price to search for. */
	MaxPrice: number;
	/** The minimum item price to search for. */
	MinPrice: number;
	/** The sales type filter the search by. */
	SalesTypeFilter: Enum.SalesTypeFilter;
	/** The keyword to search for catalog results with. */
	SearchKeyword: string;
	/** The time period to use to aggregate the sort results. */
	SortAggregation: Enum.CatalogSortAggregation;
	/** The order in which to sort the results. */
	SortType: Enum.CatalogSortType;
}
interface CatalogSearchParamsConstructor {
	/** Returns a blank `CatalogSearchParams`. */
	new (): CatalogSearchParams;
}
declare const CatalogSearchParams: CatalogSearchParamsConstructor;
/** A live, query-based group of instances returned by `CollectionService:CreateCollection()`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Collection) */
interface Collection {
	readonly _nominal_Collection: unique symbol;
	/** Controls whether the collection is tracking instances and firing callbacks. */
	readonly Enabled: boolean;
	/** The query that defines the collection. */
	readonly Query: string;
	/** The instance whose descendants the collection tracks. */
	readonly Root: Instance | undefined;
	/** Destroys the collection, stopping all tracking and callbacks. */
	Destroy(): void;
	/** Calls a function once for each instance in the collection. */
	ForEach(callback: (instance: Instance) => void): void;
	/** Returns the number of instances in the collection. */
	GetCount(): number;
}
/** A color value comprised of red, green, and blue components. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Color3) */
interface Color3 {
	readonly _nominal_Color3: unique symbol;
	/** The blue value of the color. */
	readonly B: number;
	/** The green value of the color. */
	readonly G: number;
	/** The red value of the color. */
	readonly R: number;
	/** The blue value of the color. @deprecated This property is functionally equivalent to `Color3.B`. */
	readonly b: number;
	/** The green value of the color. @deprecated This property is functionally equivalent to `Color3.G`. */
	readonly g: number;
	/** The red value of the color. @deprecated This property is functionally equivalent to `Color3.R`. */
	readonly r: number;
	/** Returns the WCAG contrast ratio between a `Color3` and another color. */
	GetContrastRatio(other: Color3): number;
	/** Returns whichever candidate color has the highest contrast against a `Color3`. */
	GetContrastingColor(...values: Color3[]): Color3;
	/** Returns the relative luminance of a `Color3`. */
	GetLuminance(): number;
	/** Returns a `Color3` interpolated between two colors. */
	Lerp(color: Color3, alpha: number): Color3;
	/** Returns the hue, saturation, and value of a `Color3`. */
	ToHSV(): LuaTuple<[number, number, number]>;
	/** Returns the hex code of a `Color3`. */
	ToHex(): string;
	/** Returns a `Color3` interpolated between two colors. @deprecated This method is functionally equivalent to `Color3:Lerp()`. */
	lerp(color: Color3, alpha: number): Color3;
}
interface Color3Constructor {
	/** Returns a `Color3` from the given hue, saturation, and value components. */
	readonly fromHSV: (hue: number, saturation: number, value: number) => Color3;
	/** Returns a `Color3` from a given hex value. */
	readonly fromHex: (hex: string) => Color3;
	/** Returns a `Color3` from given components within the range of 0 to 255. */
	readonly fromRGB: (red?: number, green?: number, blue?: number) => Color3;
	/** Returns a `Color3` with the given red, green, and blue values. */
	new (red?: number, green?: number, blue?: number): Color3;
	/** Returns the hue, saturation, and value of a `Color3`. @deprecated This function is functionally equivalent to `Color3:ToHSV()`. */
	readonly toHSV: (color: Color3) => LuaTuple<[number, number, number]>;
}
declare const Color3: Color3Constructor;
/** A gradient of color values comprised of `ColorSequenceKeypoints`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/ColorSequence) */
interface ColorSequence {
	readonly _nominal_ColorSequence: unique symbol;
	/** An array of `ColorSequenceKeypoint` values in ascending order. */
	readonly Keypoints: ColorSequenceKeypoint[];
}
interface ColorSequenceConstructor {
	/** Returns a new `ColorSequence` that is entirely the specified color. */
	new (c: Color3): ColorSequence;
	/** Returns a new `ColorSequence` with `c0` as the start value and `c1` as the end value. */
	new (c0: Color3, c1: Color3): ColorSequence;
	/** Returns a new `ColorSequence` from an array of `ColorSequenceKeypoints`. */
	new (keypoints: readonly ColorSequenceKeypoint[]): ColorSequence;
}
declare const ColorSequence: ColorSequenceConstructor;
/** A color and time value that represents a keypoint in a `ColorSequence`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/ColorSequenceKeypoint) */
interface ColorSequenceKeypoint {
	readonly _nominal_ColorSequenceKeypoint: unique symbol;
	/** The relative time at which the keypoint is located. */
	readonly Time: number;
	/** The Color3 value of the keypoint. */
	readonly Value: Color3;
}
interface ColorSequenceKeypointConstructor {
	/** Returns a ColorSequenceKeypoint from the given time and color. */
	new (time: number, color: Color3): ColorSequenceKeypoint;
}
declare const ColorSequenceKeypoint: ColorSequenceKeypointConstructor;
/** Represents a reference to asset content stored externally or as an object within the place. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Content) */
interface Content {
	readonly _nominal_Content: unique symbol;
	/** A reference to a non-`nil` `Object` if `Content.SourceType` is `Object`, otherwise `nil`. */
	readonly Object: RBXObject | undefined;
	/** The source type of the contained value. */
	readonly SourceType: Enum.ContentSourceType;
	/** A URI `string` if `Content.SourceType` is `Uri`, otherwise `nil`. */
	readonly Uri: string | undefined;
}
interface ContentConstructor {
	/** An empty `Content` value with `Content.SourceType` of `None`. */
	readonly none: Content;
	/** Returns a new `Content` from a numeric asset ID. */
	readonly fromAssetId: (assetId: number) => Content;
	/** Returns a new `Content` with a strong reference to an `Object`. */
	readonly fromObject: (object: RBXObject) => Content;
	/** Returns a new `Content` with an asset URI `string` value referencing content external to the place. */
	readonly fromUri: (uri: string) => Content;
}
declare const Content: ContentConstructor;
/** A data type that represents a moment in time. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/DateTime) */
interface DateTime {
	readonly _nominal_DateTime: unique symbol;
	/** The number of seconds between January 1st, 1970 at 00:00 UTC (the Unix epoch). */
	readonly UnixTimestamp: number;
	/** The number of milliseconds between January 1st, 1970 at 00:00 UTC (the Unix epoch). */
	readonly UnixTimestampMillis: number;
	/** Returns the `DateTime` object's value in local time formatted into a string. */
	FormatLocalTime(format: string, locale: string): string;
	/** Returns the DateTime's value in UTC formatted into a string. */
	FormatUniversalTime(format: string, locale: string): string;
	/** Returns the `DateTime` as an ISO 8601 date-time string. */
	ToIsoDate(): string;
	/** Returns the components of the `DateTime` in local time. */
	ToLocalTime(): TimeValueTable;
	/** Returns the components of the `DateTime` in UTC. */
	ToUniversalTime(): TimeValueTable;
}
interface DateTimeConstructor {
	/** Returns a `DateTime` from an ISO 8601 date-time string (in UTC). */
	readonly fromIsoDate: (isoDate?: string) => DateTime;
	/** Returns a new `DateTime` using the given units from a local time. */
	readonly fromLocalTime: (year?: number, month?: number, day?: number, hour?: number, minute?: number, second?: number, millisecond?: number) => DateTime;
	/** Returns a new `DateTime` using the given units from a UTC time. */
	readonly fromUniversalTime: (year?: number, month?: number, day?: number, hour?: number, minute?: number, second?: number, millisecond?: number) => DateTime;
	/** Returns a `DateTime` representing the given Unix timestamp. */
	readonly fromUnixTimestamp: (unixTimestamp?: number) => DateTime;
	/** Returns a `DateTime` representing the given Unix timestamp in milliseconds. */
	readonly fromUnixTimestampMillis: (unixTimestampMillis?: number) => DateTime;
	/** Returns a `DateTime` representing the current moment in time. */
	readonly now: () => DateTime;
}
declare const DateTime: DateTimeConstructor;
/** Describes details for a `DockWidgetPluginGui`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/DockWidgetPluginGuiInfo) */
interface DockWidgetPluginGuiInfo {
	readonly _nominal_DockWidgetPluginGuiInfo: unique symbol;
	/** The initial pixel width of the PluginGui when floating. */
	readonly FloatingXSize: number;
	/** The initial pixel height of the PluginGui when floating. */
	readonly FloatingYSize: number;
	/** The enabled state of the `PluginGui` if it does not have a saved state from a previous session. */
	readonly InitialEnabled: boolean;
	/** If true, will override any saved enabled state with the `InitialEnabled` value. */
	readonly InitialEnabledShouldOverrideRestore: boolean;
	/** The minimum pixel height of the PluginGui. */
	readonly MinHeight: number;
	/** The minimum pixel width of the PluginGui. */
	readonly MinWidth: number;
}
interface DockWidgetPluginGuiInfoConstructor {
	/** Returns a new DockWidgetPluginGuiInfo object. */
	new (initialDockState?: EnumInput<Enum.InitialDockState>, initialEnabled?: boolean, initialEnabledShouldOverrideRestore?: boolean, floatingXSize?: number, floatingYSize?: number, minWidth?: number, minHeight?: number): DockWidgetPluginGuiInfo;
}
declare const DockWidgetPluginGuiInfo: DockWidgetPluginGuiInfoConstructor;
/** A data type containing six booleans, each representing a face of a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Faces) */
interface Faces {
	readonly _nominal_Faces: unique symbol;
	/** Whether the back face is included. */
	readonly Back: boolean;
	/** Whether the bottom face is included. */
	readonly Bottom: boolean;
	/** Whether the front face is included. */
	readonly Front: boolean;
	/** Whether the left face is included. */
	readonly Left: boolean;
	/** Whether the right face is included. */
	readonly Right: boolean;
	/** Whether the top face is included. */
	readonly Top: boolean;
}
interface FacesConstructor {
	/** Returns a `Faces` with the corresponding face of each passed `NormalId` as `true`. */
	new (...normalIds: Enum.NormalId[]): Faces;
}
declare const Faces: FacesConstructor;
/** A time-value pair used with `FloatCurve` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/FloatCurveKey) */
interface FloatCurveKey {
	readonly _nominal_FloatCurveKey: unique symbol;
	/** The key interpolation mode for the segment started by this `FloatCurveKey`. */
	readonly Interpolation: Enum.KeyInterpolationMode;
	/** The tangent to the left of this `FloatCurveKey`. */
	readonly LeftTangent: number;
	/** The tangent to the right of this `FloatCurveKey`. */
	readonly RightTangent: number;
	/** The time position of this `FloatCurveKey`. */
	readonly Time: number;
	/** The value of this `FloatCurveKey`. */
	readonly Value: number;
}
interface FloatCurveKeyConstructor {
	/** Returns a new `FloatCurveKey` from the given time and value. */
	new (time: number, value: number, interpolation?: EnumInput<Enum.KeyInterpolationMode>): FloatCurveKey;
}
declare const FloatCurveKey: FloatCurveKeyConstructor;
/** Describes the font used to render text. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Font) */
interface Font {
	readonly _nominal_Font: unique symbol;
	/** Whether the font is bold. */
	Bold: boolean;
	/** The asset ID for the font family. */
	Family: string;
	/** Whether the font is italic. */
	Style: Enum.FontStyle;
	/** How thick the text is. */
	Weight: Enum.FontWeight;
}
interface FontConstructor {
	/** Creates a `Font` from an `Font` value. */
	readonly fromEnum: (font: Enum.Font) => Font;
	/** Creates a `Font` from a numerical asset ID. */
	readonly fromId: (id: number, weight?: EnumInput<Enum.FontWeight>, style?: EnumInput<Enum.FontStyle>) => Font;
	/** Creates a `Font` from a name like `FredokaOne`. */
	readonly fromName: (name: string, weight?: EnumInput<Enum.FontWeight>, style?: EnumInput<Enum.FontStyle>) => Font;
	/** Creates a new `Font`. */
	new (family: string, weight?: EnumInput<Enum.FontWeight>, style?: EnumInput<Enum.FontStyle>): Font;
}
declare const Font: FontConstructor;
/** A lightweight, weak reference to an `Instance` that might not be available locally. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/InstanceHandle) */
interface InstanceHandle {
	readonly _nominal_InstanceHandle: unique symbol;
	/** Returns the referenced `Instance` if it's available locally, otherwise `nil`. */
	Get(): Instance | undefined;
	/** Yields until the referenced `Instance` is available locally, then returns it. */
	Wait(timeout?: number): Instance | undefined;
}
interface InstanceHandleConstructor {
	/** Returns a new `InstanceHandle` referring to the given `Instance`. */
	new (instance?: Instance): InstanceHandle;
}
declare const InstanceHandle: InstanceHandleConstructor;
/** Represents a range of numbers. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/NumberRange) */
interface NumberRange {
	readonly _nominal_NumberRange: unique symbol;
	/** The maximum value of the `NumberRange`. */
	readonly Max: number;
	/** The minimum value of the `NumberRange`. */
	readonly Min: number;
}
interface NumberRangeConstructor {
	/** Returns a new `NumberRange` with the minimum and maximum set to the `value`. */
	new (value: number): NumberRange;
	/** Returns a new `NumberRange` with the provided `minimum` and `maximum`. */
	new (minimum: number, maximum: number): NumberRange;
}
declare const NumberRange: NumberRangeConstructor;
/** A series of floats across a period of time. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/NumberSequence) */
interface NumberSequence {
	readonly _nominal_NumberSequence: unique symbol;
	/** An array of `NumberSequenceKeypoint` values in ascending order. */
	readonly Keypoints: NumberSequenceKeypoint[];
}
interface NumberSequenceConstructor {
	/** Returns a `NumberSequence` with the start and end values set to the provided `n`. */
	new (n: number): NumberSequence;
	/** Returns a `NumberSequence` of two keypoints with `n0` as the start value and `n1` as the end value. */
	new (n0: number, n1: number): NumberSequence;
	/** Returns a `NumberSequence` from an array of `NumberSequenceKeypoints`. */
	new (keypoints: readonly NumberSequenceKeypoint[]): NumberSequence;
}
declare const NumberSequence: NumberSequenceConstructor;
/** Represents keypoint within a `NumberSequence` with a particular time, value, and envelope size. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/NumberSequenceKeypoint) */
interface NumberSequenceKeypoint {
	readonly _nominal_NumberSequenceKeypoint: unique symbol;
	/** The amount of variance allowed from the value. */
	readonly Envelope: number;
	/** The relative time at which the keypoint is positioned. */
	readonly Time: number;
	/** The base value of the keypoint. */
	readonly Value: number;
}
interface NumberSequenceKeypointConstructor {
	/** Returns a keypoint with the specified time and value. */
	new (time: number, value: number): NumberSequenceKeypoint;
	/** Returns a keypoint with the specified time, value, and envelope. */
	new (time: number, value: number, envelope: number): NumberSequenceKeypoint;
}
declare const NumberSequenceKeypoint: NumberSequenceKeypointConstructor;
/** Stores parameters used in boundary-querying functions. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/OverlapParams) */
interface OverlapParams {
	readonly _nominal_OverlapParams: unique symbol;
	/** When enabled, the query will ignore all part collision properties and perform a brute-force check on every part. */
	BruteForceAllSlow: boolean;
	/** The collision group used for the operation. */
	CollisionGroup: string;
	/** An optional array of instances whose descendants will be excluded from the query. */
	ExcludeInstances: Instance[] | undefined;
	/** An array of objects whose descendants are used in filtering candidates. */
	FilterDescendantsInstances: Instance[];
	/** Determines whether the `FilterDescendantsInstances` array is used as an exclude or include list. */
	FilterType: Enum.RaycastFilterType;
	/** An optional array of instances whose descendants will be included in the query. */
	IncludeInstances: Instance[] | undefined;
	/** The maximum amount of parts to be returned by the query. */
	MaxParts: number;
	/** Determines whether the boundary-querying operation considers a part's `BasePart.CanCollide` property value over its `BasePart.CanQuery` value. */
	RespectCanCollide: boolean;
	/** Slightly increases the volume of the boundary-querying operation. */
	Tolerance: number;
	/** Adds the instances provided to `FilterDescendantsInstances`. */
	AddToFilter(instances: Instance | readonly Instance[]): void;
}
interface OverlapParamsConstructor {
	/** Returns a blank `OverlapParams` object. */
	new (): OverlapParams;
}
declare const OverlapParams: OverlapParamsConstructor;
/** Stores the info for a single control point used with the `Path2D` instance. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Path2DControlPoint) */
interface Path2DControlPoint {
	readonly _nominal_Path2DControlPoint: unique symbol;
	/** The left tangent of the `Path2DControlPoint`. */
	LeftTangent: UDim2;
	/** The position of the `Path2DControlPoint`. */
	Position: UDim2;
	/** The right tangent of the `Path2DControlPoint`. */
	RightTangent: UDim2;
}
interface Path2DControlPointConstructor {
	/** Returns an empty `Path2DControlPoint`. */
	new (): Path2DControlPoint;
	/** Returns a `Path2DControlPoint` with only the position set. */
	new (position: UDim2): Path2DControlPoint;
	/** Returns a `Path2DControlPoint` with the position, left tangent, and right tangent set. */
	new (position: UDim2, leftTangent: UDim2, rightTangent: UDim2): Path2DControlPoint;
}
declare const Path2DControlPoint: Path2DControlPointConstructor;
/** A description of the steps required to reach the next waypoint in a path. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/PathWaypoint) */
interface PathWaypoint {
	readonly _nominal_PathWaypoint: unique symbol;
	/** The action to perform at this waypoint. */
	readonly Action: Enum.PathWaypointAction;
	/** The name of the navigation area that generates this waypoint. */
	readonly Label: string;
	/** The 3D position of this waypoint. */
	readonly Position: Vector3;
}
interface PathWaypointConstructor {
	/** Returns a `PathWaypoint` object from the given `Vector3` position, `PathWaypointAction` action, and optional string label. */
	new (position?: Vector3, action?: EnumInput<Enum.PathWaypointAction>, label?: string): PathWaypoint;
}
declare const PathWaypoint: PathWaypointConstructor;
/** Describes properties that affect the physical behavior of a `BasePart`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/PhysicalProperties) */
interface PhysicalProperties {
	readonly _nominal_PhysicalProperties: unique symbol;
	/** A value between `0` and `1` denoting how absorbent the material is to `AudioEmitters`. */
	readonly AcousticAbsorption: number;
	/** The mass per unit volume of the part. */
	readonly Density: number;
	/** The amount of energy retained when colliding with another part. */
	readonly Elasticity: number;
	/** The importance of the part's `Elasticity` property when calculating the elasticity with the colliding part. */
	readonly ElasticityWeight: number;
	/** The deceleration of the part when rubbing against another part. */
	readonly Friction: number;
	/** The importance of the part's `Friction` property when calculating the friction with the colliding part. */
	readonly FrictionWeight: number;
}
interface PhysicalPropertiesConstructor {
	/** Returns a `PhysicalProperties` with the default properties for the given material. */
	new (material: EnumInput<Enum.Material>): PhysicalProperties;
	/** Returns a `PhysicalProperties` with the specified density, friction, and elasticity. */
	new (density: number, friction: number, elasticity: number): PhysicalProperties;
	/** Creates a `PhysicalProperties` container with the specified density, friction, elasticity, weight of friction, and weight of elasticity. */
	new (density: number, friction: number, elasticity: number, frictionWeight: number, elasticityWeight: number): PhysicalProperties;
	/** Creates a `PhysicalProperties` container with the specified density, friction, elasticity, weight of friction, weight of elasticity, and acoustic absorption. */
	new (density: number, friction: number, elasticity: number, frictionWeight: number, elasticityWeight: number, acousticAbsorption: number): PhysicalProperties;
}
declare const PhysicalProperties: PhysicalPropertiesConstructor;
/** Generates pseudorandom numbers and directions. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Random) */
interface Random {
	readonly _nominal_Random: unique symbol;
	/** Returns a new Random object with the same state as the original. */
	Clone(): Random;
	/** Returns a pseudorandom integer uniformly distributed over `[min, max]`. */
	NextInteger(min: number, max: number): number;
	/** Returns a pseudorandom number uniformly distributed over `[0, 1]`. */
	NextNumber(): number;
	/** Returns a pseudorandom number uniformly distributed over `[min, max]`. */
	NextNumber(min: number, max: number): number;
	/** Returns a unit vector with a pseudorandom direction. */
	NextUnitVector(): Vector3;
	/** Uniformly shuffles a table in-place. */
	Shuffle(tb: unknown[]): void;
}
interface RandomConstructor {
	/** Returns a new pseudorandom generator using an optional seed. */
	new (seed?: number): Random;
}
declare const Random: RandomConstructor;
/** Represents a line with a starting point that casts infinitely in a specific direction. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Ray) */
interface Ray {
	readonly _nominal_Ray: unique symbol;
	/** The direction vector of the `Ray`. */
	readonly Direction: Vector3;
	/** The position of the origin. */
	readonly Origin: Vector3;
	/** The `Ray` with a normalized direction (the direction has a magnitude of `1`). */
	readonly Unit: Ray;
	/** The `Ray` with a normalized direction (the direction has a magnitude of `1`). @deprecated This property is functionally equivalent to `Ray.Unit`. */
	readonly unit: Ray;
	/** Returns a `Vector3` projected onto the ray so that it is within the `Ray` line of sight. */
	ClosestPoint(point: Vector3): Vector3;
	/** Returns the distance between the given point and the closest point on the `Ray`. */
	Distance(point: Vector3): number;
}
interface RayConstructor {
	/** Returns a `Ray` with the given `Origin` and `Direction`. */
	new (origin?: Vector3, direction?: Vector3): Ray;
}
declare const Ray: RayConstructor;
/** A container for parameters used in raycasting operations. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/RaycastParams) */
interface RaycastParams {
	readonly _nominal_RaycastParams: unique symbol;
	/** When enabled, the query will ignore all part collision properties and perform a brute-force check on every part. */
	BruteForceAllSlow: boolean;
	/** The collision group used for the operation. */
	CollisionGroup: string;
	/** An optional array of instances whose descendants will be excluded from the query. */
	ExcludeInstances: Instance[] | undefined;
	/** An array of objects whose descendants are used to filter raycasting candidates. */
	FilterDescendantsInstances: Instance[];
	/** Determines whether the `FilterDescendantsInstances` array is used as an exclude or include list. */
	FilterType: Enum.RaycastFilterType;
	/** Determines whether the water material is considered when raycasting against `Terrain`. */
	IgnoreWater: boolean;
	/** An optional array of instances whose descendants will be included in the query. */
	IncludeInstances: Instance[] | undefined;
	/** Expands the cast shape uniformly in every direction. */
	Margin: number;
	/** Determines whether the raycast operation considers a part's `CanCollide` property value over its `CanQuery` value. */
	RespectCanCollide: boolean;
	/** Scales the cast shape over the length of the cast, tapering the swept volume. */
	SizeGradient: number;
	/** Adds the instances provided to `FilterDescendantsInstances`. */
	AddToFilter(instances: Instance | readonly Instance[]): void;
}
interface RaycastParamsConstructor {
	/** Returns a blank `RaycastParams`. */
	new (): RaycastParams;
}
declare const RaycastParams: RaycastParamsConstructor;
/** Stores results from a raycast operation. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/RaycastResult) */
interface RaycastResult {
	readonly _nominal_RaycastResult: unique symbol;
	/** The distance between the ray origin and the intersection point. */
	readonly Distance: number;
	/** The `BasePart` or `Terrain` cell that the ray intersected. */
	readonly Instance: BasePart;
	/** The `Material` at the intersection point. */
	readonly Material: Enum.Material;
	/** The normal vector of the intersected face. */
	readonly Normal: Vector3;
	/** The world space point at which the intersection occurred. */
	readonly Position: Vector3;
}
/** A value that represents a two-dimensional rectangle. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Rect) */
interface Rect {
	readonly _nominal_Rect: unique symbol;
	/** The height of the Rect. */
	readonly Height: number;
	/** The coordinates of the bottom-right corner. */
	readonly Max: Vector2;
	/** The coordinates of the top-left corner. */
	readonly Min: Vector2;
	/** The width of the Rect. */
	readonly Width: number;
}
interface RectConstructor {
	/** Returns a new Rect with zero `Vector2` positions. */
	new (): Rect;
	/** Returns a new Rect from the given `Vector2` positions. */
	new (min: Vector2, max: Vector2): Rect;
	/** Returns a new Rect using the first and last two arguments as coordinates for corners. */
	new (minX: number, minY: number, maxX: number, maxY: number): Rect;
}
declare const Rect: RectConstructor;
/** Describes a rectangular volume in 3D space. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Region3) */
interface Region3 {
	readonly _nominal_Region3: unique symbol;
	/** The center location and rotation of the `Region3`. */
	readonly CFrame: CFrame;
	/** The 3D size of the `Region3`. */
	readonly Size: Vector3;
	/** Expands the `Region3` to fit a grid based on the provided resolution. */
	ExpandToGrid(resolution: number): Region3;
}
interface Region3Constructor {
	/** Returns a new `Region3` using the provided vectors as boundaries. */
	new (min?: Vector3, max?: Vector3): Region3;
}
declare const Region3: Region3Constructor;
/** Represents a Region3 stored as two boundaries as opposed to position and size components. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Region3int16) */
interface Region3int16 {
	readonly _nominal_Region3int16: unique symbol;
	/** The upper bound of the `Region3int16`. */
	readonly Max: Vector3int16;
	/** The lower bound of the `Region3int16`. */
	readonly Min: Vector3int16;
}
interface Region3int16Constructor {
	/** Returns a new Region3int16 from the provided boundaries. */
	new (min?: Vector3int16, max?: Vector3int16): Region3int16;
}
declare const Region3int16: Region3int16Constructor;
/** A time-value pair used with `RotationCurve` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/RotationCurveKey) */
interface RotationCurveKey {
	readonly _nominal_RotationCurveKey: unique symbol;
	/** The key interpolation mode for the segment started by this `RotationCurveKey`. */
	readonly Interpolation: Enum.KeyInterpolationMode;
	/** The tangent to the left of this `RotationCurveKey`. */
	readonly LeftTangent: number;
	/** The tangent to the right of this `RotationCurveKey`. */
	readonly RightTangent: number;
	/** The time position of this `RotationCurveKey`. */
	readonly Time: number;
	/** The `CFrame` value of this `RotationCurveKey`. */
	readonly Value: CFrame;
}
interface RotationCurveKeyConstructor {
	/** Returns a new `RotationCurveKey` at a given time with a given `CFrame`. */
	new (time: number, cframe: CFrame, interpolation?: EnumInput<Enum.KeyInterpolationMode>): RotationCurveKey;
}
declare const RotationCurveKey: RotationCurveKeyConstructor;
/** Stores secret non-printable content. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Secret) */
interface Secret {
	readonly _nominal_Secret: unique symbol;
	/** Prepends a string to the secret content. */
	AddPrefix(prefix: string): Secret;
	/** Appends a string to the secret content. */
	AddSuffix(suffix: string): Secret;
	/** Prepends a string to the secret content. @deprecated This method is functionally equivalent to `Secret:AddPrefix()`. */
	addPrefix(prefix: string): Secret;
	/** Appends a string to the secret content. @deprecated This method is functionally equivalent to `Secret:AddSuffix()`. */
	addSuffix(suffix: string): Secret;
}
/** A set of `SecurityCapability` items. See script capabilities. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/SecurityCapabilities) */
interface SecurityCapabilities {
	readonly _nominal_SecurityCapabilities: unique symbol;
	/** Returns a new set of capabilities with zero or more additions. */
	Add(...values: Enum.SecurityCapability[]): SecurityCapabilities;
	/** Returns a new set of capabilities with the provided set added. */
	Add(capabilities: SecurityCapabilities): SecurityCapabilities;
	/** Returns whether a set of capabilities contains the specified `SecurityCapability` items. */
	Contains(...values: Enum.SecurityCapability[]): boolean;
	/** Returns whether a set of capabilities contains another set of capabilities. */
	Contains(capabilities: SecurityCapabilities): boolean;
	/** Returns a new set of capabilities with zero or more deletions. */
	Remove(...values: Enum.SecurityCapability[]): SecurityCapabilities;
	/** Returns a new set of capabilities with the provided set deleted. */
	Remove(capabilities: SecurityCapabilities): SecurityCapabilities;
}
interface SecurityCapabilitiesConstructor {
	/** Returns a new set of capabilities from the capabilities of the calling function. */
	readonly fromCurrent: () => SecurityCapabilities;
	/** Returns a new set of capabilities from zero or more `SecurityCapability` items. */
	new (...capabilities: Enum.SecurityCapability[]): SecurityCapabilities;
}
declare const SecurityCapabilities: SecurityCapabilitiesConstructor;
/** Stores parameters for `Tweens`. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/TweenInfo) */
interface TweenInfo {
	readonly _nominal_TweenInfo: unique symbol;
	/** Time of delay until the tween begins, in seconds. */
	readonly DelayTime: number;
	/** The direction in which the tween executes. */
	readonly EasingDirection: Enum.EasingDirection;
	/** The style in which the tween executes. */
	readonly EasingStyle: Enum.EasingStyle;
	/** Number of times the tween repeats. */
	readonly RepeatCount: number;
	/** Whether or not the tween interpolates in reverse tween once the initial tween completes. */
	readonly Reverses: boolean;
	/** Duration of the tween, in seconds. */
	readonly Time: number;
}
interface TweenInfoConstructor {
	/** Creates a new `TweenInfo` from the provided parameters. */
	new (time?: number, easingStyle?: EnumInput<Enum.EasingStyle>, easingDirection?: EnumInput<Enum.EasingDirection>, repeatCount?: number, reverses?: boolean, delayTime?: number): TweenInfo;
}
declare const TweenInfo: TweenInfoConstructor;
/** Represents a one-dimensional value with two components, a relative scale and an absolute offset. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/UDim) */
interface UDim {
	readonly _nominal_UDim: unique symbol;
	/** The absolute offset component of the `UDim`. */
	readonly Offset: number;
	/** The relative scale component of the `UDim`. */
	readonly Scale: number;
	/** `a + b` */
	add(other: UDim): UDim;
	/** `a - b` */
	sub(other: UDim): UDim;
}
interface UDimConstructor {
	/** Returns a `UDim` from the given components. */
	new (scale?: number, offset?: number): UDim;
}
declare const UDim: UDimConstructor;
/** Represents a two-dimensional value where each dimension is composed of a relative scale and an absolute offset. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/UDim2) */
interface UDim2 {
	readonly _nominal_UDim2: unique symbol;
	/** The Y dimension scale and offset of the `UDim2`. */
	readonly Height: UDim;
	/** The X dimension scale and offset of the `UDim2`. */
	readonly Width: UDim;
	/** The X dimension scale and offset of the `UDim2`. */
	readonly X: UDim;
	/** The Y dimension scale and offset of the `UDim2`. */
	readonly Y: UDim;
	/** Returns a `UDim2` interpolated linearly between the value and the given goal. */
	Lerp(goal: UDim2, alpha: number): UDim2;
	/** Returns a `UDim2` interpolated linearly between the value and the given goal. @deprecated This method is functionally equivalent to `UDim2:Lerp()`. */
	lerp(goal: UDim2, alpha: number): UDim2;
	/** `a + b` */
	add(other: UDim2): UDim2;
	/** `a - b` */
	sub(other: UDim2): UDim2;
}
interface UDim2Constructor {
	/** Returns a new `UDim2` with the given offset components and no scaling. */
	readonly fromOffset: (xOffset?: number, yOffset?: number) => UDim2;
	/** Returns a new `UDim2` with the given scale components and no offsets. */
	readonly fromScale: (xScale?: number, yScale?: number) => UDim2;
	/** Returns a new `UDim2` with the coordinates of two zero `UDim` components representing each axis. */
	new (): UDim2;
	/** Returns a new `UDim2` given the coordinates of the two `UDim` components representing each axis. */
	new (xScale?: number, xOffset?: number, yScale?: number, yOffset?: number): UDim2;
	/** Returns a new `UDim2` from the given `UDim` objects representing the X and Y dimensions, respectively. */
	new (x: UDim, y: UDim): UDim2;
}
declare const UDim2: UDim2Constructor;
/** Represents a user's domain-scoped identity within a specific domain. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/User) */
interface User {
	readonly _nominal_User: unique symbol;
	/** The identifier of the specific domain instance. */
	readonly DomainId: number;
	/** The type of domain that this domain user ID belongs to. */
	readonly DomainType: Enum.DomainType;
	/** The domain user ID, unique within this domain. */
	readonly Id: number;
	/** Serializes this `User` into a stable string representation. */
	ToString(): string;
}
interface UserConstructor {
	/** Creates a `User` from a domain user ID within the current experience. */
	readonly fromId: (domainUserId: number) => User;
	/** Creates a `User` from its serialized string form. */
	readonly fromString: (userString: string) => User;
}
declare const User: UserConstructor;
/** A time-value pair used with `ValueCurve` instances. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/ValueCurveKey) */
interface ValueCurveKey {
	readonly _nominal_ValueCurveKey: unique symbol;
	/** The key interpolation mode for the segment started by this `ValueCurveKey`. */
	readonly Interpolation: Enum.KeyInterpolationMode;
	/** The tangent to the left of this `ValueCurveKey`. */
	readonly LeftTangent: number;
	/** The tangent to the right of this `ValueCurveKey`. */
	readonly RightTangent: number;
	/** The time position of this `ValueCurveKey`. */
	readonly Time: number;
	/** The value of this `ValueCurveKey`. */
	readonly Value: unknown;
}
interface ValueCurveKeyConstructor {
	/** Returns a new `ValueCurveKey` from the given time and value. */
	new (time: number, value: unknown, interpolation?: EnumInput<Enum.KeyInterpolationMode>): ValueCurveKey;
}
declare const ValueCurveKey: ValueCurveKeyConstructor;
/** Represents a 2D value with direction and magnitude. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Vector2) */
interface Vector2 {
	readonly _nominal_Vector2: unique symbol;
	/** The length of the `Vector2`. */
	readonly Magnitude: number;
	/** A normalized copy of the `Vector2`. */
	readonly Unit: Vector2;
	/** The x-coordinate of the `Vector2`. */
	readonly X: number;
	/** The y-coordinate of the `Vector2`. */
	readonly Y: number;
	/** The length of the `Vector2`. @deprecated This property is functionally equivalent to `Vector2.Magnitude`. */
	readonly magnitude: number;
	/** A normalized copy of the `Vector2`. @deprecated This property is functionally equivalent to `Vector2.Unit`. */
	readonly unit: Vector2;
	/** The x-coordinate of the `Vector2`. @deprecated This property is functionally equivalent to `Vector2.X`. */
	readonly x: number;
	/** The y-coordinate of the `Vector2`. @deprecated This property is functionally equivalent to `Vector2.Y`. */
	readonly y: number;
	/** Returns a new vector from the absolute values of the original's components. */
	Abs(): Vector2;
	/** Returns the angle in radians between the two vectors. */
	Angle(other: Vector2, isSigned?: boolean): number;
	/** Returns a new vector from the ceiling of the original's components. */
	Ceil(): Vector2;
	/** Returns the cross product of the two vectors. */
	Cross(other: Vector2): number;
	/** Returns a scalar dot product of the two vectors. */
	Dot(v: Vector2): number;
	/** Returns a new vector from the floor of the original's components. */
	Floor(): Vector2;
	/** Returns `true` if the X and Y components of the other `Vector2` are within epsilon units of each corresponding component of this `Vector2`. */
	FuzzyEq(other: Vector2, epsilon?: number): boolean;
	/** Returns a `Vector2` linearly interpolated between this `Vector2` and the given goal by the given alpha. */
	Lerp(v: Vector2, alpha: number): Vector2;
	/** Returns a `Vector2` with each component as the highest among the respective components of the provided `Vector2` objects. */
	Max(...others: Vector2[]): Vector2;
	/** Returns a `Vector2` with each component as the lowest among the respective components of the provided `Vector2` objects. */
	Min(...others: Vector2[]): Vector2;
	/** Returns a new vector from the sign (-1, 0, or 1) of the original's components. */
	Sign(): Vector2;
	/** Returns a `Vector2` linearly interpolated between this `Vector2` and the given goal by the given alpha. @deprecated This method is functionally equivalent to `Vector2:Lerp()`. */
	lerp(v: Vector2, alpha: number): Vector2;
	/** `a + b` */
	add(other: Vector2): Vector2;
	/** `a - b` */
	sub(other: Vector2): Vector2;
	/** `a * b` */
	mul(other: Vector2 | number): Vector2;
	/** `a / b` */
	div(other: Vector2 | number): Vector2;
}
interface Vector2Constructor {
	/** A `Vector2` with a value of 1 on every axis. */
	readonly one: Vector2;
	/** A `Vector2` with a value of 1 on the X axis. */
	readonly xAxis: Vector2;
	/** A `Vector2` with a value of 1 on the Y axis. */
	readonly yAxis: Vector2;
	/** A `Vector2` with a magnitude of zero. */
	readonly zero: Vector2;
	/** Returns a `Vector2` from the given x and y components. */
	new (x?: number, y?: number): Vector2;
	/** Returns a `Vector2` with each component as the highest among the respective components of the provided `Vector2` objects. @deprecated This function is functionally equivalent to `Vector2:Max()`. */
	readonly max: (...values: Vector2[]) => Vector2;
	/** Returns a `Vector2` with each component as the lowest among the respective components of the provided `Vector2` objects. @deprecated This function is functionally equivalent to `Vector2:Min()`. */
	readonly min: (...values: Vector2[]) => Vector2;
}
declare const Vector2: Vector2Constructor;
/** Represents a Vector2 with signed 16-bit integers for components. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Vector2int16) */
interface Vector2int16 {
	readonly _nominal_Vector2int16: unique symbol;
	/** The x-coordinate of the `Vector2int16`. */
	readonly X: number;
	/** The y-coordinate of the `Vector2int16`. */
	readonly Y: number;
	/** The x-coordinate of the `Vector2int16`. @deprecated This property is functionally equivalent to `Vector2int16.X`. */
	readonly x: number;
	/** The y-coordinate of the `Vector2int16`. @deprecated This property is functionally equivalent to `Vector2int16.Y`. */
	readonly y: number;
	/** `a + b` */
	add(other: Vector2int16): Vector2int16;
	/** `a - b` */
	sub(other: Vector2int16): Vector2int16;
	/** `a * b` */
	mul(other: Vector2int16 | number): Vector2int16;
	/** `a / b` */
	div(other: Vector2int16 | number): Vector2int16;
}
interface Vector2int16Constructor {
	/** Returns a `Vector2int16` from the given `x` and `y` components. */
	new (x?: number, y?: number): Vector2int16;
}
declare const Vector2int16: Vector2int16Constructor;
/** Represents a 3D value with a direction and magnitude. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Vector3) */
interface Vector3 {
	readonly _nominal_Vector3: unique symbol;
	/** The length of the `Vector3`. */
	readonly Magnitude: number;
	/** A normalized copy of the `Vector3` - one that has the same direction as the original but a magnitude of `1`. */
	readonly Unit: Vector3;
	/** The X coordinate of the `Vector3`. */
	readonly X: number;
	/** The Y coordinate of the `Vector3`. */
	readonly Y: number;
	/** The Z coordinate of the `Vector3`. */
	readonly Z: number;
	/** The length of the `Vector3`. @deprecated This property is functionally equivalent to `Vector3.Magnitude`. */
	readonly magnitude: number;
	/** A normalized copy of the `Vector3` - one that has the same direction as the original but a magnitude of `1`. @deprecated This property is functionally equivalent to `Vector3.Unit`. */
	readonly unit: Vector3;
	/** The X coordinate of the `Vector3`. @deprecated This property is functionally equivalent to `Vector3.X`. */
	readonly x: number;
	/** The Y coordinate of the `Vector3`. @deprecated This property is functionally equivalent to `Vector3.Y`. */
	readonly y: number;
	/** The Z coordinate of the `Vector3`. @deprecated This property is functionally equivalent to `Vector3.Z`. */
	readonly z: number;
	/** Returns a new vector from the absolute values of the original's components. */
	Abs(): Vector3;
	/** Returns the angle in radians between the two vectors. If you provide an axis, it determines the sign of the angle. */
	Angle(other: Vector3, axis?: Vector3): number;
	/** Returns a new vector from the ceiling of the original's components. */
	Ceil(): Vector3;
	/** Returns the cross product of the two vectors. */
	Cross(other: Vector3): Vector3;
	/** Returns a scalar dot product of the two vectors. */
	Dot(other: Vector3): number;
	/** Returns a new vector from the floor of the original's components. */
	Floor(): Vector3;
	/** Returns `true` if the difference between the squared magnitude of the two vectors is within `epsilon`. `epsilon` is scaled relative to the magnitude, rather than an absolute epsilon. */
	FuzzyEq(other: Vector3, epsilon?: number): boolean;
	/** Returns a `Vector3` linearly interpolated between this `Vector3` and the given goal by the given alpha. */
	Lerp(goal: Vector3, alpha: number): Vector3;
	/** Returns a `Vector3` with each component as the highest among the respective components of the provided `Vector3` objects. */
	Max(...others: Vector3[]): Vector3;
	/** Returns a `Vector3` with each component as the lowest among the respective components of the provided `Vector3` objects. */
	Min(...others: Vector3[]): Vector3;
	/** Returns a new vector from the sign (-1, 0, or 1) of the original's components. */
	Sign(): Vector3;
	/** Returns `true` if the difference between the squared magnitude of the two vectors is within `epsilon`. `epsilon` is scaled relative to the magnitude, rather than an absolute epsilon. @deprecated This method is functionally equivalent to `Vector3:FuzzyEq()`. */
	isClose(other: Vector3, epsilon?: number): boolean;
	/** Returns a `Vector3` linearly interpolated between this `Vector3` and the given goal by the given alpha. @deprecated This method is functionally equivalent to `Vector3:Lerp()`. */
	lerp(goal: Vector3, alpha: number): Vector3;
	/** `a + b` */
	add(other: Vector3): Vector3;
	/** `a - b` */
	sub(other: Vector3): Vector3;
	/** `a * b` */
	mul(other: Vector3 | number): Vector3;
	/** `a / b` */
	div(other: Vector3 | number): Vector3;
	/** `a // b` */
	idiv(other: Vector3 | number): Vector3;
}
interface Vector3Constructor {
	/** A `Vector3` with a value of `1` on every axis. */
	readonly one: Vector3;
	/** A `Vector3` with a value of `1` on the X axis. */
	readonly xAxis: Vector3;
	/** A `Vector3` with a value of `1` on the Y axis. */
	readonly yAxis: Vector3;
	/** A `Vector3` with a value of `1` on the Z axis. */
	readonly zAxis: Vector3;
	/** A `Vector3` with a magnitude of `0`. */
	readonly zero: Vector3;
	/** Returns a new `Vector3` for the given axis. */
	readonly FromAxis: (axis: EnumInput<Enum.Axis>) => Vector3;
	/** Returns a new `Vector3` in the given direction. */
	readonly FromNormalId: (normal: EnumInput<Enum.NormalId>) => Vector3;
	/** Returns a new `Vector3` for the given axis. @deprecated This function is functionally equivalent to `Vector3.FromAxis()`. */
	readonly fromAxis: (axis: EnumInput<Enum.Axis>) => Vector3;
	/** Returns a new `Vector3` in the given direction. @deprecated This function is functionally equivalent to `Vector3.FromNormalId()`. */
	readonly fromNormalId: (normal: EnumInput<Enum.NormalId>) => Vector3;
	/** Returns a new `Vector3` from the given `x`, `y`, and `z` components. */
	new (x?: number, y?: number, z?: number): Vector3;
	/** Returns a `Vector3` with each component as the highest among the respective components of the provided `Vector3` objects. @deprecated This function is functionally equivalent to `Vector3:Max()`. */
	readonly max: (...values: Vector3[]) => Vector3;
	/** Returns a `Vector3` with each component as the lowest among the respective components of the provided `Vector3` objects. @deprecated This function is functionally equivalent to `Vector3:Min()`. */
	readonly min: (...values: Vector3[]) => Vector3;
}
declare const Vector3: Vector3Constructor;
/** A Vector3 with signed 16-bit integers for components. [Creator Hub](https://create.roblox.com/docs/reference/engine/datatypes/Vector3int16) */
interface Vector3int16 {
	readonly _nominal_Vector3int16: unique symbol;
	/** The x-coordinate of the `Vector3int16`. */
	readonly X: number;
	/** The y-coordinate of the `Vector3int16`. */
	readonly Y: number;
	/** The z-coordinate of the `Vector3int16`. */
	readonly Z: number;
	/** The x-coordinate of the `Vector3int16`. @deprecated This property is functionally equivalent to `Vector3int16.X`. */
	readonly x: number;
	/** The y-coordinate of the `Vector3int16`. @deprecated This property is functionally equivalent to `Vector3int16.Y`. */
	readonly y: number;
	/** The z-coordinate of the `Vector3int16`. @deprecated This property is functionally equivalent to `Vector3int16.Z`. */
	readonly z: number;
	/** `a + b` */
	add(other: Vector3int16): Vector3int16;
	/** `a - b` */
	sub(other: Vector3int16): Vector3int16;
	/** `a * b` */
	mul(other: Vector3int16 | number): Vector3int16;
	/** `a / b` */
	div(other: Vector3int16 | number): Vector3int16;
}
interface Vector3int16Constructor {
	/** Returns a new `Vector3int16` from the given `x`, `y`, and `z` components. */
	new (x?: number, y?: number, z?: number): Vector3int16;
}
declare const Vector3int16: Vector3int16Constructor;
/** Roblox's data types by the name that `typeOf` gives, beside Luau's own. */
interface CheckableTypes extends CheckablePrimitives {
	AdReward: AdReward;
	Axes: Axes;
	BrickColor: BrickColor;
	CFrame: CFrame;
	CatalogSearchParams: CatalogSearchParams;
	Collection: Collection;
	Color3: Color3;
	ColorSequence: ColorSequence;
	ColorSequenceKeypoint: ColorSequenceKeypoint;
	Content: Content;
	DateTime: DateTime;
	DockWidgetPluginGuiInfo: DockWidgetPluginGuiInfo;
	Enum: Enum;
	EnumItem: EnumItem;
	Enums: Enums;
	Faces: Faces;
	FloatCurveKey: FloatCurveKey;
	Font: Font;
	Instance: Instance;
	InstanceHandle: InstanceHandle;
	NumberRange: NumberRange;
	NumberSequence: NumberSequence;
	NumberSequenceKeypoint: NumberSequenceKeypoint;
	OverlapParams: OverlapParams;
	Path2DControlPoint: Path2DControlPoint;
	PathWaypoint: PathWaypoint;
	PhysicalProperties: PhysicalProperties;
	RBXScriptConnection: RBXScriptConnection;
	RBXScriptSignal: RBXScriptSignal;
	Random: Random;
	Ray: Ray;
	RaycastParams: RaycastParams;
	RaycastResult: RaycastResult;
	Rect: Rect;
	Region3: Region3;
	Region3int16: Region3int16;
	RotationCurveKey: RotationCurveKey;
	Secret: Secret;
	SecurityCapabilities: SecurityCapabilities;
	SharedTable: SharedTable;
	TweenInfo: TweenInfo;
	UDim: UDim;
	UDim2: UDim2;
	User: User;
	ValueCurveKey: ValueCurveKey;
	Vector2: Vector2;
	Vector2int16: Vector2int16;
	Vector3: Vector3;
	Vector3int16: Vector3int16;
}
