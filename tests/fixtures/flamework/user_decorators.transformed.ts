// Macros that are decorators, or stand in one, on classes that Flamework describes and others.
import {} from "@flamework/core";
import { t as t } from "@rbxts/t";
import { Modding, Reflect } from "@flamework/core";
import { BaseComponent, Component } from "@flamework/components";
type Parts<T extends Item<any, any, any>> = T extends Item<infer A, infer I, infer D> ? [
    A,
    I,
    D
] : never;
interface Asked<T extends Item = Item> {
    attributes: Required<{
        [K in keyof Parts<T>[0]]: Modding.Generic<Parts<T>[0][K], "guard">;
    }>;
    instance: Modding.Generic<Parts<T>[1], "guard">;
    data: Modding.Generic<Parts<T>[2], "guard">;
}
/**
 * Registers an item.
 * @metadata reflect identifier flamework:implements flamework:parameters injectable macro
 */
export const Sold = <T extends Item>(config?: {
    tag?: string;
}, asked?: Modding.Many<Asked<T>>) => {
    return (target: abstract new (...args: never[]) => T) => Reflect.defineMetadata(target, config?.tag ?? "none", asked);
};
/** @metadata macro */
function id<T>(meta?: Modding.Generic<T, "id">): string {
    return meta as never;
}
/** @metadata macro */
function Named<T>(meta?: Modding.Generic<T, "id">, text?: Modding.Generic<T, "text">) {
    return (target: object) => print(target, meta, text);
}
/** @metadata macro */
function Kept<T>(meta?: Modding.Generic<T, "guard">) {
    return (target: object, key: string) => print(target, key, meta);
}
/** Not one, but it may hold some. */
function Tagged(tag: string) {
    return (target: object) => print(target, tag);
}
function Marked(tag: string) {
    return (target: object, key: string) => print(target, key, tag);
}
function from(tag: string) {
    print(tag);
    return class {
        public tag = tag;
    };
}
export abstract class Item<A extends object = {}, I extends Instance = Instance, D extends {} = {}> extends BaseComponent<A, I> {
    protected abstract data(): D;
    static {
        // (Flamework) Item metadata
        Reflect["defineMetadata"](Item, "identifier", "user_decorators@Item");
    }
}
// (Flamework) Item decorators
Reflect["decorate"](Item, "$c:components@Component", Component, [
    {
        "attributes": {},
        "instanceGuard": t["instanceIsA"]("Instance")
    }
]);
@Sold({ tag: "plain" }, { "attributes": {} as never, "instance": t["instanceIsA"]("Instance") as never, "data": t["any"] as never } as never)
export class Plain extends Item<{}, Instance> {
    protected data() {
        return {};
    }
    static {
        // (Flamework) Plain metadata
        Reflect["defineMetadata"](Plain, "identifier", "user_decorators@Plain");
    }
}
@Sold({ tag: id<Plain>("user_decorators@Plain" as never) }, { "attributes": { "size": t["number"] as never, "title": t["optional"](t["string"]) as never } as never, "instance": t["instanceIsA"]("Part") as never, "data": t["interface"]({
        "gold": t["number"]
    }) as never } as never)
export class Filled extends Item<{
    size: number;
    title?: string;
}, Part, {
    gold: number;
}> {
    protected data() {
        return { gold: 1 };
    }
    static {
        // (Flamework) Filled metadata
        Reflect["defineMetadata"](Filled, "identifier", "user_decorators@Filled");
    }
}
// Beside one of Flamework's own, before and after it.
@Named<Plain>("user_decorators@Plain" as never, "Plain" as never)
@Tagged(id<Filled>("user_decorators@Filled" as never))
export class Both extends BaseComponent<{
    count: number;
}> {
    @Kept<number>(t["number"] as never)
    public first = 1;
    @Marked(id<Plain>("user_decorators@Plain" as never))
    public second = id<Filled>("user_decorators@Filled" as never);
    @Kept<{
        at: Vector3;
    }>(t["interface"]({
        "at": t["Vector3"]
    }) as never)
    @Marked("third")
    public third() { }
    static {
        // (Flamework) Both metadata
        Reflect["defineMetadata"](Both, "identifier", "user_decorators@Both");
    }
}
// (Flamework) Both decorators
Reflect["decorate"](Both, "$c:components@Component", Component, [
    { tag: "both", "attributes": {
            "count": t["number"]
        } }
]);
// One that Flamework says nothing of.
@Named<Plain>("user_decorators@Plain" as never, "Plain" as never)
@Tagged(id<Filled>("user_decorators@Filled" as never))
export class Bare {
    @Kept<string>(t["string"] as never)
    public first = "a";
    @Marked(id<Plain>("user_decorators@Plain" as never))
    public second() { }
}
// What a class extends is only looked at in one that Flamework says nothing of.
@Tagged("near")
export class Near extends from(id<Plain>("user_decorators@Plain" as never)) {
}
/** @metadata reflect identifier */
export class Far extends from(id<Plain>()) {
    static {
        // (Flamework) Far metadata
        Reflect["defineMetadata"](Far, "identifier", "user_decorators@Far");
    }
}
