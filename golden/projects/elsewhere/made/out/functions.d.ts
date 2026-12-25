declare namespace N {
    function f(x: number): number;
    export function g(x: number): number;
    export const o: {
        f: typeof f;
        g: typeof g;
    };
    export {};
}
export declare namespace M {
    function f(x: number): number;
    export function g(x: number): number;
    export const o: {
        f: typeof f;
        g: typeof g;
        a: (typeof f)[];
        u: typeof f | undefined;
    };
    export {};
}
declare function me(x: number): {
    me: typeof me;
    x: number;
};
declare function gen<T>(x: T): T;
export declare const p: {
    f: (x: number) => number;
    g: typeof N.g;
};
export declare const p2: {
    f: (x: number) => number;
    g: typeof M.g;
    a: ((x: number) => number)[];
    u: ((x: number) => number) | undefined;
};
export declare const p3: {
    N: typeof N.g;
};
export declare const p4: {
    me: typeof me;
};
export declare const p5: typeof me;
export declare const p6: {
    gen: typeof gen;
};
export default function (x: string): string;
export {};
