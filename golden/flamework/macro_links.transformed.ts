// Macros whose metadata names something with `{@link}`.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
interface Caller<M> {
    _flamework_macro_caller: M;
}
interface Thing {
    size: number;
}
declare namespace Tools {
    /** @metadata macro {@link id intrinsic-inline} */
    function id<T>(id?: Generic<T, "id">): string;
    /** @metadata macro {@link line intrinsic-inline} */
    function line(line?: number | Caller<"line">): number;
    /** @metadata macro intrinsic-arg-shift */
    function second(first: unknown, value?: unknown): void;
}
/** @metadata macro {@link options intrinsic-const} */
declare function constant(options: unknown, line?: Caller<"line">): void;
const name = "macro_links@Thing" as never as string;
const more = ["macro_links@Thing" as never as string, (24 as never as number) + 1, 1 + (24 as never as number), 1 < (24 as never as number), 24 as never as number < 2];
print(("macro_links@Thing" as never as string).size(), -(25 as never as number), "macro_links@Thing" as never as string === name, `a ${"macro_links@Thing" as never as string}`);
print(26 as never as number > 1 ? "macro_links@Thing" as never as string : name, ("macro_links@Thing" as never as string)!, ("macro_links@Thing" as never as string));
print(3 as number, 27 as never as number as unknown, { ...{ a: "macro_links@Thing" as never as string } }, (27 as never as number) * 2 - (27 as never as number));
print(name || "macro_links@Thing" as never as string, name && "macro_links@Thing" as never as string, 28 as never as number | 1, (28 as never as number) - 1);
const get = () => "macro_links@Thing" as never as string;
print(get, more);
Tools.second(more);
Tools.second(/* kept */ more);
constant("a", 33 as never);
constant({ a: name }, 34 as never);
constant([1, name], 35 as never);
constant(1, 36 as never);
export function use() {
    return "macro_links@Thing" as never as string;
}
