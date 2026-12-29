export declare const early: (x: string | number) => x is string;
export declare function late(x: string | number): x is string;
export declare function part(x: Instance): x is Part;
export declare const isPart: (x: Instance) => x is Part;
export declare const none: (x: Instance) => boolean;
export declare function there<T>(x: T | undefined): x is T & ({} | null);
export declare class Tester {
    has(x: string | undefined): x is string;
    static isNumber: (x: unknown) => x is number;
}
export declare const held: {
    is: (x: string | number) => x is number;
    not: (x: string) => x is "a";
};
export declare const make: () => (x: string | number) => x is number;
export declare const pick: <T>(first: T) => (x: unknown) => boolean;
export declare const wrapped: {
    f: (x: string | number) => boolean;
};
export declare const kept: {
    value: (x: string | number) => x is number;
};
export declare const inner: <T>(make: (x: unknown) => x is T) => (x: unknown) => x is T;
export declare const filled: (x: unknown) => x is string;
export declare const parts: (all: Instance[]) => Part[];
