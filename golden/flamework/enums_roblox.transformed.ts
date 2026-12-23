// Roblox's enums, whole and in part. Needs the real declarations.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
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
guard<Look>(t["interface"]({
    "material": t["enum"](Enum["Material"]),
    "axis": t["optional"](t["literalList"]([
        Enum["Axis"]["X"],
        Enum["Axis"]["Y"],
        Enum["Axis"]["Z"]
    ])),
    "one": t["literal"](Enum["Axis"]["X"]),
    "some": t["literal"](Enum["Axis"]["X"], Enum["Axis"]["Z"]),
    "two": t["literalList"]([
        Enum["Axis"]["X"],
        Enum["Axis"]["Y"],
        Enum["Axis"]["Z"],
        Enum["NormalId"]["Right"],
        Enum["NormalId"]["Top"],
        Enum["NormalId"]["Back"],
        Enum["NormalId"]["Left"],
        Enum["NormalId"]["Bottom"],
        Enum["NormalId"]["Front"]
    ]),
    "mixed": t["optional"](t["union"](t["Vector3"], t["literal"]("left", Enum["Axis"]["Y"])))
}) as never);
guard<Enum.Axis>(t["enum"](Enum["Axis"]) as never);
guard<Enum.NormalId.Top | Enum.NormalId.Left | Enum.Axis>(t["literalList"]([
    Enum["Axis"]["X"],
    Enum["Axis"]["Y"],
    Enum["Axis"]["Z"],
    Enum["NormalId"]["Top"],
    Enum["NormalId"]["Left"]
]) as never);
guard<EnumItem>(t["EnumItem"] as never);
id<Enum.Axis.X>("@rbxts/types:include/generated/enums@Enum.Axis.X" as never);
