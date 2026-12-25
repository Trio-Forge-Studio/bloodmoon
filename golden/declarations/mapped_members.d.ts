type Ali = "p" | "q";
interface Opts {
    u?: 1 | 2;
    v?: 1 | 2 | undefined;
    w?: undefined | 3;
    x?: Array<string>;
    y?: Ali;
    z?: (1 | 2)[];
    n?: keyof Opts;
    o?: string & {
        a: 1;
    };
    c?: typeof opts;
    d?: any;
    e?: unknown;
    f?: undefined;
    g?: Ali | undefined;
    h?: (Ali | undefined);
    i?: null | string;
    j?: new () => Opts;
    k?: (1 | 2);
    l?: {
        a?: 1;
    };
}
declare const opts: Opts;
export declare const a: {
    u?: 1 | 2 | undefined;
    v?: 1 | 2 | undefined | undefined;
    w?: undefined | 3 | undefined;
    x?: Array<string> | undefined;
    y?: Ali | undefined;
    z?: (1 | 2)[] | undefined;
    n?: keyof Opts | undefined;
    o?: (string & {
        a: 1;
    }) | undefined;
    c?: typeof opts | undefined;
    d?: any;
    e?: unknown;
    f?: undefined | undefined;
    g?: Ali | undefined;
    h?: Ali | undefined;
    i?: null | string | undefined;
    j?: (new () => Opts) | undefined;
    k?: (1 | 2) | undefined;
    l?: {
        a?: 1;
    } | undefined;
};
export declare const b: {
    u?: 1 | 2 | undefined;
    v?: 1 | 2 | undefined | undefined;
    w?: undefined | 3 | undefined;
    x?: Array<string> | undefined;
    y?: Ali | undefined;
    z?: (1 | 2)[] | undefined;
    n?: keyof Opts | undefined;
    o?: (string & {
        a: 1;
    }) | undefined;
    c?: typeof opts | undefined;
    d?: any;
    e?: unknown;
    f?: undefined | undefined;
    g?: Ali | undefined;
    h?: Ali | undefined;
    i?: null | string | undefined;
    j?: (new () => Opts) | undefined;
    k?: (1 | 2) | undefined;
    l?: {
        a?: 1;
    } | undefined;
};
export declare const c: {
    u?: 1 | 2 | undefined;
    v?: 1 | 2 | undefined;
    w?: undefined | 3;
    x?: string[] | undefined;
    y?: Ali | undefined;
    h?: (Ali | undefined);
    l?: {
        a?: 1;
        b: Array<string>;
    } | undefined;
};
export declare const d: {
    u: 1 | 2;
    v: 1 | 2 | undefined;
    w: undefined | 3;
    x: Array<string>;
    y: Ali;
    h: (Ali | undefined);
    l: {
        a?: 1;
        b: Array<string>;
    };
};
export declare const e: {
    u: () => 1 | 2;
    v: () => 1 | 2 | undefined;
    w: () => 3 | undefined;
    x: () => string[];
    y: () => Ali;
    h: () => Ali | undefined;
    l: () => {
        a?: 1;
        b: Array<string>;
    };
};
export declare const f: {
    u: () => 1 | 2;
    v: () => 1 | 2 | undefined;
    w: () => 3 | undefined;
    x: () => string[];
    y: () => Ali;
    h: () => Ali | undefined;
    l: () => {
        a?: 1;
        b: Array<string>;
    };
};
export declare class K {
    q?: string | undefined;
    readonly r: number;
    a?: string;
    b: number;
    c?: string | undefined;
    readonly d: Array<string>;
    constructor(q?: string | undefined, r?: number);
}
export declare const g: {
    a?: string | undefined;
    b: number;
    c?: string | undefined | undefined;
    readonly d: Array<string>;
    q?: string | undefined;
    readonly r: number;
};
export declare const h: {
    a: string;
    b: number;
    c: string;
    readonly d: Array<string>;
    q: string | undefined;
    readonly r: number;
};
export declare const i: {
    a?: string | undefined;
    b: number;
    c?: string | undefined | undefined;
    d: Array<string>;
    q?: string | undefined;
    r: number;
};
export declare const j: {
    a: Ali | 1;
    b: Array<string>;
    c: Opts | undefined;
};
export declare const names1: {
    'a-b': number;
    "c-d": number;
    e: number;
    4: number;
    "6": number;
    f: number;
};
export declare const names2: {
    4: number;
    6: number;
    "a-b": number;
    "c-d": number;
    e: number;
    f: number;
    get6: number;
    "geta-b": number;
    "getc-d": number;
    gete: number;
    getf: number;
};
export declare const names3: {
    'a-b': number;
    "c-d": number;
    e: number;
    4: number;
    "6": number;
    f: number;
    get6: number;
    "geta-b": number;
    "getc-d": number;
    gete: number;
    getf: number;
};
export declare const names4: {
    get6: number;
    "geta-b": number;
    "getc-d": number;
    gete: number;
    getf: number;
};
export declare const names5: {
    'a-b': number;
    "c-d": number;
    e: number;
    "6": number;
    f: number;
};
export declare const m1: {
    m: () => void;
    o?: (() => void) | undefined;
    d?: (() => void) | undefined;
    c?: {
        x: 1;
    } | undefined | undefined;
};
export declare const m2: {
    m: () => void;
    o: () => void;
    d: () => void;
    c: {
        x: 1;
    };
};
export declare const m3: {
    m: () => void;
    o: () => void;
    d: () => void;
    c: {
        x: 1;
    };
};
export declare const k1: {
    x: number;
};
export declare const k2: {
    "": number;
    3: number;
    "a b": number;
    "it's": number;
    x: number;
};
export declare const k3: {
    [-1]?: string | undefined;
    3?: string | undefined;
    4?: string | undefined;
};
export declare const k4: {
    readonly a: "a";
    readonly b: "b";
};
export declare const k5: {
    [x: string]: number;
};
export declare const k6: <V>(v: V) => {
    x: V;
    y: V;
};
export declare const k7: {
    b: "b";
    x: number;
};
export declare const k8: {
    "a\nb": boolean;
    class: boolean;
    default: boolean;
    "q\"": boolean;
    é: boolean;
};
type Lim<S extends string> = {
    s: S;
};
export declare const t1: <U>(u: U) => U extends Set<infer U_1> ? U_1 : U extends Lim<infer S extends string> ? S : U extends [infer H, ...infer R] ? [H, R] : 0;
export declare const t2: <U>(u: U & {
    a: 1;
}) => U & {
    a: 1;
} extends infer T ? T extends U & {
    a: 1;
} ? T extends [infer H, ...infer R] ? {
    h: H;
    r: R;
} : T extends (...a: infer A) => infer R_1 ? [A, R_1] : never : never : never;
export declare const t3: <U extends object>(x: Partial<U>) => { [K in keyof Partial<U>]: Partial<U>[K]; };
export declare const t4: <U>(x: U) => {
    y: { [K in keyof U]: U[K]; };
    z: { [K_1 in keyof { [K in keyof U]: U[K]; }]: { [K in keyof U]: U[K]; }[K_1]; };
};
export declare const s1: {
    a: number;
    b?: string;
    m(): void;
    o?(): void;
    r: number;
    q?: 1 | 2;
    c?: string | undefined;
    x: Array<string>;
    n: () => void;
    d?: {
        z: 1;
    } | undefined;
};
export declare const s2: {
    a?: number | undefined;
    b?: string;
    m?: (() => void) | undefined;
    o?: (() => void) | undefined;
    r?: number | undefined;
    q?: 1 | 2;
    c?: string | undefined;
    x?: string[] | undefined;
    n?: (() => void) | undefined;
    d?: {
        z: 1;
    } | undefined;
};
export declare const s3: {
    a?: number | undefined;
    b?: string | undefined;
    m?: (() => void) | undefined;
    o?: (() => void) | undefined;
    r?: number | undefined;
    q?: 1 | 2;
    c?: string | undefined | undefined;
    x?: string[] | undefined;
    n?: (() => void) | undefined;
    d?: {
        z: 1;
    } | undefined | undefined;
};
export declare const s4: {
    a: number;
    b?: string | 2 | undefined;
    m: () => void;
    o?(): void;
    r: number;
    q?: 1 | 2;
    c?: string | 3 | undefined;
    x: Array<string>;
    n: () => void;
    d: 4;
};
export declare const s5: {
    a: number;
    m(): void;
    o?(): void;
    r: number;
    q?: 1 | 2;
    x: Array<string>;
    n: () => void;
    b?: string | 2 | undefined;
    c?: string | 3 | undefined;
    d: 4 | {
        z: 1;
    };
};
export declare const s6: {
    a: number;
    b?: string;
    m: () => void;
    o?: (() => void) | undefined;
    r: number;
    q?: 1 | 2;
    c?: string | undefined;
    x: Array<string>;
    n: () => void;
    d?: {
        z: 1;
    } | undefined;
};
export declare const s7: {
    a?: number | undefined;
    b?: string;
    m?: (() => void) | undefined;
    o?: (() => void) | undefined;
    r?: number | undefined;
    q?: 1 | 2;
    c?: string | undefined;
    x?: string[] | undefined;
    n?: (() => void) | undefined;
    d?: {
        z: 1;
    } | undefined;
    k: number;
};
export declare namespace Empty {
}
export declare namespace Short { }
export {};
