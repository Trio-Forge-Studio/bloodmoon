type Id<T> = number & {
    readonly brand: unique symbol;
    readonly of: T;
};
type Word = string & {
    readonly word: true;
};
declare const list: {
    a: Id<1>;
    b: Id<2>;
};
export declare const one: {
    [x: number & {
            readonly brand: unique symbol;
            readonly of: 1;
        }]: 1 | undefined;
};
export declare const either: {
    [x: number & {
            readonly brand: unique symbol;
            readonly of: 1;
        }]: (number & {
        readonly brand: unique symbol;
        readonly of: 1;
    }) | undefined;
    [x: number & {
            readonly brand: unique symbol;
            readonly of: 2;
        }]: (number & {
        readonly brand: unique symbol;
        readonly of: 2;
    }) | undefined;
};
export declare const words: Record<Word, 1>;
export declare const open: {
    [x: string & {}]: 1 | undefined;
    a?: 1 | undefined;
};
export declare const both: {
    byId: {
        [x: number & {
                readonly brand: unique symbol;
                readonly of: 1;
            }]: 1 | undefined;
    };
    byWord: Record<Word, 1>;
};
export declare const all: {
    [K in (typeof list)[keyof typeof list]]?: 1;
};
export declare const again: {
    [x: number & {
            readonly brand: unique symbol;
            readonly of: 1;
        }]: 1 | undefined;
    [x: number & {
            readonly brand: unique symbol;
            readonly of: 2;
        }]: 1 | undefined;
};
export declare const held: Id<1>[];
export {};
