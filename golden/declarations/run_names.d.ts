declare const some: string;
declare const count: number;
declare const sy: symbol;
declare const N: {
    k: string;
    n: number;
};
declare let uu: string | number;
export declare const a1: {
    [some]: number;
    [count]: string;
    [count]: string;
    lit: boolean;
    plain: number;
};
export declare const a2: {
    [some]: number;
    plain: number;
};
export declare const a3: {
    [x: string]: number;
};
export declare const a4: {
    [N.k]: number;
    [N.n]: number;
    [N.n]: number;
};
export declare const a6: {
    readonly [some]: 1;
};
export declare const a5: {
    [some]: () => number;
    [N.k]: () => number;
};
export declare const a7: {
    plain: number;
    z: number;
};
export declare const a8: {
    [some]: number;
    [some]: string;
};
export declare const a9: {
    [some]: {
        [count]: number;
    };
};
export declare const b1: {
    [uu]: number;
};
export declare const b2: {
    [sy]: number;
};
export declare function f(): {
    [x: string]: number;
};
export declare function g(p: string): {
    [p]: number;
};
export declare function h<T extends string>(p: T): {
    [p]: number;
};
export declare const b3: ({
    [some]: number;
} | {
    [some]: string;
})[];
export declare let b5: {
    [some]: undefined;
    [N.k]: null;
};
export declare const b7: {
    [x: string]: number;
};
export declare const b8: {
    [x: string]: number;
};
export declare const b9: {
    [count]: number;
    a: number;
    3: string;
};
export declare const d1: {
    [some]: number;
    plain: number;
};
export declare const d2: {
    plain: number;
};
export declare const d3: {
    b: number;
};
export declare const d4: {
    plain: number;
    b: number;
};
export declare const d5: {
    [x: string]: number;
    b: number;
};
export declare const d6: {
    [some]: number;
    [count]: boolean;
    [count]: boolean;
    [sy]: string;
    c: number;
};
export declare function id<T>(x: T): T;
export declare const d8: {
    [some]: number;
};
export declare const d9: ({
    [some]: number;
    b?: undefined;
} | {
    b: number;
})[];
export declare const e1: {
    [some]: number[];
    [N.k]: () => {
        [some]: number;
    };
};
export declare const e2: {
    [sy]: () => number;
};
export declare let e3: {
    [some]: 1;
    [count]: "a";
    [count]: "a";
};
export declare const e4: {
    [x: string]: number;
};
declare enum En {
    A = 0,
    B = 1
}
declare const en: En;
export declare const e5: {
    [en]: number;
};
export declare const e6: {
    [some]: number;
    0: number;
};
export declare const e7: {
    [some]: number;
    plain: number;
};
export declare function k<T>(v: T): {
    [some]: T;
};
export declare const e8: {
    [some]: T;
};
declare let v: string;
export declare const p1: (p: string) => {
    [x: string]: number;
};
export declare const p2: (p: string) => {
    [x: string]: number;
};
export declare const p3: {
    m(p: string): {
        [x: string]: number;
    };
    n: (p: string) => {
        [x: string]: number;
    };
};
export declare class P {
    m(p: string): {
        [p]: number;
    };
    f: (p: string) => {
        [x: string]: number;
    };
    constructor(p: string);
    get g(): {
        [x: string]: number;
    };
}
export declare function p4(p: string): (q: string) => {
    [x: string]: number;
};
export declare function p5(p: string): (q: string) => {
    [x: string]: number;
};
export declare function p6(p: string): (q: string) => {
    [p]: number;
};
export declare const i7: {
    [v]: number;
};
export declare function p7(): {
    [k]: number;
} | undefined;
export declare const p8: {
    [x: string]: number;
}[];
export declare function p9({ z }: {
    z: string;
}): {
    [z]: number;
};
export declare function p10(o: {
    z: string;
}): {
    [o.z]: number;
};
export declare const n1: {
    [x: string]: number;
}, n2: {
    [x: string]: number;
}, n3: {
    [v]: number;
};
export declare const c1: {
    /** a doc */
    [v]: number;
    /** another */
    [count]: number;
    /** another */
    [count]: number;
};
export declare const c2: {
    /** own */ [v /** out */] /** after */: number; /** end */
};
export declare const m1: {
    [v]: (a: string) => number;
    [count]: <T>(x: T, ...r: T[]) => T;
    [count]: <T>(x: T, ...r: T[]) => T;
};
export declare const t1: readonly [{
    readonly [v]: 1;
}];
export declare const o1: {
    [v]: string | undefined;
    lit: number;
};
export {};
