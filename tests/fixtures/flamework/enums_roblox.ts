// Roblox's enums, whole and in part. Needs the real declarations.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;

interface Look {
	material: Enum.Material;
	axis?: Enum.Axis;
	one: Enum.Axis.X;
	some: Enum.Axis.Z | Enum.Axis.X;
	two: Enum.Axis | Enum.NormalId;
	mixed: Enum.Axis.Y | "left" | undefined | Vector3;
}
guard<Look>();
guard<Enum.Axis>();
guard<Enum.NormalId.Top | Enum.NormalId.Left | Enum.Axis>();
guard<EnumItem>();
id<Enum.Axis.X>();
