// The macros of @flamework/core.
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
import { Dependency, Flamework, Modding, OnStart, Service } from "@flamework/core";
interface Item {
    name: string;
    count: number;
    tags: Set<string>;
    places: Map<string, Vector3>;
    part: Part;
    model: Model & {
        Head: Part;
    };
    material: Enum.Material;
    some: Enum.Material.Air | Enum.Material.Wood;
    color: Color3;
    raw: buffer;
}
class Shop implements OnStart {
    onStart() { }
    static {
        // (Flamework) Shop metadata
        Reflect["defineMetadata"](Shop, "identifier", "core@Shop");
        Reflect["defineMetadata"](Shop, "flamework:implements", ["$:flamework@OnStart"]);
    }
}
// (Flamework) Shop decorators
Reflect["decorate"](Shop, "$:flamework@Service", Service, []);
export const check = Flamework.createGuard<Item>(t["interface"]({
    "name": t["string"],
    "count": t["number"],
    "tags": t["set"](t["string"]),
    "places": t["map"](t["string"], t["Vector3"]),
    "part": t["instanceIsA"]("Part"),
    "model": t["intersection"](t["instanceIsA"]("Model"), t["children"]({
        "Head": t["instanceIsA"]("Part")
    })),
    "material": t["enum"](Enum["Material"]),
    "some": t["literal"](Enum["Material"]["Wood"], Enum["Material"]["Air"]),
    "color": t["Color3"],
    "raw": t["typeof"]("buffer")
}) as never);
export const name = "core@Item" as never as string;
export const kind = "$:flamework@OnStart" as never as string;
const shop = Flamework["resolveDependency"]<Shop>("core@Shop" as never);
if (Flamework["_implements"]<OnStart>(shop, "$:flamework@OnStart" as never))
    print("starts");
Flamework["_addPaths"]([
    [
        "ReplicatedStorage",
        "TS",
        "core"
    ]
] as never);
Flamework.ignite();
export const seen = Modding.inspect<{
    id: Modding.Generic<Item, "id">;
    line: Modding.Caller<"line">;
}>({ "id": "core@Item" as never, "line": 29 as never } as never);
