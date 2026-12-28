export declare const call: Promise<{
    default: typeof import("./call");
}>;
export declare const called: Promise<string>;
export declare const kept: Promise<{
    size: 1;
    own: () => number;
    default: typeof import("./kept");
}>;
export declare const made: Promise<import("./kept")>;
export declare const size: Promise<number>;
export declare const data: Promise<{
    one: number;
    two: () => string;
    default: {
        one: number;
        two: () => string;
    };
}>;
export declare const one: Promise<number>;
export declare const word: Promise<{
    default: "word";
}>;
export declare const names: Promise<typeof import("./names")>;
export declare const plain: Promise<typeof import("./plain")>;
export declare const space: Promise<{
    five: 5;
    default: typeof import("./space");
}>;
export declare const five: Promise<number>;
export declare const merged: Promise<{
    six: 6;
    default: typeof import("./merged");
}>;
export declare const six: Promise<number>;
export declare function all(): Promise<string>;
export declare const parts: Promise<{
    one: 1;
    many: number;
    get(n: number): string;
    Inner: typeof import("./parts").Inner;
    Kind: typeof import("./parts").Kind;
    default: typeof import("./parts");
}>;
