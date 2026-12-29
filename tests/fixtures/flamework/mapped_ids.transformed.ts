// The identifiers of types that are mapped, or have no name of their own.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
export interface Alpha {
    hp: number;
    inner: {
        deep: string;
    };
}
type Mine<T> = {
    [K in keyof T]: [
        T[K]
    ];
};
type Mapped = {
    [K in "a" | "b"]: K;
};
type Boxed<T> = {
    value: T;
};
type Keyed<K extends string> = {
    [P in K]: number;
};
interface Holder {
    mapped: {
        [K in "x"]: number;
    };
    loose: {
        [key: string]: number;
    };
}
print(id<Partial<Alpha>>("@rbxts/compiler-types:types/typeUtils@$p:error" as never), id<Readonly<Alpha>>("@rbxts/compiler-types:types/typeUtils@$p:error" as never), id<Required<Alpha>>("@rbxts/compiler-types:types/typeUtils@$p:error" as never));
print(id<Pick<Alpha, "hp">>("@rbxts/compiler-types:types/typeUtils@$p:error" as never), id<Omit<Alpha, "hp">>("@rbxts/compiler-types:types/typeUtils@$p:error" as never));
print(id<Record<"a" | "b", number>>("@rbxts/compiler-types:types/typeUtils@$p:error" as never), id<Record<string, number>>("@rbxts/compiler-types:types/typeUtils@$p:error" as never), id<Partial<Record<string, number>>>("@rbxts/compiler-types:types/typeUtils@$p:error" as never));
print(id<Mine<Alpha>>("mapped_ids@$p:error" as never), id<Mapped>("mapped_ids@$p:error" as never), id<Keyed<"one">>("mapped_ids@$p:error" as never), id<Mine<Boxed<number>>>("mapped_ids@$p:error" as never));
print(id<Holder["mapped"]>("mapped_ids@$p:error" as never), id<Holder["loose"]>("mapped_ids@$p:error" as never));
// Those over an array are an array, and those over a union one for each member.
print(id<Readonly<Array<number>>>("@rbxts/compiler-types:types/Array@ReadonlyArray" as never), id<Partial<number>>("$p:number" as never));
// Those that are not mapped.
print(id<Boxed<number>>("mapped_ids@$p:error" as never), id<Alpha["inner"]>("mapped_ids@$p:error" as never), id<{
    hp: number;
}>("mapped_ids@$p:error" as never));
print(id<{
    [key: string]: number;
}>("mapped_ids@$p:error" as never), id<{
    [key: number]: Alpha;
}>("mapped_ids@$p:error" as never));
print(id<new () => Alpha>("mapped_ids@$p:error" as never), id<() => void>("mapped_ids@$p:error" as never));
const alpha: Alpha = { hp: 1, inner: { deep: "a" } };
const plain = { alpha, more: 1 };
const partial: Partial<Alpha> = {};
print(id<typeof alpha>("mapped_ids@Alpha" as never), id<typeof plain>("mapped_ids@$p:error" as never), id<typeof partial>("@rbxts/compiler-types:types/typeUtils@$p:error" as never), id<typeof plain.alpha.inner>("mapped_ids@$p:error" as never));
function within<T extends Partial<Alpha>>(value: T) {
    print(value, id<{
        [K in keyof T]: number;
    }>("mapped_ids@$p:error" as never), id<Mine<T>>("mapped_ids@$p:error" as never));
}
within(partial);
