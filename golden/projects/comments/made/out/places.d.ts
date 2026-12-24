export type A = 
/** first */
"a"
/** second */
 | "b" /** after b */
// third
 | "c"; // end
export type B = /* c */ "a" | "b";
export type C = "a" | "b";
export type D = // the kinds
"a" | /* x */ "b" /* y */ | /** z */ "c";
export type E = [ /* a */
    string, /** b */
    number, // c
    // d
    boolean
];
export type F<T> = T extends string // is string
 ? "a" // after yes
 : 
/** doc */
"b";
export type G = Array</* x */ string /* y */>;
export type H = (/* x */ a: string /* y */, /** z */ b: number) => void;
export type I = {
    /** member */
    a: string;
    // line
    b: number;
    c /* k */: string; // tail
};
export type J = (string /* q */)[];
export type K = keyof I;
export type L = I["a" /* j */];
export type M = {
    // inside
    readonly [P in keyof I]: 
    // next
    I[P];
};
export type N = I & /* x */ {
    /** m */
    z: string;
} & /** last */ {
    y: number;
};
export type O = string;
export type P = 
/** lead 2 */
string;
export type Q = [
    /** first */
    string,
    /** second */
    number,
    // plain
    boolean
// end
];
export type R = {};
export type S = {}; /** after */
export type T = [
// nothing
];
export interface U extends /* q */ Array<string> /* z */ {
    f(/** a */ a: string, // one
    // two
    b: number): void;
}
export type V = {
    /** v */
    v: string;
}
/** w */
 | {
    w: string;
};
export type W = (
// first
a: string, 
/** second */
b: number) => void;
