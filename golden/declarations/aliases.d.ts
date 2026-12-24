export type Id = string | number;
export type Box<T> = {
    value: T;
    next?: Box<T>;
};
export type Check<T> = (value: unknown) => value is T;
export type Pair<A, B = A> = [first: A, second: B];
export type Either<L, R> = {
    ok: true;
    value: R;
} | {
    ok: false;
    why: L;
};
export type Named = {
    name: string;
} & {
    id: Id;
};
export type Fields<T> = {
    readonly [K in keyof T]?: T[K];
};
export type Elem<T> = T extends ReadonlyArray<infer U> ? U : never;
export type Kept<T> = T extends string ? "text" : T;
type Mine = "a" | "b";
export declare const boxed: Box<number>;
export declare const checked: Check<{
    a: number;
    b: Id[];
}>;
export declare const both: Either<string, Map<string, Id>>;
export declare const many: Named[];
export declare const one: Named;
export declare const ids: (Id | undefined)[];
export declare const wider: Id | undefined;
export declare const wider_still: Id | boolean | undefined;
export declare const picked: {
    mine: Mine;
    id: Id;
    when: () => Mine;
};
export declare const made: {
    extra: boolean;
    name: string;
    id: Id;
};
export declare const spread: {
    id: 1;
    mine: Mine;
    when: () => Mine;
};
export declare let pair: Pair<number>;
export declare const again: () => Pair<number, number>;
export declare const listed: Pair<number, number>[];
export declare const nested: {
    list: {
        id: Id;
    }[];
    map: Map<Id, Mine[]>;
};
export declare function fields<T>(from: T): Fields<T>;
export declare function inline<T extends object>(from: T): { [K in keyof T]: Check<T[K]>; };
export declare function keys<T extends object>(from: T): (keyof T)[];
export declare function at<T, K extends keyof T>(from: T, key: K): T[K];
export declare function elem<T>(from: T): Elem<T> | undefined;
export declare function kept<T>(from: T): Kept<T>[];
export declare function choice<T>(from: T): T extends string ? {
    text: T;
} : (() => T) | T[];
export declare function template<T extends string>(from: T): `on${T}` | Uppercase<T>;
export declare function meets<T>(from: T): T & {
    mark: Id;
};
export declare function meets_list<T>(from: T): (T & ({
    mark: Id;
} | {
    other: (keyof T)[];
}))[];
export declare const generic: <T extends Id, U = T>(a: T, b?: U) => {
    a: T;
    b: U | undefined;
    both: readonly [T, U | undefined];
};
export declare function outer<T>(a: T): <U>(b: U) => {
    a: T;
    b: U;
    make: (c?: T) => U | undefined;
};
export declare const index: {
    readonly [name: string]: Id;
    [at: number]: string;
};
export declare const indexed: {
    extra: string;
};
export declare function is_text(value: unknown): boolean;
export declare const is_number: (value: Id) => value is number;
export declare const partial: Partial<Named>;
export declare const picks: Pick<Box<string>, "value">;
export declare const record: Record<Mine, Id>;
export declare const omitted: Omit<Box<Id>, "next">;
export declare const either_way: (Box<number> | Check<{
    a: number;
    b: Id[];
}>)[];
export declare const tuple: [number, string?, ...Id[]];
export declare const readonlys: {
    list: ReadonlyArray<Id>;
    lists: ReadonlyArray<Id>[];
    keys: keyof {
        a: 1;
        b: 2;
    };
};
export declare const callbacks: {
    on: (f: (value: Id) => void) => (value: Id) => void;
    off: ((f: Check<Id>) => void) | undefined;
};
export declare function rest<T extends unknown[]>(f: (...args: T) => void): (...args: T) => void;
export declare const filled: (a: number, b?: Id | undefined, ...c: Mine[]) => void;
export {};
