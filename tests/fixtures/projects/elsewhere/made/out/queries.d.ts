declare const inner: {
    q: number;
};
export declare const pub: {
    p: {
        q: number;
    };
};
declare class K {
    a: number;
}
export declare class Kp {
    b: number;
}
declare enum En {
    A = 0,
    B = 1
}
export declare enum Ep {
    A = 0,
    B = 1
}
declare function fn(x: number): number;
export declare function fp(x: number): number;
declare const arrow: (x: number) => number;
declare const un: number | string;
declare const lit: "a";
declare namespace Sp {
    const v: number;
}
export declare const r1: {
    a: (typeof inner)[];
    b: typeof inner | undefined;
    c: (typeof inner)["q"];
    d: keyof typeof inner;
    e: readonly (typeof inner)[];
    f?: typeof inner;
    g: (typeof inner);
};
export declare const r2: {
    a: (typeof arrow)[];
    b: typeof arrow | undefined;
    c: typeof arrow;
    d: [typeof arrow, x: typeof arrow, ...(typeof arrow)[]];
    e: [q?: typeof arrow];
    f: [(typeof un)?];
    g?: typeof arrow;
};
export declare const r3: {
    a: (typeof un)[];
    b: typeof un | undefined;
    c: typeof un & {};
    d: typeof lit;
    e: `${typeof lit}x`;
    f?: typeof un;
    g: typeof lit | 1;
};
export declare const r4: {
    a: typeof pub;
    b: typeof Kp;
    e: typeof Ep;
    f: typeof fp;
    g: typeof Ep.A;
};
export declare const r5: {
    a(x: typeof inner): typeof inner;
    b: (x: typeof inner) => typeof arrow;
    c: new (x: typeof inner) => typeof inner;
    d: Pick<typeof inner, "q">;
    e: { [K in keyof typeof inner]: (typeof inner)[K]; };
    f: Array<typeof inner>;
};
export declare const r6: {
    a: typeof Sp.v;
    b: typeof pub.p;
};
export declare const r7: {
    a: typeof K;
};
export declare const r8: {
    a: typeof En;
};
export declare const r9: {
    a: typeof fn;
};
export declare const r10: {
    a: typeof En.A;
};
export interface Ri {
    a: typeof inner;
}
export type Rt = {
    a: typeof inner;
};
export declare function rf(x: typeof inner, y?: typeof inner): {
    z: typeof inner;
};
export declare const r11: {
    fn: typeof fn;
    a: (typeof fn)[];
    b: typeof fn | undefined;
};
declare function twice(x: number): number;
declare function twice(x: string): string;
export declare const r12: {
    twice: typeof twice;
};
declare const listed: {
    q: number;
};
declare class Listed {
    a: number;
}
export { listed as l1, listed as l2, Listed as L1, Listed as L2, Listed };
export declare const r13: {
    a: typeof listed;
    b: typeof Listed;
    c: Listed;
};
