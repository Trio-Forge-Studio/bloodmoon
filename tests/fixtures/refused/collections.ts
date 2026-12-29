declare const m: Map<string, number>;
declare const s: Set<number>;
declare const o: { m?: Map<string, number>; s: Set<number> };
declare const either: Map<string, number> | Set<[string, number]>;
declare const both: Array<number> | Set<number>;
declare const some: Iterable<number>;
declare const p: Vector3;
declare const xs: Array<number>;
declare function many(...values: Array<unknown>): void;
declare function gen(): Generator<number>;
// ---
{ for (const x of some) print(x); }
{ for (const x of either) print(x); }
{ for (const x of both) print(x); }
{ for (const x of s) print(x); }
{ for (const x of gen()) print(x); }
{ const x = [...some]; }
{ const x = [...either]; }
{ const x = [1, ...both]; }
{ many(...some); }
{ many(...both); }
{ many(...s); }
{ many(...s, 1); }
{ many(...m, ...m); }
{ m.get?.("a"); }
{ s.add?.(1); }
{ o.m?.get("a"); }
{ o.m?.get?.("a"); }
{ o.s.has?.(1); }
{ xs.push?.(1); }
{ p.add?.(p); }
{ p.Dot?.(p); }
{ const x = m.get; }
{ const x = s.size; }
{ const x = p.add; }
{ const x = p.Cross; }
{ print(m.size); }
{ const { get } = m; }
{ const x = m["get"]("a"); }
{ const x = m["get"]; }
{ for (const end of s) print(1); } // missed: it goes by another name in Luau
{ const x = $range(1, 2); }
{ print($range(1, 2)); }
{ print(...$range(1, 2)); }
{ const x = [...$range(1, 2)]; }
{ const x = $range; }
{ for (const x of $range(1, 2)) print(x); }
{ for (const x of ($range(1, 2))) print(x); }
{ if (m.size() > 1) print(1); }
{ const M = Map; }
{ print(Set); }
{ const x = [Array, 1]; }
{ const x = new Map<string, number>(); }
{ const x = new (Map)<string, number>(); }
{ const M = Map as unknown; }
{ const V = Vector3; print(new V(1)); }
{ const x = Vector3.zero; }
{ const x = WeakMap; }
// ---
{ const o = { ...new Map<string, number>() }; }
{ const o = { a: 1, ...[1, 2] }; }
{ const o = { ...new Set([1]), b: 2 }; }
{ interface P extends Map<string, number> {} const p = undefined! as P; const o = { ...p }; } // missed: the entries of a list, a map or a set would become fields of the object
{ const m = new Map<string, number>() as Map<string, number> | undefined; const o = { ...m }; }
{ interface F { foo(): void; foo(this: void): void } const f = undefined! as F; f.foo(); f.foo(); }
{ interface F { foo(): void; foo(this: void): void } const f = undefined! as F; f["foo"](); }
{ interface F { foo(): void; foo(this: void): void } const f = undefined! as F; f.foo?.(); }
{ interface F { foo(): void; foo(this: void): void } const f = undefined! as F; const g = f.foo; }
{ interface F { a(): void } interface G { a: () => void } const f = undefined! as F | G; f.a(); }
{ type T = string & { readonly [n: number]: string }; const v = undefined! as T | string[]; print(v[0]); }
{ type T = string & { readonly [n: number]: string }; const v = undefined! as T | string[] | undefined; print(v?.[0]); }
{ type T = string & { readonly [n: number]: string }; const v = undefined! as T | undefined; print(v?.[0]); }
{ function f<T extends string[] | (string & { readonly [n: number]: string })>(v: T) { return v[0]; } }
{ print($getModuleTree("./nothing")); }
{ const name = "./nothing"; print($getModuleTree(name)); }
{ print($getModuleTree); }
