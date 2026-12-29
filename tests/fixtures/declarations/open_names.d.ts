declare class Atom<T> {
    value: T;
    constructor(value: T);
}
export declare class Repository<T extends {
    [key: string]: unknown;
}> {
    readonly defined: Atom<[name: keyof T, atom: Atom<T[keyof T]>]>;
    readonly names: Atom<keyof T>;
    get<K extends keyof T>(name: K): T[K];
    all(): T[keyof T];
    private read;
    private every;
}
export declare function a<T extends unknown[]>(list: T): T[number];
export declare function b<T extends {
    a: {
        b: unknown;
    };
}>(from: T): T["a"]["b"];
export declare function c<T extends object>(from: T): (keyof T)[];
export declare function d<T extends object>(from: T): (keyof T)[];
export {};
