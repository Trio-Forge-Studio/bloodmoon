declare const some: string;
declare const count: number;
declare const N1: {
    k: string;
};
declare const other: string;
declare const sy: symbol;
declare function g(p: string): {
    [p]: number;
};
export declare const g1: typeof g;
declare class Q {
    readonly z: {
        [x: string]: number;
    };
    m(p: string): {
        [p]: number;
    };
    set w(p: string);
    constructor(p: string, z?: {
        [p]: number;
    });
    n: {
        [some]: number;
    };
}
export declare const q1: Q;
export declare namespace N {
    export function h(p: string): {
        [p]: number;
    };
    function k(p: string): {
        [p]: number;
    };
    export const kk: typeof k;
    const inner: string;
    export const j: {
        [inner]: number;
        [some]: number;
    };
    export {};
}
export declare const shadow: (some: string) => {
    [x: string]: number;
};
export declare function shadow2(some: string): {
    [x: string]: number;
};
export declare function shadow3(p: string): {
    x: () => {
        [other]: number;
    };
};
export declare function d1(p: string, q?: {
    [p]: number;
}): void;
export declare function d2(p: string, q?: {
    [p]: number;
}): {
    [p]: number;
};
export declare const o: {
    b: number;
};
export declare const o2: {
    [sy]: number;
};
export declare abstract class R {
    abstract a(p: string): void;
    static s(p: string): {
        [p]: number;
    };
    private r;
    ["x"](p: string): {
        [p]: number;
    };
}
export declare const res: {
    [some]: number;
    [other]: number;
};
export declare function over(p: string): object;
export declare function gen<K extends string>(p: K, v: K[]): {
    [p]: K[];
};
export declare const g5: {
    [x: string]: "a"[];
};
export declare class V {
    [some]: number;
    [other]?: string | undefined;
    [sy]: () => number;
    static x: number;
    k: number;
}
export declare class W {
    [some]: number;
    constructor();
}
export declare class W2<T> {
    [some]: T;
}
export declare class W3 {
    [k: string]: number;
}
export declare class W4 {
    [some]: number;
    [other]: number;
    protected x: number;
}
export declare class W5 {
    [some]: () => number;
}
export declare class W6 {
    static readonly [other]: "x";
    readonly [some]: 1;
    a: number;
}
export declare class W7 {
    [some]: number;
    m(): void;
}
export declare abstract class W8 {
    [some]: number;
    [other]: () => void;
}
export declare const W9: {
    new (): {
        [some]: number;
        b: number;
    };
};
export declare class X1 extends W {
    [other]: number;
}
export declare class X2 {
    static [some]: number;
}
export declare class X3 {
    [some]: number;
    b: number; /** end */
}
export declare class C {
    static [some]: string;
    [some]: number;
    [N1.k]: () => number;
    [count]: 5;
    readonly [count]: 5;
    b: number;
}
export declare class E1 {
    [some]?: number | undefined;
    [N1.k]: number;
}
export declare class X4 {
    static [some]: number;
    [count]: number;
    [k: string]: unknown;
    static [k: number]: 1;
}
export declare class X5 {
    [x: string]: number;
    ["lit"]: number;
}
export declare class X6 {
    [some]: () => void;
    [some]: (x?: number) => void;
}
export declare const m1: C;
export declare const m2: (p: string) => {
    [p]: number;
};
export declare const m3: (some: string) => (x: number) => {
    [x: string]: number;
};
export declare const m4: {
    z: number;
    b: number;
};
export declare class X7 {
    static readonly [count /** behind */]: 2;
    /** before */
    [some] /** after */: number;
}
export declare function local(): {
    [some]: number;
};
export {};
