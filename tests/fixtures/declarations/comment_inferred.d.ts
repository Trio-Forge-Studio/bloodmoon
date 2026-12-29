interface U {
    u: "a" | /** in alias */ "b";
}
export declare const f1: (/** p */ x: U, /* q */ y: "a" /** r */, // end of y
/** z */
z?: number, w?: string /** wt */) => U /** ret2 */;
export declare const f2: </** tp */ T /** tq */, /* k */ K>(/** p */ x: T) => T;
export declare const o1: {
    /** m */
    m(a: string, b?: number): void;
    /** n */
    n: (a: "x" | /** y */ "y") => "x" | "y";
    /** as */
    s: number; /** cc */
};
export declare function r1(x: "a" | /** y */ "y", c: {
    m: string;
}): "a" | "y";
export declare function r2(c: {
    m: string; /** after */
    n: [ /** a *//** a */ string];
}): {
    m: string; /** after */
    n: [ /** a *//** a */ string];
};
export declare function r3(c: [
    /** l */ string,
    number
]): {
    c: [string, number];
    d: [string, number];
};
export declare const c1: {
    m: string; /** after */
    n: [ /** a *//** a */ string];
};
export declare const c2: {
    m: "a" | /** b */ "b"; /** z */
};
export declare const c3: "a" | "b";
export declare const c4: {
    m: "a" | /** b */ "b"; /** z */
}[];
export declare let c5: <T extends string = "a" /** dd */>(x: T) => T;
export declare class Q {
    p1: (/** a */ a: string, /* b */ b: number) => string;
    p2: {
        m: "a" | /** b */ "b"; /** z */
    };
    p3 /** p3 */: number;
    get x(): string;
    set x(/** v */ v: string /** ve */);
    static s: "a" | /** b */ "b";
}
export type Multi = "aa" | "b" | "c" | /* x
   z */ "d";
export type E1 = [
];
export type E2 = [
];
export type E3 = Array<string>;
export type E4 = (// c
a: string, b: string) => void;
export type E5 = ("a" | "b")[];
export type E6 = string extends number ? 1 : 2;
export {};
