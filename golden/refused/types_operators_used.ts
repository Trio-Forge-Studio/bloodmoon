// Generic code as projects write it: emitters, stores, schemas, and the helpers of @rbxts/types.
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; const a1: undefined = a.get("x");
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; a.set("y", 1);
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; a.set("x", 1).set("z", 1);
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; a.each((k, v) => { const b: undefined = k; const c: undefined = v; });
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }> = { state: S } & { [K in keyof A]: A[K] extends (s: S, ...a: infer P) => S ? (...a: P) => void : never }; declare function store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }>(s: S, a: A): Store<S, A>; const st = store({ n: 1 }, { inc: (s: { n: number }, by: number) => ({ n: s.n + by }), reset: () => ({ n: 0 }) });
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }> = { state: S } & { [K in keyof A]: A[K] extends (s: S, ...a: infer P) => S ? (...a: P) => void : never }; declare function store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }>(s: S, a: A): Store<S, A>; const st = store({ n: 1 }, { inc: (s: { n: number }, by: number) => ({ n: s.n + by }), reset: () => ({ n: 0 }) }); st.inc(1);
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }> = { state: S } & { [K in keyof A]: A[K] extends (s: S, ...a: infer P) => S ? (...a: P) => void : never }; declare function store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }>(s: S, a: A): Store<S, A>; const st = store({ n: 1 }, { inc: (s: { n: number }, by: number) => ({ n: s.n + by }), reset: () => ({ n: 0 }) }); st.inc("a");
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }> = { state: S } & { [K in keyof A]: A[K] extends (s: S, ...a: infer P) => S ? (...a: P) => void : never }; declare function store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }>(s: S, a: A): Store<S, A>; const st = store({ n: 1 }, { inc: (s: { n: number }, by: number) => ({ n: s.n + by }), reset: () => ({ n: 0 }) }); st.reset();
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }> = { state: S } & { [K in keyof A]: A[K] extends (s: S, ...a: infer P) => S ? (...a: P) => void : never }; declare function store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }>(s: S, a: A): Store<S, A>; const st = store({ n: 1 }, { inc: (s: { n: number }, by: number) => ({ n: s.n + by }), reset: () => ({ n: 0 }) }); st.state.n;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }> = { state: S } & { [K in keyof A]: A[K] extends (s: S, ...a: infer P) => S ? (...a: P) => void : never }; declare function store<S, A extends { [k: string]: (s: S, ...a: never[]) => S }>(s: S, a: A): Store<S, A>; const st = store({ n: 1 }, { inc: (s: { n: number }, by: number) => ({ n: s.n + by }), reset: () => ({ n: 0 }) }); st.nope;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Schema = { [k: string]: "string" | "number" | Schema }; type Infer<S> = { [K in keyof S]: S[K] extends "string" ? string : S[K] extends "number" ? number : Infer<S[K]> }; declare function parse<const S extends Schema>(s: S): Infer<S>; const pa = parse({ a: "string", b: { c: "number" } });
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Schema = { [k: string]: "string" | "number" | Schema }; type Infer<S> = { [K in keyof S]: S[K] extends "string" ? string : S[K] extends "number" ? number : Infer<S[K]> }; declare function parse<const S extends Schema>(s: S): Infer<S>; const pa = parse({ a: "string", b: { c: "number" } }); const pb: undefined = pa;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Schema = { [k: string]: "string" | "number" | Schema }; type Infer<S> = { [K in keyof S]: S[K] extends "string" ? string : S[K] extends "number" ? number : Infer<S[K]> }; declare function parse<const S extends Schema>(s: S): Infer<S>; const pa = parse({ a: "string", b: { c: "number" } }); const pc: undefined = pa.b.c;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; declare function pipe<A, B>(a: A, f: (a: A) => B): B; declare function pipe<A, B, C>(a: A, f: (a: A) => B, g: (b: B) => C): C; const pd: undefined = pipe(1, x => `${x}`, y => [y]);
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; const cfg = { a: 1, b: "x" } satisfies Record<string, number | string>;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; const cfg = { a: 1, b: "x" } satisfies Record<string, number | string>; const pe: undefined = cfg.a;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; const pf = { a: 1, c: true } satisfies { a: number; b?: 1 };
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Flat<T> = T extends readonly (infer U)[] ? Flat<U> : T; declare function flat<T>(x: T): Flat<T>[]; const pg: undefined = flat([[1, [2]], ["a"]]);
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Method<T, K extends keyof T> = T[K] extends (...a: infer A) => infer R ? { a: A; r: R } : never; const ph: undefined = undefined! as Method<Part, "GetMass">;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; type Method<T, K extends keyof T> = T[K] extends (...a: infer A) => infer R ? { a: A; r: R } : never; const pi: undefined = undefined! as Method<{ f(x: 1): 2 }, "f">;
// ---
interface A1<T> { get<K extends keyof T>(k: K): T[K]; set<K extends keyof T>(k: K, v: T[K]): this; each(f: <K extends keyof T>(k: K, v: T[K]) => void): void } declare const a: A1<{ x: number; y: string }>; declare function curry<A extends unknown[], B extends unknown[], R>(f: (...a: [...A, ...B]) => R, ...a: A): (...b: B) => R; const pj: undefined = curry((a: number, b: string, c: boolean) => 1 as const, 1);
// ---
type E1 = ExtractMembers<Part, number>; const a: undefined = undefined! as keyof E1;
// ---
type E2 = ExcludeMembers<{ a: 1; b: string }, string>; const b: undefined = undefined! as E2;
// ---
const c: InstancePropertyNames<Part> = "Foo"; // wording: a type written in place, or an alias, is shown in short
// ---
const d: InstanceMethodNames<Part> = "Anchored";
// ---
const e: InstanceEventNames<Part> = "Touched";
// ---
const f: InstanceEventNames<Part> = "Size";
// ---
const u = new Map<string, { a: number }>(); const v = new ReadonlyMap([["a", 1]]); function g<T extends Instance>(o: T, k: InstancePropertyNames<T>) { const v = o[k]; const u: undefined = v; } // wording: shown without its alias
// ---
const v = new ReadonlyMap([["a", 1]]); function g1<T extends Instance, K extends InstancePropertyNames<T>>(o: T, k: K, v: T[K]) { o[k] = v; }
// ---
declare function tween<T extends Instance>(o: T, p: Partial<ExtractMembers<T, Tweenable>>): void; tween(new Instance("Part"), { Transparency: 1, Position: new Vector3() });
// ---
declare function tween<T extends Instance>(o: T, p: Partial<ExtractMembers<T, Tweenable>>): void; tween(new Instance("Part"), { Name: "a" });
// ---
type ReconstructTest = Reconstruct<{ a: 1 } & { b: 2 }>; const h: undefined = undefined! as ReconstructTest;
// ---
const i: undefined = undefined! as UnionToIntersection<{ a: 1 } | { b: 2 }>;
// ---
const j: undefined = undefined! as Writable<{ readonly a: 1 }>;
// ---
const k: undefined = undefined! as WritablePropertyNames<{ readonly a: 1; b: 2 }>;
// ---
type ReadonlyPropertyNames2 = keyof WritableInstanceProperties<Part>; const l: undefined = undefined! as ReadonlyPropertyNames2; // wording: shown without its alias
// ---
const m: undefined = undefined! as ExtractKeys<{ a: 1; b: "x"; c: 2 }, number>;
// ---
const n: undefined = undefined! as ExcludeKeys<{ a: 1; b: "x" }, number>;
// ---
const o: undefined = undefined! as ThisParameterType<(this: Part) => void>;
// ---
const p: undefined = undefined! as OmitThisParameter<(this: Part, x: 1) => 2>;
// ---
function q<T extends keyof Services>(n: T): Services[T] { return game.GetService(n); }
// ---
const q1: undefined = q("Players");
// ---
function q<T extends keyof Services>(n: T): Services[T] { return game.GetService(n); } q("Foo");
// ---
function r<T extends EnumItem>(e: T): T["Name"] { return e.Name; }
// ---
const r1: undefined = r(Enum.KeyCode.A);
// ---
type KC = Enum.KeyCode["Name"]; const r2: KC = "Nope"; // wording: a type written in place, or an alias, is shown in short
// ---
const r3: undefined = undefined! as (typeof Enum)["KeyCode"]["A"]["Value"];
// ---
const v = new ReadonlyMap([["a", 1]]); function s<T extends keyof CreatableInstances>(c: T, props: Partial<WritableInstanceProperties<CreatableInstances[T]>>, kids?: Instance[]) { const i = new Instance(c); for (const [k, v] of pairs(props as never as Map<string, unknown>)) (i as never as { [k: string]: unknown })[k] = v; kids?.forEach(x => { x.Parent = i; }); return i; }
// ---
const s1: undefined = s("Frame", { Size: new UDim2() });
// ---
const v = new ReadonlyMap([["a", 1]]); function s<T extends keyof CreatableInstances>(c: T, props: Partial<WritableInstanceProperties<CreatableInstances[T]>>, kids?: Instance[]) { const i = new Instance(c); for (const [k, v] of pairs(props as never as Map<string, unknown>)) (i as never as { [k: string]: unknown })[k] = v; kids?.forEach(x => { x.Parent = i; }); return i; } s("Frame", { Size: 1 });
// ---
type Child = Folder & { Remotes: Folder & { Fire: RemoteEvent<(x: number) => void> } }; declare const t: Child; t.Remotes.Fire.FireServer(1);
// ---
type Child = Folder & { Remotes: Folder & { Fire: RemoteEvent<(x: number) => void> } }; declare const t: Child; t.Remotes.Fire.FireServer("a");
// ---
type Child = Folder & { Remotes: Folder & { Fire: RemoteEvent<(x: number) => void> } }; declare const t: Child; const u = new Map<string, { a: number }>(); t.Remotes.Fire.OnServerEvent.Connect((p, x) => { const u: undefined = x; });
// ---
type Child = Folder & { Remotes: Folder & { Fire: RemoteEvent<(x: number) => void> } }; declare const t: Child; const t1: undefined = t.FindFirstChild("Remotes");
// ---
type Child = Folder & { Remotes: Folder & { Fire: RemoteEvent<(x: number) => void> } }; declare const t: Child; const t2: undefined = t.WaitForChild("Remotes");
// ---
const u = new Map<string, { a: number }>(); const u1: undefined = u.get("a");
// ---
const u = new Map<string, { a: number }>(); const v = new ReadonlyMap([["a", 1]]); for (const [k, v] of u) { const u2: undefined = v; }
// ---
const v = new ReadonlyMap([["a", 1]]); const v1: undefined = v;
// ---
const w = opcall(() => 1);
// ---
if (w.success) { const w1: undefined = w.value; }
// ---
else { const w2: undefined = w.error; } const [x, y] = pcall((z: number) => "a", 1);
// ---
if (x) { const y1: undefined = y; }
// ---
else { const y2: undefined = y; }
// ---
type P1 = Parameters<RemoteEvent<(a: number, b: string) => void>["FireServer"]>; const z: undefined = undefined! as P1;
// ---
type ND = NominalTest & 1; type NominalTest = { readonly _nominal_X: unique symbol }; const z1: ND = 1;
// ---
type Ev = { join: [Player]; leave: [Player, string]; tick: [] };⏎class Emitter<E extends { [K in keyof E]: unknown[] }> { private h = {} as { [K in keyof E]?: Array<(...a: E[K]) => void> };⏎  on<K extends keyof E>(k: K, f: (...a: E[K]) => void) { const l = (this.h[k] ??= []); l.push(f); return this; }⏎  emit<K extends keyof E>(k: K, ...a: E[K]) { this.h[k]?.forEach(f => f(...a)); } }⏎const em = new Emitter<Ev>(); em.on("leave", (p, r) => { const c: undefined = r; });
// ---
type Ev = { join: [Player]; leave: [Player, string]; tick: [] };⏎class Emitter<E extends { [K in keyof E]: unknown[] }> { private h = {} as { [K in keyof E]?: Array<(...a: E[K]) => void> };⏎  on<K extends keyof E>(k: K, f: (...a: E[K]) => void) { const l = (this.h[k] ??= []); l.push(f); return this; }⏎  emit<K extends keyof E>(k: K, ...a: E[K]) { this.h[k]?.forEach(f => f(...a)); } }⏎const em = new Emitter<Ev>(); em.emit("tick"); em.emit("tick", 1);
// ---
type Ev = { join: [Player]; leave: [Player, string]; tick: [] };⏎class Emitter<E extends { [K in keyof E]: unknown[] }> { private h = {} as { [K in keyof E]?: Array<(...a: E[K]) => void> };⏎  on<K extends keyof E>(k: K, f: (...a: E[K]) => void) { const l = (this.h[k] ??= []); l.push(f); return this; }⏎  emit<K extends keyof E>(k: K, ...a: E[K]) { this.h[k]?.forEach(f => f(...a)); } }⏎const em = new Emitter<Ev>(); em.emit("join");
// ---
type Ev = { join: [Player]; leave: [Player, string]; tick: [] };⏎class Emitter<E extends { [K in keyof E]: unknown[] }> { private h = {} as { [K in keyof E]?: Array<(...a: E[K]) => void> };⏎  on<K extends keyof E>(k: K, f: (...a: E[K]) => void) { const l = (this.h[k] ??= []); l.push(f); return this; }⏎  emit<K extends keyof E>(k: K, ...a: E[K]) { this.h[k]?.forEach(f => f(...a)); } }⏎const em = new Emitter<Ev>(); em.on("nope", () => {});
// ---
declare const b: Button; b.clicked();⏎type Widget<T extends { Events?: object }> = { parent: 1; } & T["Events"];⏎type Button = Widget<B>; type Evs<T extends object> = { Events: T }; type Hov = { hovered: 1 };⏎type B = { A: 1 } & Evs<Hov & { clicked: () => boolean }>;
// ---
declare const b: Button; b.closed();⏎type Widget<T extends { Events?: object }> = { parent: 1; } & T["Events"];⏎type Button = Widget<B>; type Evs<T extends object> = { Events: T }; type Hov = { hovered: 1 };⏎type B = { A: 1 } & Evs<Hov & { clicked: () => boolean }>;
