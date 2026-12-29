// The guard of a spread union: its members in TypeScript's order, whichever of them was read first.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;
interface B {
    n: string;
}
interface A {
    n: number;
}
declare const first: B;
declare const either: B | A;
const spread = { ...either };
const after = { m: first.n, ...either };
guard<typeof spread>(t["union"](t["interface"]({
    "n": t["number"]
}), t["interface"]({
    "n": t["string"]
})) as never);
guard<typeof after>(t["union"](t["interface"]({
    "n": t["number"],
    "m": t["string"]
}), t["interface"]({
    "n": t["string"],
    "m": t["string"]
})) as never);
export {};
