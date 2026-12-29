// Guards for types that hold unique symbols, which only mark a type: there are none in Luau.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
declare const MARK: unique symbol;
declare const OTHER: unique symbol;
interface Marked {
    readonly _mark: unique symbol;
}
interface Item extends Marked {
    name: string;
    readonly kind: typeof MARK;
}
interface Loose {
    readonly kind?: typeof MARK;
    either: typeof MARK | typeof OTHER;
    named: string | typeof MARK;
}
guard<Marked>(t["interface"]({}) as never);
guard<Item>(t["interface"]({
    "name": t["string"]
}) as never);
guard<Loose>(t["interface"]({
    "kind": t["none"],
    "either": t["none"],
    "named": t["string"]
}) as never);
guard<Boolean>(t["interface"]({}) as never);
guard<Array<Boolean>>(t["array"](t["interface"]({})) as never);
guard<Boolean | undefined>(t["optional"](t["interface"]({})) as never);
guard<Boolean | string>(t["union"](t["string"], t["interface"]({})) as never);
guard<{
    done: Boolean;
    count: number;
}>(t["interface"]({
    "done": t["interface"]({}),
    "count": t["number"]
}) as never);
guard<typeof MARK | string>(t["string"] as never);
guard<typeof MARK | undefined>(t["none"] as never);
guard<typeof MARK | typeof OTHER>(t["none"] as never);
guard<symbol | number>(t["number"] as never);
guard<symbol | boolean | "a">(t["union"](t["boolean"], t["literal"]("a")) as never);
guard<string & Marked>(t["string"] as never);
guard<Item & {
    more: number;
}>(t["intersection"](t["interface"]({
    "name": t["string"]
}), t["interface"]({
    "more": t["number"]
})) as never);
