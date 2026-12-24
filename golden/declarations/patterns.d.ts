export declare const plain: ({ a, "b-c": b, 0: c, d: { e } }: {
    a?: number | undefined;
    "b-c"?: number | undefined;
    0?: number | undefined;
    d?: {
        e?: string | undefined;
    } | undefined;
}) => number;
export declare const listed: ([a, [b]]: [(number | undefined)?, ([(number | undefined)?] | undefined)?]) => number;
export declare const rested: ({ a, ...rest }?: {
    a?: number | undefined;
}) => {}[];
export declare const held: ({ a, b }?: {
    b: string;
    a?: number | undefined;
}) => number;
export declare function typed(x: typeof y, y?: number): number;
declare class Box<T> {
    readonly value: T;
    static nested?: typeof Box;
    constructor(value: T);
}
export declare function known(maybe?: typeof Box<number>, all?: Array<typeof Box<string>>): {
    maybe: typeof Box<number> | undefined;
    all: (typeof Box<string>)[] | undefined;
};
export declare function sure(maybe?: typeof Box<number>): maybe is typeof Box<number>;
interface Profile {
    coins: number;
    pet?: string;
}
export declare function partly(given?: Partial<Profile>, all?: Required<Profile>): ({
    name: string;
    coins?: number | undefined;
    pet?: string;
} | {
    coins?: number | undefined;
    pet?: string;
})[];
type Tree = string | Tree[] | {
    item: Tree;
};
export declare function round(tree: Tree): Tree;
export declare function meet(tree: Tree): LuaTuple<[Tree, number]>;
export declare const counted: {
    [x: string]: number | ((x: 5) => number);
    [x: number]: number | ((x: 5) => number);
};
export declare const working: {
    [x: string]: (x: 5) => number;
    [x: number]: (x: 5) => number;
    b(x: 5): number;
};
interface Rows extends IterableFunction<LuaTuple<[number, string]>> {
}
interface World extends IterableFunction<LuaTuple<[id: number, data: string]>> {
}
export declare function both(rows: Rows, world: World): LuaTuple<[number, string]>[];
declare const tag: unique symbol;
export declare const same: symbol;
export declare const tagged: {
    tag: symbol;
    [tag]: number;
};
export declare function tells(kind: typeof tag | string): string | typeof tag;
export declare const list: readonly [typeof tag, typeof tag];
export {};
