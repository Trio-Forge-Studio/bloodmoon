export declare const a: {
    readonly a: -0x10;
    readonly b: 16;
    readonly c: -1;
    /** d */
    readonly d: "it's";
    e: (/* 1 */ x: Array<1>) => 1[];
    f: Array</* 7 */ 1>;
    /** g */
    g: number;
    h: Array<1>;
    i: (...b: [1, 2?]) => [1, (2 | undefined)?];
    j: (x?: Array<1>) => 1[];
    /** 11 */
    m: Array<1>;
    n: Array<1>;
};
export declare const b: {
    new (): {
        a: number;
        readonly b: 2;
        c: string[];
    };
};
export declare const c: {
    a: number;
    readonly b: 2;
    c: string[];
};
export declare const d: {
    new (x: Array<1>, y: Array<1> | undefined, z?: Array<1>, rest_0: 1, rest_1?: 2[] | undefined): {
        a: Array<string>;
        readonly b: "x";
        c?: Array<string>;
        d?: number | undefined;
    };
};
export declare function e<T>(t: T): {
    new (d?: Array<T>, e?: number, f?: number): {
        a: Array<string>;
        b: Array<T>;
        c: (x: T) => T;
        d: Array<T>;
        e: number;
        f: number;
    };
};
export declare const f: {
    new (d?: number[], e?: number, f?: number): {
        a: Array<string>;
        b: number[];
        c: (x: number) => number;
        d: number[];
        e: number;
        f: number;
    };
};
export declare const g: {
    a: Array<string>;
    b: Array<T>;
    c: (x: T) => T;
    d: Array<T>;
    e: number;
    f: number;
};
export declare function h(): {
    a: number;
    b: number;
};
export declare class Generic<T> {
    a: Array<T>;
    b(): {
        a: Array<T>;
    };
    c(): {
        a: Array<T>;
    };
    d(): Generic<T>;
}
export declare const i: (a: any | undefined, b: unknown | undefined, c: Array<1> | undefined, d: string | undefined, e: (1 & 2) | undefined, f: Array<1> | undefined, g: number) => number;
export declare const j: typeof i;
export declare const k: {
    new (a: any | undefined, b: unknown | undefined, c: Array<1> | undefined, d: string | undefined, e: (1 & 2) | undefined, f: Array<1> | undefined, g: number): {};
};
export declare const l: (a: number | undefined, b?: 2, ...c: [1, 2?]) => number;
export declare function m(a?: number, b?: Array<1>, ...c: [1?]): void;
export declare function n(a?: Array<1>, ...c: [...Array<1>, 2]): void;
export declare class Base<T> {
    a: Array<T>;
    b(): T[];
    c: Array<string>;
}
export declare function o<T>(t: T): {
    new (): {
        e: Array<T>;
        a: T[];
        b(): T[];
        c: Array<string>;
    };
};
export declare const p: {
    new (): {
        e: number[];
        a: Array<T>;
        b(): number[];
        c: Array<string>;
    };
};
export declare const r: {
    new (): {
        f: Array<string>;
        a: string[];
        b(): string[];
        c: Array<string>;
    };
};
export declare const q: (((a: number | undefined, b?: 2, c_0: 1, c_1?: 2 | undefined) => number) | typeof m | typeof n)[];
