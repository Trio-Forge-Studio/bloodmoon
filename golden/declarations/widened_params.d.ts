type K = "a" | "b";
export declare class C {
    a?: { [P in K]: P; } | undefined;
    b?: {
        x: { [P in K]: P; };
    } | undefined;
    c?: [ /** a *//** a */ string, number] | undefined;
    d?: /* z */ "b" | /** y */ "a" | undefined;
    e?: ((x: string) => void) | undefined;
    f?: K | undefined;
    g?: Array<{
        /** doc */ a: string;
    }> | undefined;
    h?: (string[] | { readonly [P in K]?: P; }) | undefined;
    i: {
        [P in K]: P;
    };
    j?: `a${string}` | undefined;
    k?: K[] | undefined;
    l?: keyof C | undefined;
    m?: C["f"];
    o?: unknown[] | undefined;
    private p?;
    constructor(a?: { [P in K]: P; } | undefined, b?: {
        x: { [P in K]: P; };
    } | undefined, c?: [ /** a *//** a */ string, number] | undefined, d?: /* z */ "b" | /** y */ "a" | undefined, e?: ((x: string) => void) | undefined, f?: K | undefined, g?: Array<{
        /** doc */ a: string;
    }> | undefined, h?: (string[] | { readonly [P in K]?: P; }) | undefined, i?: {
        [P in K]: P;
    }, j?: `a${string}` | undefined, k?: K[] | undefined, l?: keyof C | undefined, m?: C["f"], o?: unknown[] | undefined, p?: { [P in K]: P; } | undefined);
    q?: {
        [P in K]: P;
    };
}
export declare const made: {
    c: C["b"];
    t: [string, number];
};
export declare function f(a: { [P in K]: P; } | undefined, b: number): void;
export {};
