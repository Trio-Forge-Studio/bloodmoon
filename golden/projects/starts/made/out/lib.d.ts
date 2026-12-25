type Own<T> = {
    t: T;
};
export declare class Values<T> {
    a: number;
    b: string;
    c: () => number;
    readonly d = 1;
    e: Array<T>;
    f: Own<string>;
    g: (x: T) => Array<T>;
    h: undefined;
    i: string;
    readonly j = "q";
    k: Own<T>;
    l: (x?: Array<T>) => T[];
    readonly m = "t";
    n: number;
    o: boolean;
    p?: Array<string>;
    q?: number | undefined;
    readonly r?: 1 | undefined;
    readonly s?: "a" | "b";
    readonly t: "a";
    u: {
        readonly z: Array<string>;
    };
    readonly v: "ab";
    static readonly w: Array<1>;
}
export declare class Marked {
    a?: string | undefined;
    b?: Array<string> | undefined;
    c?: () => void;
    d?: {
        a: 1;
    };
    e?: 1 & 2;
    f?: undefined;
    g?: () => number;
    h?: string;
    readonly i?: string | undefined;
    readonly j?: number;
    readonly k = 1;
    l?: number;
    m?: 1;
    n?: Array<string>;
    o?: boolean | undefined;
    p?: number | undefined;
    r?: number[] | undefined;
    s?: {
        a: Array<1>;
    } | undefined;
    t?: unknown;
    u?: any;
    v?: 1;
    readonly w?: "a'" | undefined;
    x?: Array<1> | 2;
}
export declare class Params {
    a: Array<string>;
    b: number;
    readonly c: number;
    d: Array<string>;
    readonly e: number[];
    f: (x: Array<1>) => 1[];
    g?: Array<string> | undefined;
    h: "a";
    i: Array<1> | undefined;
    j?: unknown | undefined;
    k?: any | undefined;
    l?: (() => void) | undefined;
    m?: string | undefined;
    constructor(a: Array<string>, b?: number, c?: number, d?: Array<string>, e?: number[], f?: (x: Array<1>) => 1[], g?: Array<string> | undefined, h?: "a", i?: Array<1> | undefined, j?: unknown | undefined, k?: any | undefined, l?: (() => void) | undefined, m?: string | undefined);
}
export declare class Left {
    k: number;
    l: number;
    m?: number | undefined;
    n: Array<string>;
    o?: Array<string>;
}
export declare class Right {
    k?: string | undefined;
    l?: string;
    m?: string | undefined;
    n?: Array<1>;
    o?: Array<1>;
}
export declare function same<T>(x: T): {
    [K in keyof T]: T[K];
};
export declare function part<T>(x: T): {
    [K in keyof T]?: T[K];
};
export declare function lists<T>(x: T): {
    [K in keyof T]: Array<T[K]>;
};
export declare function whole<T>(x: T): {
    [K in keyof T]-?: T[K];
};
export declare function named<T>(x: T): {
    [K in keyof T as K extends string ? `my${K}` : never]: T[K];
};
export declare function filled<T>(x: T): {
    a: (y: T | undefined, z: Array<T>) => T;
    b: (y?: T | undefined) => T;
    c: (y?: T) => T;
    d: (y?: number) => number;
    e: (y?: T) => T;
    f: (y?: T) => T | undefined;
    g: (y?: Array<1> | undefined) => T;
    h: (y?: Array<T>) => T[];
    i: (y?: Array<1>, z?: (w: T) => T) => T;
    j: (y?: Array<1>, z_0: 1[], z_1?: T | undefined) => T;
};
export {};
