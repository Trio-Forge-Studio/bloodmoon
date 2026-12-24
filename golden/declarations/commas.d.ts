declare const a = 1, b = 2;
export { a, b as c, };
export declare function f({ x, y, }: {
    x: number;
    y: number;
}, [p, q,]: [number, number], ...r: [a: string, b: string]): void;
export declare function g({ x, y, }: {
    x?: number;
    y: number;
}, { z: { w, }, }: {
    z: {
        w: string;
    };
}): void;
export declare const h: ({ x, }: {
    x: number;
}) => number;
export declare function i<A, B>(first: A, second: B): Map<A, B>;
export declare enum E {
    A = 0,
    B = 1
}
export interface Box<in out T, in U = T, out V = T> {
    change(value: T, other: U): V;
}
export declare class Table {
    static readonly [name: string]: number;
    readonly [index: number]: string;
}
