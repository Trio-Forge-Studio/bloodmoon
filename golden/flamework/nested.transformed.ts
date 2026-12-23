// Macros inside other code: the rewritten calls sit in any expression or statement.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
/** @metadata macro */
declare function odd<T>(meta?: Generic<T, "nothing">): unknown;
interface Item {
    name: string;
    count?: number;
}
const checks = {
    item: guard<Item>(t["interface"]({
        "name": t["string"],
        "count": t["optional"](t["number"])
    }) as never),
    list: [guard<Item[]>(t["array"](t["interface"]({
            "name": t["string"],
            "count": t["optional"](t["number"])
        })) as never), guard<string>(t["string"] as never)],
};
function make(flag: boolean) {
    if (flag) {
        return guard<Item | undefined>(t["optional"](t["interface"]({
            "name": t["string"],
            "count": t["optional"](t["number"])
        })) as never);
    }
    const inner = (x: number) => (x > 1 ? guard<Item>(t["interface"]({
        "name": t["string"],
        "count": t["optional"](t["number"])
    }) as never) : id<Item>("nested@Item" as never));
    return inner(2);
}
for (const kind of ["a", "b"]) {
    print(kind, guard<{
        kind: "a" | "b";
    }>(t["interface"]({
        "kind": t["literal"]("a", "b")
    }) as never), id<Item>("nested@Item" as never));
}
export const shared = guard<Item>(t["interface"]({
    "name": t["string"],
    "count": t["optional"](t["number"])
}) as never);
export function use() {
    return [checks, make(true)];
}
