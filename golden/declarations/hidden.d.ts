type Ret<F> = F extends (...a: never[]) => infer R ? R : never;
export declare function f1<T extends object, K extends keyof T>(key: K): (ctor: T, name: string, _: Array<[(this: T, ...args: Ret<T[K]> extends readonly unknown[] ? Ret<T[K]> : readonly unknown[]) => void]>) => void;
export declare function f2(): (x: {
    a: number;
    b: "x" | 1;
}, y: {
    a: number;
    b: "x" | 1;
}[], z: Array<{
    a: number;
    b: "x" | 1;
}>) => {
    a: number;
    b: "x" | 1;
};
export declare function f4(): (x: {
    a: number;
}) => number;
export declare function f7(): string[];
export declare function f8(): {
    a: string | undefined;
    b?: string | undefined;
};
export declare function f9(): (x: {
    a: number;
}) => number;
export declare function f10(): (x: {
    v: string;
}) => number;
export declare function f11(): (x: "a" | "b") => number;
export declare function f12(): {
    a: number;
};
export declare const c1: (x: {
    q: number;
}) => number;
export {};
