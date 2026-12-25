export declare const call: Promise<{
    default: typeof import("./call");
}>;
export declare const called: Promise<string>;
export declare const kept: Promise<{
    default: typeof import("./kept");
    size: 1;
    own: () => number;
}>;
export declare const made: Promise<import("./kept")>;
export declare const size: Promise<number>;
export declare const data: Promise<{
    default: {
        one: number;
        two: () => string;
    };
    one: number;
    two: () => string;
}>;
export declare const one: Promise<number>;
export declare const word: Promise<{
    default: "word";
}>;
export declare const names: Promise<typeof import("./names")>;
export declare const plain: Promise<typeof import("./plain")>;
export declare const space: Promise<{
    default: typeof import("./space");
    five: 5;
}>;
export declare const five: Promise<number>;
export declare const merged: Promise<{
    default: typeof import("./merged");
    six: 6;
}>;
export declare const six: Promise<number>;
export declare function all(): Promise<string>;
export declare const parts: Promise<{
    default: typeof import("./parts");
    get(n: number): string;
    one: 1;
    many: number;
    Inner: typeof import("./parts").Inner;
    Kind: typeof import("./parts").Kind;
}>;
