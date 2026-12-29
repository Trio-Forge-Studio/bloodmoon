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
declare function text<T>(meta?: Generic<T, "text">): string;
// Two objects that one generic function returns: sorted by what stands for its type parameter, not by which was made first.
export function lit<T>(x: T) {
    return { made: x };
}
export function spread<T>(x: T) {
    return { ...{ a: 1 }, made: x };
}
export function nested<T>(x: T) {
    return { made: { deep: x } };
}
export function twice<T>(x: T) {
    return lit(lit(x));
}
export function both<A, B>(x: A, y: B) {
    return { x, y };
}
export function arrow<T>(x: T) {
    const give = () => ({ made: x });
    return give();
}
export class Box<T> {
    constructor(readonly x: T) { }
    shown() {
        return { made: this.x };
    }
}
export const firsts = [lit(1), lit("a"), spread(1), spread("a"), nested(1), twice(1), both("a", 1), arrow(1), new Box(1).shown()];
export const isLit = guard<ReturnType<typeof lit<string>> | ReturnType<typeof lit<number>>>(t["union"](t["interface"]({
    "made": t["string"]
}), t["interface"]({
    "made": t["number"]
})) as never);
export const isSpread = guard<ReturnType<typeof spread<string>> | ReturnType<typeof spread<number>>>(t["union"](t["interface"]({
    "a": t["number"],
    "made": t["string"]
}), t["interface"]({
    "a": t["number"],
    "made": t["number"]
})) as never);
export const isEither = guard<ReturnType<typeof lit<string>> | ReturnType<typeof lit<number>> | undefined>(t["optional"](t["union"](t["interface"]({
    "made": t["string"]
}), t["interface"]({
    "made": t["number"]
}))) as never);
export const isNested = guard<ReturnType<typeof nested<string>> | ReturnType<typeof nested<number>>>(t["union"](t["interface"]({
    "made": t["interface"]({
        "deep": t["string"]
    })
}), t["interface"]({
    "made": t["interface"]({
        "deep": t["number"]
    })
})) as never);
export const isTwice = guard<ReturnType<typeof twice<string>> | ReturnType<typeof twice<number>>>(t["union"](t["interface"]({
    "made": t["interface"]({
        "made": t["string"]
    })
}), t["interface"]({
    "made": t["interface"]({
        "made": t["number"]
    })
})) as never);
export const isBoth = guard<ReturnType<typeof both<string, string>> | ReturnType<typeof both<string, number>>>(t["union"](t["interface"]({
    "x": t["string"],
    "y": t["string"]
}), t["interface"]({
    "x": t["string"],
    "y": t["number"]
})) as never);
export const isArrow = guard<ReturnType<typeof arrow<string>> | ReturnType<typeof arrow<number>>>(t["union"](t["interface"]({
    "made": t["string"]
}), t["interface"]({
    "made": t["number"]
})) as never);
export const isShown = guard<ReturnType<Box<string>["shown"]> | ReturnType<Box<number>["shown"]>>(t["union"](t["interface"]({
    "made": t["string"]
}), t["interface"]({
    "made": t["number"]
})) as never);
export const litText = text<ReturnType<typeof lit<string>> | ReturnType<typeof lit<number>>>("{ made: string; } | { made: number; }" as never);
