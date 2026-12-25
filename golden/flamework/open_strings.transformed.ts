// `string & {}`, which keeps the literals beside it apart for an editor, in guards, ids and lists.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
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
export const isName = guard<Name>(t["union"](t["string"], t["literal"]("a", "b")) as never);
export const isOpen = guard<Open>(t["string"] as never);
export const isSize = guard<Size>(t["union"](t["number"], t["literal"](1)) as never);
export const isTurned = guard<{} & string>(t["string"] as never);
export const isMaybe = guard<Name | undefined>(t["optional"](t["union"](t["string"], t["literal"]("a", "b"))) as never);
export const isProps = guard<Props>(t["interface"]({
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
export const isList = guard<Array<string & {}>>(t["array"](t["string"]) as never);
export const isMap = guard<Map<Name, Size>>(t["map"](t["union"](t["string"], t["literal"]("a", "b")), t["union"](t["number"], t["literal"](1))) as never);
export const isKeys = guard<keyof Record<Name, 1>>(t["union"](t["string"], t["literal"]("a", "b")) as never);
export const isBrand = guard<string & {
    readonly brand: 1;
}>(t["string"] as never);
export const isPair = guard<Name | {
    a: Name;
}>(t["unionList"]([
    t["string"],
    t["interface"]({
        "a": t["union"](t["string"], t["literal"]("a", "b"))
    }),
    t["literal"]("a", "b")
]) as never);
interface Marked {
    [key: string & {
            readonly brand: 1;
        }]: number;
}
interface Own extends Marked {
    a: string & {};
}
export const isKeyed = guard<{
    [key: string & {}]: number;
}>(t["map"](t["string"], t["number"]) as never);
export const isCounted = guard<Record<number & {}, Name>>(t["map"](t["number"], t["union"](t["string"], t["literal"]("a", "b"))) as never);
export const isMarked = guard<Marked>(t["map"](t["string"], t["number"]) as never);
export const isOwn = guard<Own>(t["intersection"](t["interface"]({
    "a": t["string"]
}), t["map"](t["string"], t["number"])) as never);
export const isBranded = guard<Record<string & {
    readonly brand: 1;
}, number>>(t["map"](t["string"], t["number"]) as never);
export const isBoth = guard<Record<Name, number> & {
    c: number;
}>(t["intersection"](t["intersection"](t["interface"]({
    "a": t["number"],
    "b": t["number"]
}), t["map"](t["string"], t["number"])), t["interface"]({
    "c": t["number"]
})) as never);
export const isPlain = guard<"a" | (string & NonNullable<unknown>)>(t["union"](t["string"], t["literal"]("a")) as never);
/** @metadata macro */
export function name<T>(id?: Generic<T, "text">, shape?: Generic<T, "guard">) {
    return [id, shape];
}
name<Name>("Name" as never, t["union"](t["string"], t["literal"]("a", "b")) as never);
name<Open>("Open" as never, t["string"] as never);
name<Size>("Size" as never, t["union"](t["number"], t["literal"](1)) as never);
