declare const S: unique symbol;
declare const T: unique symbol;
declare const k = "key";
declare const n = 5;
declare const q = "a-b";
declare namespace N {
    const s: unique symbol;
    const w = "w";
}
declare enum E {
    A = "aa",
    B = 3
}
export declare class C<V> {
    [S]: V;
    [k]: number;
    [n]?: string;
    [q](x: number): number;
    readonly [N.s] = 2;
    [N.w]: number;
    ["lit"]: number;
    static [T]: number;
    private [E.A];
    [E.B]: number;
}
export type I<T> = T extends {
    [S]: infer V;
} ? V : never;
export interface J {
    [S]: string;
    readonly [k]?: number;
    [N.w](x: 1): void;
}
export declare function f(): {
    [S]: number;
    key: number;
    5: number;
    w: string;
};
export declare const o: {
    [S]: number;
    key: number;
};
export {};
