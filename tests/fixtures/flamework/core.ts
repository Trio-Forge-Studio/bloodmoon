// The macros of @flamework/core.
import { Dependency, Flamework, Modding, OnStart, Service } from "@flamework/core";

interface Item {
	name: string;
	count: number;
	tags: Set<string>;
	places: Map<string, Vector3>;
	part: Part;
	model: Model & { Head: Part };
	material: Enum.Material;
	some: Enum.Material.Air | Enum.Material.Wood;
	color: Color3;
	raw: buffer;
}

@Service()
class Shop implements OnStart {
	onStart() {}
}

export const check = Flamework.createGuard<Item>();
export const name = Flamework.id<Item>();
export const kind = Flamework.id<OnStart>();
const shop = Dependency<Shop>();
if (Flamework.implements<OnStart>(shop)) print("starts");
Flamework.addPaths("src/core.ts");
Flamework.ignite();
export const seen = Modding.inspect<{ id: Modding.Generic<Item, "id">; line: Modding.Caller<"line"> }>();
