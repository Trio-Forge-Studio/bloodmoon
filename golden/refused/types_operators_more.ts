// Type operators as projects use them: helpers over helpers, keys of classes, NoInfer, names of what they give.
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const a: keyof A = "z";
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const b: keyof typeof A = "z";
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } type K<T> = { [P in keyof T as T[P] extends Callback ? never : P]: T[P] }; const c: undefined = undefined! as { [K in keyof A]: 1 }; // wording: shown without its alias
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const d: undefined = undefined! as Partial<A>;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const e: undefined = undefined! as Pick<A, "a">;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const f: Pick<A, "b"> = 1;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const g: undefined = undefined! as A["b"];
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const h: undefined = undefined! as Omit<A, "a">;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const i: A = { a: 1, b: 2, c: 3, m() {}, n() {} };
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } type K<T> = { [P in keyof T as T[P] extends Callback ? never : P]: T[P] }; const j: undefined = undefined! as K<A>;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const k = { ...new A() };
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const k = { ...new A() }; k.b;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const k = { ...new A() }; k.c;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const l: { a: number } = new A();
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } const m: { b: number } = new A();
// ---
class S { constructor(private x: number, readonly y: string, protected z?: 1) {} } const n: keyof S = "q";
// ---
class S { constructor(private x: number, readonly y: string, protected z?: 1) {} } const o: undefined = undefined! as Partial<S>;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } function p<T extends A>(x: T, y: keyof T, z: T["b"]) { const q: undefined = x[y]; const r: undefined = y as keyof A; }
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } type R1 = A extends { b: number } ? 1 : 2; const s: undefined = undefined! as R1;
// ---
class A { a = 1; private b = 2; protected c = 3; static s = 1; private static t = 2; m() {} private n() {} } type R2 = "b" extends keyof A ? 1 : 2; const t: undefined = undefined! as R2;
// ---
declare function f<T extends string>(a: T[], b: NoInfer<T>): T; f(["a", "b"], "c");
// ---
declare function f<T extends string>(a: T[], b: NoInfer<T>): T; f(["a", "b"], "a");
// ---
declare function g<T>(a: T, b: NoInfer<T>): T; g(1, "a");
// ---
declare function g<T>(a: T, b: NoInfer<T>): T; g({ a: 1 }, { a: 1, b: 2 });
// ---
declare function g<T>(a: T, b: NoInfer<T>): T; g({ a: 1 }, { b: 1 });
// ---
type A = NoInfer<string>; const a: undefined = undefined! as A;
// ---
type B = NoInfer<{ a: 1 }>; const b: undefined = undefined! as B;
// ---
type C = NoInfer<{ a: 1 }>["a"]; const c: undefined = undefined! as C;
// ---
type D = keyof NoInfer<{ a: 1 }>; const d: undefined = undefined! as D;
// ---
type E = NoInfer<string | { a: 1 }>; const e: undefined = undefined! as E;
// ---
function h<T extends { a: 1 }
// ---
>(x: NoInfer<T>, y: T) { x = y; y = x; const z: undefined = x; x.a; const w: undefined = x.a; const v: undefined = undefined! as NoInfer<T["a"]>; }
// ---
declare function i<T>(x: { a: T; b: NoInfer<T[]> }): T; const j: undefined = i({ a: 1, b: ["a"] });
// ---
declare function k<const T extends readonly unknown[]>(x: T, y: NoInfer<T[number]>): T; k([1, 2], 3);
// ---
declare function k<const T extends readonly unknown[]>(x: T, y: NoInfer<T[number]>): T; k([1, 2], 2);
// ---
type F<T> = T extends NoInfer<infer U> ? U : 5; const l: undefined = undefined! as F<1>;
// ---
type G<T> = NoInfer<T> extends string ? 1 : 2; const m: undefined = undefined! as G<"a">;
// ---
type DeepPartial<T> = T extends Callback ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } const a: DeepPartial<Data> = { pos: { x: 1 }, items: [{ id: "a" }] };
// ---
type DeepPartial<T> = T extends Callback ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } const b: DeepPartial<Data> = { pos: { z: 1 } };
// ---
type DeepPartial<T> = T extends Callback ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } const c: DeepPartial<Data> = { items: [{ tags: [1] }] };
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; d.coins = 1;
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; d.items[0].id = "b";
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; d.items.push();
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; d.pos.x = 2;
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; d.cb(1);
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; d.cb("a");
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; type Paths<T> = T extends object ? { [K in keyof T & string]: K | `${K}.${Paths<T[K]>}` }[keyof T & string] : never; type Simple = { a: { b: { c: number } }; d: string }; const e: Paths<Simple> = "a.b.c";
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; type Paths<T> = T extends object ? { [K in keyof T & string]: K | `${K}.${Paths<T[K]>}` }[keyof T & string] : never; type Simple = { a: { b: { c: number } }; d: string }; const f: Paths<Simple> = "a.c";
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; type Paths<T> = T extends object ? { [K in keyof T & string]: K | `${K}.${Paths<T[K]>}` }[keyof T & string] : never; type Simple = { a: { b: { c: number } }; d: string }; const g: undefined = undefined! as Paths<Simple>;
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; type Simple = { a: { b: { c: number } }; d: string }; type PathValue<T, P extends string> = P extends `${infer H}.${infer R}` ? H extends keyof T ? PathValue<T[H], R> : never : P extends keyof T ? T[P] : never; const h: undefined = undefined! as PathValue<Simple, "a.b">;
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; type Simple = { a: { b: { c: number } }; d: string }; type PathValue<T, P extends string> = P extends `${infer H}.${infer R}` ? H extends keyof T ? PathValue<T[H], R> : never : P extends keyof T ? T[P] : never; const i: PathValue<Simple, "a.b.c"> = "x";
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; type Paths<T> = T extends object ? { [K in keyof T & string]: K | `${K}.${Paths<T[K]>}` }[keyof T & string] : never; type Simple = { a: { b: { c: number } }; d: string }; type PathValue<T, P extends string> = P extends `${infer H}.${infer R}` ? H extends keyof T ? PathValue<T[H], R> : never : P extends keyof T ? T[P] : never; declare function get<T, P extends Paths<T> & string>(x: T, path: P): PathValue<T, P>; declare const s: Simple; const j: undefined = get(s, "a.b.c");
// ---
type DeepReadonly<T> = T extends (infer R)[] ? ReadonlyArray<DeepReadonly<R>> : T extends Callback ? T : T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T; interface Data { coins: number; items: { id: string; tags: string[] }[]; pos: { x: number; y?: number }; cb: (x: number) => void } declare const d: DeepReadonly<Data>; type Paths<T> = T extends object ? { [K in keyof T & string]: K | `${K}.${Paths<T[K]>}` }[keyof T & string] : never; type Simple = { a: { b: { c: number } }; d: string }; type PathValue<T, P extends string> = P extends `${infer H}.${infer R}` ? H extends keyof T ? PathValue<T[H], R> : never : P extends keyof T ? T[P] : never; declare function get<T, P extends Paths<T> & string>(x: T, path: P): PathValue<T, P>; declare const s: Simple; get(s, "a.x");
// ---
type Split<S extends string, D extends string> = S extends `${infer H}${D}${infer T}` ? [H, ...Split<T, D>] : [S]; const k: undefined = undefined! as Split<"a,b,c", ",">;
// ---
type Join<T extends readonly string[], D extends string> = T extends readonly [infer F extends string, ...infer R extends string[]] ? R["size"] extends 0 ? F : `${F}${D}${Join<R, D>}` : ""; const l: undefined = undefined! as Join<["a", "b"], "-">;
// ---
type Events = { [K in `on${Capitalize<"click" | "hover">}`]: (x: number) => void }; const m: Events = { onClick: (x) => x.a, onHover: 1 };
// ---
type Reverse<T extends unknown[]> = T extends [infer F, ...infer R] ? [...Reverse<R>, F] : []; const n: undefined = undefined! as Reverse<[1, 2, 3]>;
// ---
type Tuple<T, N extends number, R extends T[] = []> = R["length"] extends N ? R : Tuple<T, N, [T, ...R]>; const o: Tuple<string, 3> = ["a", "b"];
// ---
type RequireOne<T, K extends keyof T = keyof T> = Pick<T, Exclude<keyof T, K>> & { [P in K]-?: Required<Pick<T, P>> & Partial<Pick<T, Exclude<K, P>>> }[K]; const p: RequireOne<{ a?: 1; b?: 2; c: 3 }, "a" | "b"> = { c: 3 };
// ---
type RequireOne<T, K extends keyof T = keyof T> = Pick<T, Exclude<keyof T, K>> & { [P in K]-?: Required<Pick<T, P>> & Partial<Pick<T, Exclude<K, P>>> }[K]; const q: RequireOne<{ a?: 1; b?: 2; c: 3 }, "a" | "b"> = { c: 3, a: 1 };
// ---
type Action<T extends string, P = undefined> = P extends undefined ? { type: T } : { type: T; payload: P }; type ActionMap = { inc: number; dec: undefined; set: { v: string } }; type Actions = { [K in keyof ActionMap]: Action<K & string, ActionMap[K]> }[keyof ActionMap]; function reduce(x: Actions) { switch (x.type) { case "inc": { const a: undefined = x.payload; break; } case "dec": { x.payload; break; } case "set": { const b: undefined = x.payload; break; } default: { const c: undefined = x; } } }
// ---
type Action<T extends string, P = undefined> = P extends undefined ? { type: T } : { type: T; payload: P }; type ActionMap = { inc: number; dec: undefined; set: { v: string } }; type Actions = { [K in keyof ActionMap]: Action<K & string, ActionMap[K]> }[keyof ActionMap]; type Reducers<S> = { [K in keyof S]: (state: S[K] | undefined, action: Actions) => S[K] }; declare function combine<S>(r: Reducers<S>): (s: S | undefined, a: Actions) => S; const root = combine({ a: (s = 1, x) => s, b: (s: string | undefined) => s ?? "" }); const d: undefined = root(undefined, { type: "dec" });
// ---
type Action<T extends string, P = undefined> = P extends undefined ? { type: T } : { type: T; payload: P }; type ActionMap = { inc: number; dec: undefined; set: { v: string } }; type Actions = { [K in keyof ActionMap]: Action<K & string, ActionMap[K]> }[keyof ActionMap]; type Reducers<S> = { [K in keyof S]: (state: S[K] | undefined, action: Actions) => S[K] }; declare function combine<S>(r: Reducers<S>): (s: S | undefined, a: Actions) => S; const root = combine({ a: (s = 1, x) => s, b: (s: string | undefined) => s ?? "" }); root(undefined, { type: "inc" });
// ---
type Fn = (a: number, b?: string, ...c: boolean[]) => 1; const e: undefined = undefined! as Parameters<Fn>;
// ---
type Fn = (a: number, b?: string, ...c: boolean[]) => 1; type Tail<T extends unknown[]> = T extends [unknown?, ...infer R] ? R : never; const f: undefined = undefined! as Tail<Parameters<Fn>>;
// ---
function bind<F extends (...x: never[]) => unknown, A>(f: (x: A, ...y: Parameters<F>) => ReturnType<F>, a: A): F { return ((...y: Parameters<F>) => f(a, ...y)) as F; }
// ---
type Mutable<T> = { -readonly [K in keyof T]: T[K] }; const g: Mutable<{ readonly a: 1 }> = { a: 1 };
// ---
type Mutable<T> = { -readonly [K in keyof T]: T[K] }; const g: Mutable<{ readonly a: 1 }> = { a: 1 }; g.a = 1;
// ---
type Mutable<T> = { -readonly [K in keyof T]: T[K] }; const g2: Mutable<readonly [1, 2]> = [1, 2];
// ---
type Mutable<T> = { -readonly [K in keyof T]: T[K] }; const g2: Mutable<readonly [1, 2]> = [1, 2]; g2[0] = 1;
// ---
type Mutable<T> = { -readonly [K in keyof T]: T[K] }; const g2: Mutable<readonly [1, 2]> = [1, 2]; const g3: undefined = g2;
// ---
type InstanceProps<T extends keyof CreatableInstances> = Partial<WritableInstanceProperties<CreatableInstances[T]>>; const h: InstanceProps<"Part"> = { Anchored: true, Size: 1, Foo: 1 };
// ---
type InstanceProps<T extends keyof CreatableInstances> = Partial<WritableInstanceProperties<CreatableInstances[T]>>; declare function make<T extends keyof CreatableInstances>(c: T, p: InstanceProps<T>): CreatableInstances[T]; const i: undefined = make("Part", { Anchored: true });
// ---
type InstanceProps<T extends keyof CreatableInstances> = Partial<WritableInstanceProperties<CreatableInstances[T]>>; declare function make<T extends keyof CreatableInstances>(c: T, p: InstanceProps<T>): CreatableInstances[T]; make("Frame", { Anchored: true });
// ---
type Action<T extends string, P = undefined> = P extends undefined ? { type: T } : { type: T; payload: P }; type ActionMap = { inc: number; dec: undefined; set: { v: string } }; type Actions = { [K in keyof ActionMap]: Action<K & string, ActionMap[K]> }[keyof ActionMap]; type Lookup<U, T> = U extends { type: T } ? U : never; declare function on<T extends Actions["type"]>(t: T, f: (x: Lookup<Actions, T>) => void): void; on("inc", x => { const a: undefined = x; });
// ---
type Action<T extends string, P = undefined> = P extends undefined ? { type: T } : { type: T; payload: P }; type ActionMap = { inc: number; dec: undefined; set: { v: string } }; type Actions = { [K in keyof ActionMap]: Action<K & string, ActionMap[K]> }[keyof ActionMap]; type Lookup<U, T> = U extends { type: T } ? U : never; declare function on<T extends Actions["type"]>(t: T, f: (x: Lookup<Actions, T>) => void): void; on("dec", x => x.payload);
// ---
type Prettify<T> = { [K in keyof T]: T[K] } & {}; const j: undefined = undefined! as Prettify<{ a: 1 } & { b: 2 }>;
// ---
type NonFn<T> = { [K in keyof T]: T[K] extends Callback ? never : K }[keyof T]; const k: undefined = undefined! as NonFn<{ a: 1; b(): void; c?: 2 }>;
// ---
type Rename<T, P extends string> = { [K in keyof T as K extends string ? `${P}${Capitalize<K>}` : never]: T[K] }; const l: undefined = undefined! as Rename<{ a: 1; bc?: 2; readonly d: 3 }, "get">;
// ---
interface Component<P = {} > { props: P } type PropsOf<C> = C extends Component<infer P> ? P : never;
// ---
interface Component<P = {} const m: undefined = undefined! as PropsOf<Component<{ a: 1 }>>;
// ---
type IsAny<T> = 0 extends 1 & T ? true : false; const n: undefined = undefined! as [IsAny<any>, IsAny<unknown>, IsAny<never>];
// ---
type Eq<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false; const o: undefined = undefined! as [Eq<1, 1>, Eq<1, 2>, Eq<{ a: 1 }, { readonly a: 1 }>, Eq<any, 1>];
// ---
class Base { chain(): this { return this; } copy(x: this): this { return x; } self = this; list: this[] = []; map?: Map<string, this>; } class Sub extends Base { extra = 1; chain(): this { return super.chain(); } } const a: undefined = new Sub().chain();
// ---
class Base { chain(): this { return this; } copy(x: this): this { return x; } self = this; list: this[] = []; map?: Map<string, this>; } class Sub extends Base { extra = 1; chain(): this { return super.chain(); } } const b: undefined = new Sub().list;
// ---
class Base { chain(): this { return this; } copy(x: this): this { return x; } self = this; list: this[] = []; map?: Map<string, this>; } class Sub extends Base { extra = 1; chain(): this { return super.chain(); } } new Sub().copy(new Base());
// ---
class Base { chain(): this { return this; } copy(x: this): this { return x; } self = this; list: this[] = []; map?: Map<string, this>; } class Sub extends Base { extra = 1; chain(): this { return super.chain(); } } const c: undefined = new Sub().map;
// ---
interface Node1 { parent?: this; kids: this[]; on(f: (x: this) => void): this } interface Leaf extends Node1 { leaf: 1 } declare const l: Leaf; const d: undefined = l.kids;
// ---
interface Node1 { parent?: this; kids: this[]; on(f: (x: this) => void): this } interface Leaf extends Node1 { leaf: 1 } declare const l: Leaf; l.on(x => { const e: undefined = x; });
// ---
interface Node1 { parent?: this; kids: this[]; on(f: (x: this) => void): this } interface Leaf extends Node1 { leaf: 1 } declare const l: Leaf; const f: Node1 = l;
// ---
interface Shape1 { kind: "c" | "s"; r?: number } interface Shape1 { area(): number } const g: Shape1 = { kind: "c" };
// ---
interface Over { f(x: string): 1 } interface Over { f(x: number): 2 } declare const o: Over; const h: undefined = [o.f("a"), o.f(1)] as const;
// ---
interface Over { f(x: string): 1 } interface Over { f(x: number): 2 } declare const o: Over; o.f(true);
// ---
declare const u1: unique symbol; declare const u2: unique symbol; type Sy = { [u1]: 1; [u2]?: string }; const i: Sy = { [u1]: 1, [u2]: 2 };
// ---
declare const u1: unique symbol; declare const u2: unique symbol; type Sy = { [u1]: 1; [u2]?: string }; const j: undefined = undefined! as keyof Sy;
// ---
declare const u1: unique symbol; declare const u2: unique symbol; const k: typeof u1 = u2;
// ---
type N1 = [a: string, b?: number, ...rest: boolean[]]; const m: N1 = ["a", 1, 2];
// ---
type N1 = [a: string, b?: number, ...rest: boolean[]]; const n: undefined = undefined! as N1[1];
// ---
type N1 = [a: string, b?: number, ...rest: boolean[]]; const p: undefined = undefined! as N1["length"];
// ---
type N1 = [a: string, b?: number, ...rest: boolean[]]; const q: undefined = undefined! as N1[number];
// ---
type Var<T extends unknown[], U extends unknown[]> = [...T, "mid", ...U]; const r: undefined = undefined! as Var<[1, 2?], [3]>;
// ---
type Var<T extends unknown[], U extends unknown[]> = [...T, "mid", ...U]; const s: undefined = undefined! as Var<string[], [3]>;
// ---
type Var<T extends unknown[], U extends unknown[]> = [...T, "mid", ...U]; const t: undefined = undefined! as Var<[1], number[]>;
// ---
function v<T extends unknown[]>(...x: [...T, number]): T { return x as never; }
// ---
const w: undefined = v("a", true, 1);
// ---
function v<T extends unknown[]>(...x: [...T, number]): T { return x as never; } v("a");
// ---
function x1<A extends unknown[], B extends unknown[]>(a: [...A], b: [...B]): [...A, ...B] { return [...a, ...b]; }
// ---
function x1<A extends unknown[], B extends unknown[]>(a: [...A], b: [...B]): [...A, ...B] { return [...a, ...b]; } const y: undefined = x1([1, "a"], [true]);
// ---
type Json = string | number | boolean | undefined | Json[] | { [k: string]: Json }; const z: Json = { a: [1, { b: () => 1 }] }; // wording: shown without its alias
// ---
type Inf<T> = { v: Inf<T[]> }; const z1: Inf<1> = { v: { v: 1 } };
// ---
type Up = Uppercase<"ab" | "c">; const z3: Up = "ab";
// ---
const z4: Uppercase<string> = "aB";
// ---
const z5: `${Uppercase<string>}_x` = "aB_x";
// ---
const z6: `v${number}` = "v1x";
// ---
const z7: `v${number}` = "v1.5";
// ---
const z8: `${1 | 2}-${"a" | "b"}` = "3-a";
// ---
type KO = keyof { [k: string]: 1 }; const z9: undefined = undefined! as KO;
// ---
const y1: undefined = undefined! as keyof [1, 2];
// ---
const y2: undefined = undefined! as keyof string;
// ---
type NK = keyof (A1 | B1); type A1 = { a: 1; c: 1 }; type B1 = { b: 1; c: 1 }; const y3: NK = "a";
// ---
type A1 = { a: 1; c: 1 }; type B1 = { b: 1; c: 1 }; const y4: keyof (A1 & B1) = "d";
// ---
type S<T extends string> = T extends `${infer A extends number}px` ? A : never; const a: undefined = undefined! as S<"12px">;
// ---
type S<T extends string> = T extends `${infer A extends number}px` ? A : never; const a1: undefined = undefined! as S<"xpx">;
// ---
type F1<T> = T extends { a: infer U; b: infer U } ? U : never; const b: undefined = undefined! as F1<{ a: 1; b: "x" }>;
// ---
type F2<T> = T extends { f(x: infer U): void; g(x: infer U): void } ? U : never; const c: undefined = undefined! as F2<{ f(x: { a: 1 }): void; g(x: { b: 2 }): void }>;
// ---
type Ov = { (x: 1): "a"; (x: 2): "b" }; const d: undefined = undefined! as ReturnType<Ov>;
// ---
type Ov = { (x: 1): "a"; (x: 2): "b" }; const d1: undefined = undefined! as Parameters<Ov>;
// ---
function f<T>(x: T, y: T extends string ? 1 : 2) { const a: undefined = y; const b: 1 | 2 = y; const c: 1 = y; y = 1; }
// ---
function g<T extends string | number>(x: T): T extends string ? 1 : 2 { if (typeIs(x, "string")) return 1; return 2 as never; }
// ---
type Get<T, K> = K extends keyof T ? T[K] : undefined; function h<T, K extends string>(t: T, k: K): Get<T, K> { return t[k as never] as Get<T, K>; }
// ---
const e: undefined = h({ a: 1 }, "a");
// ---
const e1: 5 = h({ a: 1 }, "b");
// ---
function i<T extends { id: string }
// ---
>(xs: T[]): { [K in T["id"]]: T } { const out = {} as { [K in T["id"]]: T }; for (const x of xs) out[x.id as T["id"]] = x; return out; } const j: undefined = i([{ id: "a" }]);
// ---
function k<T, K extends keyof T>(o: T, ...ks: K[]): Pick<T, K> { const r = {} as Pick<T, K>; ks.forEach(x => { r[x] = o[x]; }); return r; }
// ---
const l: undefined = k({ a: 1, b: 2 }, "a");
// ---
function m<T extends object>(o: T, f: <K extends keyof T>(k: K, v: T[K]) => void) { for (const [k, v] of pairs(o)) { f(k as keyof T, v as T[keyof T]); } }
// ---
type Dist<T> = T extends unknown ? T[] : never; const n: undefined = undefined! as Dist<1 | 2>; // wording: shown without its alias
// ---
type NoDist<T> = [T] extends [unknown] ? T[] : never; const n1: undefined = undefined! as NoDist<1 | 2>;
// ---
type Dist<T> = T extends unknown ? T[] : never; const n2: undefined = undefined! as Dist<never>;
// ---
type Dist<T> = T extends unknown ? T[] : never; const n3: undefined = undefined! as Dist<boolean>;
// ---
type Ex = Exclude<"a" | "b" | 1, string>; const o: undefined = undefined! as Ex;
// ---
const p: Extract<"a" | 1 | { x: 1 }, object> = 1;
// ---
const q: NonNullable<string | undefined> = undefined;
// ---
type Opt = { a?: 1; b: 2 | undefined }; type OK<T> = { [K in keyof T]-?: undefined extends T[K] ? K : never }[keyof T]; const r: undefined = undefined! as OK<Opt>;
// ---
type Opt = { a?: 1; b: 2 | undefined }; type OK2<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? K : never }[keyof T]; const s: undefined = undefined! as OK2<Opt>;
// ---
const t: Record<"a" | "b", number> = { a: 1 };
// ---
const u: Record<string, number> = { a: "x" };
// ---
const v: Partial<Record<"a", 1>> = { b: 1 };
// ---
const w: { [K in "a" | "b" as `x${K}`]: K } = { xa: "a", xb: "a" };
// ---
type Cb<T> = T extends (...a: infer A) => infer R ? (...a: [...A, number]) => R : never; const x: undefined = undefined! as Cb<(x: string, y?: 1) => void>;
// ---
type Cb<T> = T extends (...a: infer A) => infer R ? (...a: [...A, number]) => R : never; const x1: Cb<(x: string) => 1> = (a, b) => b;
// ---
abstract class AC { abstract m(): void } type Ctor<T> = abstract new (...a: never[]) => T; const y: Ctor<AC> = AC;
// ---
abstract class AC { abstract m(): void } const y1: new () => AC = AC;
// ---
abstract class AC { abstract m(): void } const y2: undefined = undefined! as InstanceType<typeof AC>;
// ---
type Dd<T> = { [K in keyof T]: T[K] extends infer U extends string ? U : 0 }; const z: undefined = undefined! as Dd<{ a: "x"; b: 1 }>;
// ---
const a: [a: string, ...r: boolean[]] = ["a", 1];
// ---
const b: [a: string, ...r: boolean[]] = [1, 1];
// ---
const c: [...boolean[], string] = [1, "a"];
// ---
const d: [...boolean[], string] = [true, 1];
// ---
const e: [1, 2?] = [1, 3];
// ---
const f: [1] = [1, 2];
// ---
const g: { a: [string, ...{ b: 1 }[]] } = { a: ["a", { b: 2 }] };
// ---
const h: [string, ...{ b: 1 }[]] = ["a", { b: 1, c: 2 }]; // differs: TypeScript points at the part that is wrong
// ---
type T1 = [1, ...number[]]; const i: undefined = undefined! as T1;
// ---
type T2<T extends unknown[]> = [...T]; const j: undefined = undefined! as T2<[1]>;
// ---
type T3 = [...[1, 2]]; const k: undefined = undefined! as T3;
// ---
type T4 = [...Array<1>]; const l: undefined = undefined! as T4;
// ---
type T5 = [...(1)[]]; const m: undefined = undefined! as T5;
// ---
const nm = "x" as "x";
// ---
const nm = "x" as "x"; const n: { x: string } = { [nm]: 1 };
// ---
const o: { x: string } = { ["x"]: 1 };
// ---
const nm = "x" as "x"; const p: { [k: string]: string } = { [nm + "a"]: 1 };
// ---
const q: { 1: string } = { [1]: 1 };
// ---
const nm = "x" as "x"; const r: { x: { y: 1 } } = { [nm]: { y: 2 } };
// ---
const nm = "x" as "x"; const r2: { x: () => 1 } = { [nm]() { return 2; } };
// ---
type U1 = Uppercase<"a" | "b">; const s: U1 = "x";
// ---
type U2<T extends string> = Uppercase<T>; const t: U2<"a" | "b"> = "x";
// ---
type U3 = Record<"a", 1>; const u: U3 = 1;
// ---
type U4 = Capitalize<string>; const v: U4 = "a";
// ---
type K1 = keyof [1]; const w: K1 = "x";
// ---
const x: undefined = undefined! as keyof number[];
// ---
const y: undefined = undefined! as keyof Array<1>;
// ---
const z: undefined = undefined! as keyof readonly [1];
