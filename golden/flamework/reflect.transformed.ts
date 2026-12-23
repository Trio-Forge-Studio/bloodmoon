// Classes described without decorators.
/** @metadata reflect identifier flamework:implements */
import { Reflect as Reflect } from "@flamework/core";
import { t as t } from "@rbxts/t";
interface Described {
    /** @metadata flamework:return_type flamework:return_guard flamework:parameter_guards */
    act(count: number, name?: string): boolean;
    /** @metadata flamework:type */
    size: number;
}
class Tree implements Described {
    public size = 3;
    public act(count: number, name?: string) {
        return count > this.size && name !== undefined;
    }
    static {
        // (Flamework) Tree metadata
        Reflect["defineMetadata"](Tree, "identifier", "reflect@Tree");
        Reflect["defineMetadata"](Tree, "flamework:implements", ["reflect@Described"]);
        // (Flamework) Tree.size metadata
        Reflect["defineMetadata"](Tree, "flamework:type", "$p:number", "size");
        // (Flamework) Tree.act metadata
        Reflect["defineMetadata"](Tree, "flamework:return_type", "$p:boolean", "act");
        Reflect["defineMetadata"](Tree, "flamework:return_guard", t["boolean"], "act");
        Reflect["defineMetadata"](Tree, "flamework:parameter_guards", [
            t["number"],
            t["optional"](t["string"])
        ], "act");
    }
}
interface Size {
    size: number;
}
/** @metadata reflect flamework:parameters flamework:parameter_names flamework:parameter_guards */
class Leaf {
    constructor(public tree: Described, { size }: Size, readonly kind: string = "a") {
        print(size);
    }
    static {
        // (Flamework) Leaf metadata
        Reflect["defineMetadata"](Leaf, "flamework:parameters", [
            "reflect@Described",
            "reflect@Size",
            "$p:string"
        ]);
        Reflect["defineMetadata"](Leaf, "flamework:parameter_names", [
            "tree",
            "_binding_",
            "kind"
        ]);
        Reflect["defineMetadata"](Leaf, "flamework:parameter_guards", [
            t["interface"]({
                "act": t["callback"],
                "size": t["number"]
            }),
            t["interface"]({
                "size": t["number"]
            }),
            t["string"]
        ]);
    }
}
/** @metadata reflect * ~identifier */
class Every {
    /** @metadata * ~flamework:type */
    public list: string[] = [];
    /** @metadata * ~flamework:guard */
    public size = new Leaf(new Tree(), { size: 1 });
    static {
        // (Flamework) Every.list metadata
        Reflect["defineMetadata"](Every, "flamework:guard", t["array"](t["string"]), "list");
        // (Flamework) Every.size metadata
        Reflect["defineMetadata"](Every, "flamework:type", "reflect@Leaf", "size");
    }
}
/** @metadata reflect */
class Nothing {
    public a = 1;
    static {
    }
}
/** @metadata identifier */
class Unasked {
}
print(new Leaf(new Tree(), { size: 1 }).kind, new Nothing().a, new Unasked());
