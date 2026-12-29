export declare enum E1 {
    A = 0,// one
    /** two */
    B = 2,/* after b */
    C = 3 /** c */,
    D = 4
}
interface U {
    u: "a" | /** in member */ "b";
}
export declare const f: (x: U, y: "a" | /** d */ "b" /** e */) => U;
export declare function g(y: "a" | /** d */ "b", z?: number /** z */, /* w */ w /** ww */?: number): "a" | "b";
export declare const h: typeof g;
export declare const k: (y: U, ...[a, b]: [ /** r *//** r */ string, number]) => readonly [U, {
    readonly m: "a" | /** as */ "b";
}];
export type T1 = [ /** a *//** a */ string];
export type T2 = [/* a */ string, /* b */ number /** c */];
export type T3 = [
    string,
    number /** c */
    /** end */
/** end */
];
export type T4 = {
    a: string;
};
export interface I1 {
    a /** k */: string /** t */; /** after */
    b: number;
    /** ret */
    f(): string /** s */;
    g(): string; /** gs */
    new (): void;
    [/** i */ k: string]: any;
}
export declare class K<T /** tp */, /* u */ U = string> {
    private c;
    a /** k */: string /** t */; /** after */
    private b /** pb */;
    constructor(/** ca */ c: string, /* cb */ d?: number);
    m(/* x */ x?: number): /** r */ string | /** s */ number;
}
export declare function un(a: string, // the a
b: number): void;
export declare const v: string /** va */, w: number /** wa */; /** end v */
export declare let s: "a" | "b" /** sv */;
export declare const lit = 5 /** lv */;
export {};
