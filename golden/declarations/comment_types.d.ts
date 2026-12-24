export type A = 
/** first */
"a"
/** second */
 | "b" /** after b */ | "c";
export type B = /* c */ "a" | "b";
export type C = "a" | "b";
export type D = // the kinds
"a" | /* x */ "b" | /** z */ "c";
export type E = [
    string, /** b */
    number,
    boolean
];
export type F<T> = T extends string ? "a" : 
/** doc */
"b";
export type G = Array</* x */ string>;
export type H = (/* x */ a: string, /** z */ b: number) => void;
export type I = {
    /** member */
    a: string;
    b: number;
    c?: string;
};
export type J = (string)[];
export type K = keyof I;
export type L = I["a"];
export type M = {
    readonly [P in keyof I]: I[P];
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
    boolean
];
export type R = {};
export type S = {}; /** after */
export type T = [
];
export interface U extends /* q */ Array<string> {
    f(/** a */ a: string, // one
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
export type W = (a: string, 
/** second */
b: number) => void;
export type X = `a${ /** x */string}b${ /** z */ /** y */number}`;
export type Y = `${string}${ /** z */number}`;
export type Z = `${ /** x */string}${
/** z */ number}`;
