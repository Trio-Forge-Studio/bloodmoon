export declare function f<T extends object>(key: T): (x: ReturnType<T[keyof T] & Callback> extends readonly unknown[] ? 1 : 2, y: (a: ReturnType<T[keyof T] & Callback> extends readonly unknown[] ? 1 : 2) => void) => void;
export declare function h(): (string | number)[];
export declare function p<T extends Callback>(meta?: Array<Parameters<T>>, name?: string): Map<Parameters<T>, ReturnType<T>>;
export declare class Q<T extends Callback> {
    readonly a: Set<(...args: Parameters<T>) => void>;
    readonly b: Set<(p: Player, ...args: Parameters<T>) => ReturnType<T>>;
    readonly c: Map<string, ((...args: Parameters<T>) => void)[]>;
    d: Set<(<U>(x: U, y: T) => U)>;
}
export declare function q<T extends object, K extends keyof T>(): Map<T[K], T & {
    a: K;
}>;
export declare function r<T extends object>(): Set<(this: T, x: number) => x is 1>;
export declare function s(): (string | number)[];
export declare function t(): (() => void)[];
export declare function u(): Set<(string | number)[]>;
export declare function v(): (x: Set<() => void>, y: ReadonlyArray<() => void>) => Map<string, () => void>;
