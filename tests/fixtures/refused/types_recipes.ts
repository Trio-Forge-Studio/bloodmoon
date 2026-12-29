// Type operators as libraries use them: joining and splitting text, counting with tuples, picking and renaming members.
// ---
type Cfg = { a: { b: number; c: { d: string[] } }; e?: boolean; f: [number, string] };
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]] };
// ---
type Split<S extends string, D extends string> = string extends S ? string[] : S extends "" ? [] : S extends `${infer T}${D}${infer U}` ? [T, ...Split<U, D>] : [S];⏎export const e2: 0 = {} as Split<"a.b.c", ".">;
// ---
type Join<T extends readonly string[], D extends string> = T extends readonly [infer F extends string, ...infer R extends string[]] ? R extends [] ? F : `${F}${D}${Join<R, D>}` : "";⏎type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("join", (p, at) => { const x: 0 = at; const y: 0 = p; });⏎export const e3: 0 = {} as Join<["x", "y", "z"], "-">;
// ---
type Paths<T> = T extends object ? { [K in keyof T & string]: T[K] extends object ? K | `${K}.${Paths<T[K]>}` : K }[keyof T & string] : never;⏎type At<T, P extends string> = P extends `${infer K}.${infer R}` ? K extends keyof T ? At<T[K], R> : never : P extends keyof T ? T[P] : never;⏎declare function get<T, P extends Paths<T>>(t: T, p: P): At<T, P>;⏎type Cfg = { a: { b: number; c: { d: string[] } }; e?: boolean; f: [number, string] };⏎declare const cfg: Cfg;⏎export const e5: 0 = get(cfg, "a.c.d");
// ---
type DeepPartial<T> = T extends (...a: never[]) => unknown ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;⏎type Cfg = { a: { b: number; c: { d: string[] } }; e?: boolean; f: [number, string] };⏎export const e6: 0 = {} as DeepPartial<Cfg>;
// ---
type DeepReadonly<T> = T extends (infer E)[] ? readonly DeepReadonly<E>[] : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T;⏎type Cfg = { a: { b: number; c: { d: string[] } }; e?: boolean; f: [number, string] };⏎export const e7: 0 = {} as DeepReadonly<Cfg>;
// ---
type Eq<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;⏎export const e8: 0 = {} as Eq<{ a: 1 }, { readonly a: 1 }>;
// ---
type Num<S extends string> = S extends `${infer N extends number}` ? N : never;⏎type Bool<S extends string> = S extends `${infer N extends boolean}` ? N : never;⏎export const e9: 0 = {} as Num<"42"> | Bool<"true">;
// ---
type Build<L extends number, T extends unknown[] = []> = T["length"] extends L ? T : Build<L, [...T, unknown]>;⏎type Add<A extends number, B extends number> = [...Build<A>, ...Build<B>]["length"];⏎export const e10: 0 = {} as Add<12, 30>;
// ---
type Camel<S extends string> = S extends `${infer A}_${infer B}` ? `${A}${Capitalize<Camel<B>>}` : S;⏎export const e11: 0 = {} as Camel<"foo_bar_baz">;
// ---
type Paths<T> = T extends object ? { [K in keyof T & string]: T[K] extends object ? K | `${K}.${Paths<T[K]>}` : K }[keyof T & string] : never;⏎type At<T, P extends string> = P extends `${infer K}.${infer R}` ? K extends keyof T ? At<T[K], R> : never : P extends keyof T ? T[P] : never;⏎declare function get<T, P extends Paths<T>>(t: T, p: P): At<T, P>;⏎type Getters<T> = { [K in keyof T as K extends string ? `get${Capitalize<K>}` : never]-?: () => T[K] };⏎type Cfg = { a: { b: number; c: { d: string[] } }; e?: boolean; f: [number, string] };⏎export const e12: 0 = {} as Getters<Cfg>;
// ---
type Req<T> = { [K in keyof T as {} extends Pick<T, K> ? never : K]: T[K] };⏎type Cfg = { a: { b: number; c: { d: string[] } }; e?: boolean; f: [number, string] };⏎export const e13: 0 = {} as Req<Cfg>;
// ---
type Mut<T> = { -readonly [K in keyof T]: T[K] };⏎type Cfg = { a: { b: number; c: { d: string[] } }; e?: boolean; f: [number, string] };⏎export const e14: 0 = {} as Mut<Readonly<Cfg>>;
// ---
type Rev<T extends readonly unknown[]> = T extends readonly [infer H, ...infer R] ? [...Rev<R>, H] : [];⏎export const e15: 0 = {} as Rev<[1, "b", true]>;
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("join", (p, at) => { const x: 0 = at; const y: 0 = p; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("chat", (...a) => { const x: 0 = a; });
// ---
type Ev = { join: [player: Player, at?: number]; leave: []; chat: [string, ...number[]] };⏎declare function on<K extends keyof Ev>(k: K, f: (...a: Ev[K]) => void): void;⏎on("chat", (s, ...a) => { const x: 0 = a; });
// ---
type Merge<A, B> = { [K in keyof A | keyof B]: K extends keyof B ? B[K] : K extends keyof A ? A[K] : never };⏎export const a2: Merge<{ a: 1; b?: 2 }, { b: string; c: 3 }> = { a: 1, b: "", c: 4 };
// ---
type Merge<A, B> = { [K in keyof A | keyof B]: K extends keyof B ? B[K] : K extends keyof A ? A[K] : never };⏎export const a3: 0 = {} as Merge<{ a: 1; b?: 2 }, { b?: string }>;
// ---
type Simplify<T> = { [K in keyof T]: T[K] } & {};⏎export const a4: 0 = {} as Simplify<{ a: 1 } & { b?: 2 }>;
// ---
type RO<T> = { readonly [K in keyof T]: T[K] extends object ? RO<T[K]> : T[K] };⏎declare const ro: RO<{ a: { b: number[] }; f: () => void }>; ro.a.b[0] = 1; ro.a.b.push(1); ro.a = ro.a; ro.f(); export const a5: 0 = ro;
// ---
type PickBy<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };⏎export const a6: 0 = {} as PickBy<{ a: 1; b: "x"; readonly c?: 2; d: number }, number>;
// ---
type PickBy<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };⏎export const a7: 0 = {} as PickBy<Part, number>;
// ---
type Rename<T, M extends Partial<Record<keyof T, string>>> = { [K in keyof T as M[K] extends string ? M[K] : K]: T[K] };⏎export const a8: 0 = {} as Rename<{ a: 1; b: 2 }, { a: "z" }>;
// ---
type Rename<T, M extends Partial<Record<keyof T, string>>> = { [K in keyof T as M[K] extends string ? M[K] : K]: T[K] };⏎export const a9: 0 = {} as Rename<{ a: 1; b: 2 }, { a: 1 }>;
// ---
type Tup<N extends number, T, A extends T[] = []> = A["length"] extends N ? A : Tup<N, T, [...A, T]>;⏎export const b1: 0 = {} as Tup<3, string>; export const b2: Tup<2, number> = [1]; export const b3: Tup<2, number> = [1, 2, 3];
// ---
type Range<N extends number, A extends number[] = []> = A["length"] extends N ? A[number] : Range<N, [...A, A["length"]]>;⏎export const b4: 0 = {} as Range<5>; export const b5: Range<5> = 5;
// ---
type Trim<S extends string> = S extends ` ${infer R}` | `${infer R} ` ? Trim<R> : S; export const b6: 0 = {} as Trim<"  ab ">;
// ---
type Rep<S extends string, F extends string, T extends string> = S extends `${infer A}${F}${infer B}` ? `${A}${T}${Rep<B, F, T>}` : S; export const b7: 0 = {} as Rep<"a-b-c", "-", "_">;
// ---
type Params<S extends string> = S extends `${string}:${infer P}/${infer R}` ? { [K in P]: string } & Params<R> : S extends `${string}:${infer P}` ? { [K in P]: string } : {};⏎export const b9: Params<"/u/:id/p/:post"> = { id: "a" }; export const c1: 0 = {} as Params<"/u/:id/p/:post">;
// ---
type IsAny<T> = 0 extends 1 & T ? true : false; type IsNever<T> = [T] extends [never] ? true : false; type IsUnknown<T> = unknown extends T ? (IsAny<T> extends true ? false : true) : false;
// ---
type IsAny<T> = 0 extends 1 & T ? true : false; type IsNever<T> = [T] extends [never] ? true : false; type IsUnknown<T> = unknown extends T ? (IsAny<T> extends true ? false : true) : false;⏎export const c2: 0 = {} as [IsAny<any>, IsAny<1>, IsNever<never>, IsNever<1>, IsUnknown<unknown>, IsUnknown<any>, IsUnknown<never>];
// ---
type Xor<A, B> = (A & { [K in Exclude<keyof B, keyof A>]?: never }) | (B & { [K in Exclude<keyof A, keyof B>]?: never });⏎export const c3: Xor<{ a: 1 }, { b: 2 }> = { a: 1, b: 2 }; export const c4: Xor<{ a: 1 }, { b: 2 }> = { b: 2 };
// ---
type KeysOfUnion<T> = T extends T ? keyof T : never; type DistOmit<T, K extends KeysOfUnion<T>> = T extends unknown ? Omit<T, K> : never;
// ---
type KeysOfUnion<T> = T extends T ? keyof T : never; type DistOmit<T, K extends KeysOfUnion<T>> = T extends unknown ? Omit<T, K> : never;⏎export const c5: 0 = {} as DistOmit<{ t: "a"; x: 1 } | { t: "b"; y: 2 }, "t">; export const c6: 0 = {} as DistOmit<{ t: "a" }, "z">;
// ---
type Fnk<T> = { [K in keyof T]-?: T[K] extends (...a: any[]) => unknown ? K : never }[keyof T]; declare function call<T, K extends Fnk<T>>(t: T, k: K): void;
// ---
type Fnk<T> = { [K in keyof T]-?: T[K] extends (...a: any[]) => unknown ? K : never }[keyof T]; declare function call<T, K extends Fnk<T>>(t: T, k: K): void;⏎call({ a: 1, b: () => {} }, "a"); call({ a: 1, b: () => {} }, "b"); export const c7: 0 = {} as Fnk<{ a?: () => void; b: 1 }>;
