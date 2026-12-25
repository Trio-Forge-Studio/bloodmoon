// What a recursive alias is declared as is a type of its own, which keeps the name wherever
// it is reached from.
type Wrap<T> = [T, Wrap<T[]>?];
type Json = string | Json[];
type Tree<T> = [T, Tree<T>[]];
type Named = Tree<string>;
interface Link<T> { v: T; }
type Next<T> = Link<Next<T> | T>;
export const a = undefined! as Wrap<1>;
export const b = a[1];
export const c = undefined! as Named;
export const d = c[1];
export const e = undefined! as Json;
export const f = undefined! as Next<string>;
export const g = f.v;
export function rest<T>(x: Tree<T>) { return x[1]; }
export const j = rest(c);
type Pair = readonly Json[];
export const k = undefined! as Pair;
export const l = [k, k];
export const m = () => c;
