export type Name = "a" | "b";
export type Pair = [number, string];
export type List = string[];
export type Maybe<T> = T | undefined;
export type Two<T> = [T, T];
export interface Has {
    name: Name;
    maybe?: Name;
    m2: Maybe<Name>;
    list: List;
    names: Name[];
    arr: Array<Name | undefined>;
    pair: Pair;
    fn: (n: Name) => Pair;
}
export declare const a1: Name, a2: Name, a3: Maybe<Name>, a4: List, a5: Name[], a6: (Name | undefined)[], a7: Pair, a8: (n: Name) => Pair;
export declare const b1: Map<Name, List>, b2: Map<string, Name | undefined>, b3: Name[], b4: Set<Pair[]>;
export declare const c1: Name, c2: Maybe<number>, c3: Two<Name>;
export declare function f1(): Name;
export declare const f2: () => Name, f3: (x: Name | undefined) => Name | undefined, f4: (x: Maybe<string>) => Maybe<string>;
export declare const o: {
    n: Name;
    x: Name;
    y: Name;
    z: Map<Name, List>;
};
export declare class K {
    p: Name;
    q: Name;
    static r: Pair;
    s(): Name;
    t(): Name;
}
export declare const same: Pair[];
export declare const u1: string | Name[] | undefined, v1: number | Has | null, w1: (() => void) | undefined;
declare const _default: Name;
export default _default;
