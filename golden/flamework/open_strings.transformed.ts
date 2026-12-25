// `string & {}`, which keeps the literals beside it apart for an editor, in guards, ids and lists.
import {} from "@rbxts/t";
import { Flamework, Modding } from "@flamework/core";
import { t } from "@rbxts/t";
type Name = "a" | "b" | (string & {});
type Size = 1 | (number & {});
type Open = string & {};
interface Props {
    name?: Name;
    open: Open;
    size: Size;
    names: Array<Name>;
    table: Record<Name, number>;
    pair: [
        Name,
        Size?
    ];
    either: (string & {}) | (number & {}) | undefined;
}
export const isName = Flamework.createGuard<Name>(t["union"](t["string"], t["literal"]("a", "b")) as never);
export const isOpen = Flamework.createGuard<Open>(t["string"] as never);
export const isSize = Flamework.createGuard<Size>(t["union"](t["number"], t["literal"](1)) as never);
export const isTurned = Flamework.createGuard<{} & string>(t["string"] as never);
export const isMaybe = Flamework.createGuard<Name | undefined>(t["optional"](t["union"](t["string"], t["literal"]("a", "b"))) as never);
export const isProps = Flamework.createGuard<Props>(t["interface"]({
    "name": t["optional"](t["union"](t["string"], t["literal"]("a", "b"))),
    "open": t["string"],
    "size": t["union"](t["number"], t["literal"](1)),
    "names": t["array"](t["union"](t["string"], t["literal"]("a", "b"))),
    "table": t["intersection"](t["interface"]({
        "a": t["number"],
        "b": t["number"]
    }), t["map"](t["string"], t["number"])),
    "pair": t["strictArray"](t["union"](t["string"], t["literal"]("a", "b")), t["optional"](t["union"](t["number"], t["literal"](1)))),
    "either": t["optional"](t["union"](t["string"], t["number"]))
}) as never);
export const isList = Flamework.createGuard<Array<string & {}>>(t["array"](t["string"]) as never);
export const isMap = Flamework.createGuard<Map<Name, Size>>(t["map"](t["union"](t["string"], t["literal"]("a", "b")), t["union"](t["number"], t["literal"](1))) as never);
export const isKeys = Flamework.createGuard<keyof Record<Name, 1>>(t["union"](t["string"], t["literal"]("a", "b")) as never);
export const isBrand = Flamework.createGuard<string & {
    readonly brand: 1;
}>(t["string"] as never);
export const isPair = Flamework.createGuard<Name | {
    a: Name;
}>(t["unionList"]([
    t["string"],
    t["interface"]({
        "a": t["union"](t["string"], t["literal"]("a", "b"))
    }),
    t["literal"]("a", "b")
]) as never);
export const isPlain = Flamework.createGuard<"a" | (string & NonNullable<unknown>)>(t["union"](t["string"], t["literal"]("a")) as never);
export const text = "open_strings@Props" as never as string;
/** @metadata macro */
export function name<T>(id?: Modding.Generic<T, "text">, guard?: Modding.Generic<T, "guard">) {
    return [id, guard];
}
name<Name>("Name" as never, t["union"](t["string"], t["literal"]("a", "b")) as never);
name<Open>("Open" as never, t["string"] as never);
name<Size>("Size" as never, t["union"](t["number"], t["literal"](1)) as never);
print(t.string(name));
