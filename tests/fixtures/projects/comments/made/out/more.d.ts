export declare enum E1 {
    // lead
    A,// one
    /** two */
    B = 2 /* b */,/* after b */
    C /** c */,
    D
}
type U = "a" | /** in alias */ "b";
export declare function g(y: "a" | /** d */ "b", z /** z */, /* w */ w /** ww */);
export type T1 = [ /** a */
    string
];
export type T2 = [ /* a */
    string, /* b */
    number /** c */
];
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
    [k: string]: any;
}
export declare class K<T /** tp */, /* u */ U = string> {
    a /** k */: string /** t */; /** after */
    private b /** pb */;
    constructor(/** ca */ c: string, /* cb */ d?: number);
    m(/* x */ x /* y */): /** r */ string | /** s */ number;
}
export declare function un(a: string, // the a
b: number): void;
export declare const v: string /** va */, w: number /** wa */; /** end v */
