/** header */
/** doc a */
export declare const a: {
    x: number;
    "y-z": number;
    'q r': number;
    m(a?: string): void;
    n: (a?: string, b?: number) => string | undefined;
    p: string;
};
export type Name = "a" | "b";
export type Fn = (a: number) => void;
export type Tup = [number, string];
export type Arr = number[];
export type Obj = {
    a: number;
};
export declare function top(a: string, b?: string): string | undefined;
export declare const tt: typeof top;
export declare const f2: Fn, f3: Fn[];
export declare const o3: {
    top: typeof top;
    a: {
        x: number;
        "y-z": number;
        'q r': number;
        m(a?: string): void;
        n: (a?: string, b?: number) => string | undefined;
        p: string;
    };
};
interface I {
    a?: string;
    readonly b: number;
    c(): void;
    d?(x?: number): string;
    get e(): number;
    f: () => void;
}
export declare const o5: {
    a?: string;
    readonly b: number;
    f?: () => void;
    g?(): void;
    "x-y": number;
    'z-w': number;
};
export declare class P {
    x?: string | undefined;
    readonly y: number;
    private z?;
    constructor(x?: string | undefined, y?: number, z?: number | undefined, w?: number, v?: string);
    static s: () => number;
    get g(): number;
    set g(v: number);
    get h(): string;
    private get j();
    private set k(value);
    private static readonly u;
    private o?;
    private constructor2;
}
export declare function nt(a: number | undefined, b: string): void;
export declare function de({ a, b: [c] }: {
    a: number;
    b: number[];
}, [d]?: number[]): void;
export declare const arrow: (a: number) => number;
export declare const neg = -1, pos = 1, paren = "x";
export declare let l1: string | undefined, l2: boolean, l3: string;
export type Lit = 'a' | "é" | -1 | true;
export declare enum E {
    A = 0,
    B = "\u00E9",
    "c-d" = 1.5,
    D
}
export declare enum Em {
}
export declare const e1 = E.A, e2: E[];
export declare let e3: E;
declare const _default: {
    a: number;
};
export default _default;
export declare const u1: (a?: string | number) => string | number | undefined, u2: (a: boolean, b: string, c: I) => string | I;
export declare function asy(a: string): Promise<string>;
export declare function gen(): Generator<number, void, unknown>;
export declare const rec: () => number;
export declare abstract class Q {
    abstract get a(): number;
    abstract set a(v: number);
    protected abstract readonly x: string;
    y: number;
    ["comp"](): void;
    "quoted-name": number;
    12: number;
}
export interface Em2 {
}
export declare class Em3 {
}
export declare namespace Em4 { }
export declare const map: Map<string, number>, st: Set<number>;
export declare const v3: Vector3;
export declare function th(this: I, a: number): I;
export declare const cls: typeof P;
export declare const fnx: (a: number, ...r: string[]) => string[];
export type T1 = [
    a: number,
    b: string
];
export declare const dd: number;
export declare function ddf(): void;
export declare const nul: boolean;
export type Long = {
    a: number; /** trailing */
    /** lead */ b: string;
    c: number;
};
/** end */
