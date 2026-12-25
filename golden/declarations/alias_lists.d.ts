type Wrap<T> = [T, Wrap<T[]>?];
type Json = string | Json[];
type Tree<T> = [T, Tree<T>[]];
type Named = Tree<string>;
interface Link<T> {
    v: T;
}
type Next<T> = Link<Next<T> | T>;
export declare const a: Wrap<1>;
export declare const b: Wrap<1[]> | undefined;
export declare const c: Named;
export declare const d: Tree<string>[];
export declare const e: Json;
export declare const f: Next<string>;
export declare const g: string | Next<string>;
export declare function rest<T>(x: Tree<T>): Tree<T>[];
export declare const j: Tree<string>[];
type Pair = readonly Json[];
export declare const k: Pair;
export declare const l: Pair[];
export declare const m: () => Named;
export {};
