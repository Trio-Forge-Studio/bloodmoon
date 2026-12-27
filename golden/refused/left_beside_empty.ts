// What a test leaves of an `unknown` meets a `{}` that somebody wrote: TypeScript 7.1 keeps the first, whatever the order.
export {};
declare const take: (record: Record<string, string>) => void;
declare const v: unknown; declare const e: {}; declare const all: {} | null | undefined; interface E {} declare const i: E; type A = {}; declare const al: A;
declare const none: { [K in never]: 1 }; class C {} declare const c: C; declare const b: boolean;
// ---
take(v || {});
take(v ?? {});
take(v || e);
take(v ?? e);
take(e || v!);
take(v || al); take(al || v!);
take(v || i); take(i || v!);
take(v || c); take(c || v!);
take(v || none); take(none || v!);
take(all || {}); take(all ?? {}); take(all || e);
const f = () => b ? v! : {}; take(f());
const f = () => b ? {} : v!; take(f());
const f = () => { if (b) return v!; return {}; }; take(f());
const f = () => { if (b) return {}; return v!; }; take(f());
const x = [v!, {}]; take(x[0]);
const x = [{}, v!]; take(x[0]);
const x = [v!, e]; take(x[0]);
const x = [e, v!]; take(x[0]);
const x = [e, {}]; take(x[0]);
const x = [{}, e]; take(x[0]);
const x = [i, {}]; take(x[0]);
const x = [{}, i]; take(x[0]);
const x = [e, i]; take(x[0]);
const x = [i, e]; take(x[0]);
const x = [{}, e, v!]; take(x[0]); const y = [i, {}, v!, e]; take(y[0]);
const x: 1 = [v!, 1]; const y: 1 = ["a", v!, {}];
const x: 1 = [v!, { a: 1 }]; const y: 1 = [{ a: 1 }, v!, {}];
const x: 1 = [e, { a: 1 }]; const y: 1 = [{}, { a: 1 }];
if (v) { const w = [v, {}]; take(w[0]); }
let w = v || {}; w = {}; take(w);
function f<T>(t: T) { take(t || {}); take(t ?? {}); }
function f<T>(t: T) { const x: 1 = [t!, v!]; const y: 1 = [t!, {}]; const z: 1 = [t!, v!, {}]; }
const o = { ...(v || {}) }; take(o);
const { a } = v || {};
const x: 1 = [v!, undefined, {}]; const y: 1 = [{}, null, v!];
take((v || {}) || {}); take((v ?? {}) || e);
declare const t: (x: {}) => void; t(v || {}); t(v ?? {}); t(v || e); t([v || {}, {}]); t(b ? v! : {});
declare const t: (x: object) => void; t(v || {});
declare const t: (x: object) => void; t(v ?? {});
declare const t: (x: object) => void; t({}); t(e); t(e || {});
declare const t: (x: unknown) => void; t(v || {}); t(v ?? {}); t(b ? v! : {}); t([v || {}, {}]);
declare const t: (x: { a?: string }) => void; t(v || {});
declare const t: (x: { a?: string }) => void; t(v ?? {}); t(b ? v! : {}); t(b ? {} : v!);
declare const t: (x: { a?: string }) => void; t(e); t({}); t(e || {}); t(all || {}); t(all ?? {});
const x = v ?? {}; const y: {} = x; const z: unknown = x; if (typeIs(x, "string")) { const s: string = x; } for (const [k, w] of pairs(x)) {}
const x = v ?? {}; x.a; "a" in x; const y: object = x;
if (v) { const x = b ? v : {}; const y: {} = x; take(x); }
if (v) { const x = b ? v : {}; const y: { a?: string } = x; const z: object = x; }
const x: {}[] = [v || {}, {}]; const y: { a?: string }[] = [v || {}, {}];
const x: 1 = [v || {}, {}]; const y: 1 = [{}, v ?? {}];
const x = v || { a: 1 }; const y: {} = x; const z: 1 = x; x.a;
const x = v ?? { a: 1 }; const y: { a?: number } = x;
const { a } = (v || { a: 1 }) as { a: number }; const w: { a: number } = v || { a: 1 };
const x: 1 = v || []; const y: 1 = v ?? "a"; const z: 1 = b ? v! : [1]; const w: 1 = v || (() => 1);
let x: unknown = v; if (!x) x = {}; const y: {} = x; take(x);
let x: unknown = v; if (x === undefined || x === null) x = {}; const y: {} = x; take(x);
const o: Record<string, unknown> = v || {};
const o = (v || {}) as Record<string, unknown>; const p = (v ?? {}) as { a?: string }; o.a; p.a;
type G<T> = {}; declare const g: G<1>; take(v || g); type M = { [K in never]: 1 }; declare const m: M; take(v || m); type I = E; declare const j: I; take(v || j);
type G<T> = {}; declare const g: G<1>; take(g || v!); // missed: a `{}` under the name of an alias with type parameters counts as always true, so that nothing is left of the other side
type N = NonNullable<unknown>; declare const n: N; take(n); take(n || {}); take(v || n); take(n || v!); type U = unknown & {}; declare const u: U; take(u); take(v || u);
function f<T extends {}>(t: T) { const x: 1 = [t, {}]; const y: 1 = [t, v!]; take(b ? t : v!); }
declare function id<T>(a: T, b: T): T; const x: 1 = id(v!, {}); const y: 1 = id({}, v!); take(id(v!, {}));
const x = { p: v || {}, q: [v ?? {}, e] }; take(x.p); take(x.q[0]);
