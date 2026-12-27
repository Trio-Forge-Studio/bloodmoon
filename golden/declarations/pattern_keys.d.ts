declare const str: string;
declare const num: number;
declare const o: {
    s: string;
};
declare const fixed = "q";
declare enum E {
    A = "a"
}
type Any = {
    [k: string]: number;
};
export declare function f({ [str]: a, b }: Any): number;
export declare function g([{ [num]: a }]: Any[], { [o.s]: b, [fixed]: c, [E.A]: d }: Any): number;
export declare const h: ({ [hidden]: a }: Any) => number;
export declare const i: {
    m({ [hidden]: a }: Any): number;
    n: ({ [hidden]: a }: Any) => number;
};
export declare class K {
    constructor({ [str]: a }: Any);
    m({ [str]: a }?: Any): number;
    f: ({ [hidden]: a }: Any) => number;
}
declare const _default: ({ [hidden]: a }: Any) => number;
export default _default;
