// Members and relations of types that wait for a type parameter.

interface S { a: number; b: string; c?: boolean; [k: number]: 1 }
interface R { a: number; b: string; c?: boolean }
type Sub = { type: "s"; id: number };
type Upd = { type: "u"; id: number; value: unknown };
type NoId<T extends Sub | Upd> = Omit<T, "id">;
type Getters<T> = { [K in keyof T]: () => T[K] };
type Takers<T> = { [K in keyof T]: (x: T[K]) => void };
type Item<T> = T extends unknown[] ? T[number] : T;
// ---
const n: number = x; declare const x: But; type But = W<Btn>; type W<T extends { E: {} }> = T["E"]; type Btn = Ev<A>; type Ev<T> = { E: T }; type A = { a: 1 };
const n: { a: 1 } = x; declare const x: But; type But = W<Btn>; type W<T extends { E: {} }> = T["E"]; type Btn = Ev<A>; type Ev<T> = { E: T }; type A = { a: 1 };
function f<T extends Sub | Upd>(p: NoId<T>): T { return { type: "u", id: 1, value: (<NoId<Upd>>p).value } as T; }
function f<T extends Sub | Upd>(p: NoId<T>) { switch (p.type) { case "s": return 1; case "u": return 2; case "v": return 3; } } // wording: the lines that say why
function f<T extends Upd>(p: NoId<T>) { const q: NoId<Upd> = p; }
function f<T extends Upd>(p: NoId<Upd>) { const q: NoId<T> = p; }
function f<T extends R>(p: Getters<T>) { const q: Getters<R> = p; }
function f<T extends R>(p: Getters<R>) { const q: Getters<T> = p; }
function f<T extends R>(p: Takers<T>) { const q: Takers<R> = p; }
function f<T extends R>(p: Takers<R>) { const q: Takers<T> = p; }
function f<T extends string>(p: Item<T>) { const q: Item<string> = p; }
function f<T, U extends T>(p: Item<U>, q: Item<T>) { q = p; }
function f<T, U extends T>(p: Item<U>, q: Item<T>) { p = q; }
function f<T extends R>(p: Partial<T>) { const x: undefined = p.a; }
function f<T extends R>(p: Readonly<T>) { p.a = 1; }
function f<T extends R>(p: Required<T>) { const x: undefined = p.c; }
function f<T extends R>(p: Omit<T, "a">) { p.a; }
function f<T extends R>(p: Omit<T, "a">) { const x: undefined = p.b; }
function f<T extends R>(p: Omit<T, "a">) { const x: { a: number } = p; }
function f<T extends R>(p: Partial<T>) { const x: { a: 1 } = p; }
function f<T extends R>(p: Partial<T>) { const x: Partial<R> = p; }
function f<T extends R>() { const x: Partial<T> = {}; }
function f<T extends R>() { const x: Partial<T> = { a: 1 }; }
function f<T extends R>() { const x: Omit<T, "a"> = { b: "" }; }
function f<T extends R>(p: Omit<T, "a">) { const x: T = p; }
function f<T extends R>(p: Omit<T, "a">) { const x: Partial<T> = p; } // wording: the lines that say why
function f<T extends R>(p: Omit<T, "a">) { const { b, ...rest } = p; const x: undefined = b; const y: undefined = rest; }
function f<T extends R>(p: Omit<T, "a">) { const x: undefined = { ...p }; }
function f<T extends R>() { const k: keyof Omit<T, "a"> = "b"; }
function f<T extends R>(p: Partial<T>) { p.zz; }
function f<T extends R>(p: { [K in Exclude<keyof T, "b">]?: 1 }) { const x: undefined = p.a; }
function f<T extends S>(p: Partial<T>) { const x: undefined = p[1]; }
function f<T>(p: Partial<T>) { p.a; }
function f<T extends object, K extends keyof T>(p: Pick<T, K>, q: Omit<T, K>) { const x: T = { ...p, ...q }; }
function f<T extends object, K extends keyof T>(p: Pick<T, K>) { p.a; }
function f<T extends object, K extends keyof T>(p: Pick<T, K>) { const x: Partial<T> = p; } // wording: the lines that say why
