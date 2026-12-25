// What a test leaves of an `unknown` is a `{}` that nobody wrote: it has no keys to go by.
export {};
declare const take: (record: Record<string, string>) => void;
declare const v: unknown; declare const e: {}; declare const o: {} | undefined; declare const all: {} | null | undefined;
interface Named { name: unknown; deep: { value: unknown } } declare const h: Named;
// ---
take(v || {});
take(v ?? {});
take(e); take(e || {}); take(o || {}); take(o ?? {}); take({});
if (v) take(v);
if (v !== undefined && v !== null) take(v);
if (v !== undefined) take(v); if (v !== undefined) { const x: 1 = v; }
if (v != undefined) take(v);
take(v!);
if (typeIs(v, "table")) take(v);
if (e) take(e); if (o) take(o); if (all) take(all);
if (h.name) take(h.name); if (h.deep.value) take(h.deep.value);
if (v) { const w = v; take(w); let x = v; x = 5; x = "a"; x = {}; take(x); }
if (v) { const w: {} = v; take(w); }
if (v) { let w: Record<string, unknown> = v; let x: { [k: string]: any } = v; let y: { [k: number]: string } = v; let z: { a?: string } = v; }
if (v) { const x: 1 = v; const y: 1 = [v]; const z: 1 = { v }; }
const x: 1 = v || {}; const y: 1 = v ?? {}; const z: 1 = v || "a"; const w: 1 = v ?? 5;
const x: 1 = [v || {}, e]; const y: 1 = [v!, {}]; const z: 1 = [v!, e, 1];
if (v) { "a" in v; } if (o) { "a" in o; } "a" in e; "a" in v!;
if (v && "a" in v) { const x: 1 = v; }
function f<T>(t: T, k: T | undefined) { take(t || {}); take(k ?? {}); const x: 1 = t || {}; const y: 1 = k ?? {}; }
function f<T>(t: T) { if (t) { take(t); const x: 1 = t; "a" in t; } }
function f<T extends unknown>(t: T) { take(t!); }
function f<T extends {}>(t: T) { take(t); }
function f(x: unknown) { if (!x) { const y: 1 = x; } else { const y: 1 = x; } const z: 1 = x; }
function f(x: unknown) { if (x === undefined) return; const y: 1 = x; if (x === null) return; const z: 1 = x; take(x); }
function f(x: unknown) { x ||= {}; take(x); } 
function f(x: unknown) { x ??= {}; take(x); }
declare function id<T>(t: T): T; if (v) { take(id(v)); const x: 1 = id(v); }
declare function all2<T>(a: T, b: T): T; if (v) { const x: 1 = all2(v, {}); take(all2(v, {})); }
declare function keys<T>(r: Record<string, T>): T; if (v) { const x: 1 = keys(v); } const y: 1 = keys(e);
if (v) { const x = v as Record<string, string>; const y = v as string; const z = v as { a: 1 }; }
if (v) { take({ ...v }); const x: 1 = { ...v }; }
if (v) { for (const [k, x] of pairs(v)) { const y: 1 = k; const z: 1 = x; } }
type R<T> = T extends Record<string, string> ? 1 : 2; if (v) { const w = v; const x: 3 = undefined! as R<typeof w>; } const y: 3 = undefined! as R<{}>;
if (v) { v.a; v["a"]; v(); } 
if (v) { if (v === "a") { const x: 1 = v; } if (v === e) { const x: 1 = v; } switch (v) { case 5: { const x: 1 = v; } } }
if (v) { if (typeIs(v, "string")) { const x: 1 = v; } else { const x: 1 = v; take(v); } }
if (v) { if (typeOf(v) === "string") { const x: 1 = v; } if (typeIs(v, "number")) { const x: 1 = v; } }
try {} catch (err) { if (err) take(err); const x: 1 = err || {}; }
