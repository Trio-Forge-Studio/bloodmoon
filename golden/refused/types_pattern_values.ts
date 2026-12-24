declare const xs: number[]; declare const nv: never; declare const uk: unknown; declare const un: number[] | undefined;
declare const mixed: { a: number } | { b: string }; declare const tu: [number, string?]; declare const ot: [a: number, ...r: string[]];
declare function f(): LuaTuple<[number, string]>; declare function g<T>(v: T): T; declare const lt: LuaTuple<[number, string]>;
declare const m: Map<string, number>; declare const st: Set<number>; declare const it: IterableFunction<LuaTuple<[number, string]>>;
declare const ix: { [k: string]: number }; declare const key: string; declare const enk: "a" | "b"; declare const ab: { a: 1; b: 2 };
let n = 0; let s = ""; let o: { x: number; y?: string } = { x: 1 };
class C { private p = 1; protected q = 2; readonly r = 3; constructor(public v: number) {} }
declare const c: C;
// ---
{ const [a] = nv; }
{ const { a } = nv; }
{ [n] = nv; }
{ ({ a: n } = nv); }
{ const [a] = uk; }
{ const { a } = uk; }
{ const [a] = un!; }
{ const [a] = un ?? []; const b: number = a; }
{ const [a] = un ?? []; const b: undefined = a; }
{ const { a } = mixed; }
{ const { a = 1 } = mixed; }
{ const [a, b] = tu; const z: string = b; }
{ const [a, b = "x"] = tu; const z: string = b; }
{ const [a, b, d] = tu; }
{ const [a, b, d] = ot; const z: string = d; }
{ const [a, ...b] = ot; const z: string[] = b; }
{ const [a, ...b] = ot; const z: number[] = b; }
{ const [a, b] = f(); const z: string = a; }
{ const [a, b, d] = f(); }
{ const [a, b] = lt; }
{ const [a]: string[] = xs; }
{ const [a, b]: [number, number] = [1]; }
{ const { x }: { x: string } = o; }
{ const { x, x: y } = o; const z: string = y; }
{ const { y } = o; const z: string = y; }
{ const { y = "d" } = o; const z: string = y; }
{ const { y = 5 } = o; const z: string = y; }
{ const { [key]: a } = ix; const z: string = a; }
{ const { [key]: a } = o; }
{ const { [enk]: a } = ab; const z: 1 | 2 = a; }
{ const { [enk]: a } = ab; const z: 1 = a; }
{ const [k, v] = m; }
{ const [[k, v]] = m; const z: string = v; }
{ const [a] = st; const z: string = a; }
{ const [[a, b]] = it; const z: string = a; }
{ for (const [k, v] of m) { const z: string = v; } }
{ for (const [k, v, w] of m) print(w); }
{ for (const { x } of [o]) { const z: string = x; } }
{ for (const [a, b] of it) { const z: number = b; } }
{ for (const { a } of xs) print(a); }
{ const { p } = c; }
{ const { q } = c; }
{ const { r } = c; r = 1; }
{ ({ v: c.r } = c); }
{ ({ v: n, p: n } = c); }
{ const { v, ...rest } = c; print(rest.p); }
{ const { v, ...rest } = c; print(rest.r); }
{ const h = ([a]) => a; }
{ const h = ({ a }) => a; }
{ const h = ([a = 1]) => a; const z: string = h([]); }
{ const h = ({ a = 1 }) => a; h({ a: "x" }); }
{ const h = ({ a = 1 } = {}) => a; h(); h({}); h({ b: 1 }); }
{ const h = ([a, b]: [number, string]) => a; h([1]); }
{ function h({ a }: { a: number }, [b] = [a]) { const z: string = b; } }
{ function h({ a }, a) {} }
{ const { a, a } = ab; }
{ const [a, a] = xs; }
{ let a; [a] = xs; const z: string = a; }
{ let a; ({ x: a } = o); const z: string = a; }
{ let a: number; [[a]] = [xs]; print(a); }
{ let a: number; if (n) [a] = xs; print(a); }
{ let a: number; for ([a] of [xs]) print(a); print(a); }
{ const z: string = ([n] = xs)[0]; }
{ const z: { x: string } = ({ x: n } = o); }
{ [n, s] = f(); }
{ [s, n] = f(); }
{ [n, , s] = f(); }
{ [n, ...xs] = f(); }
{ [o.x, o.y] = f(); }
{ [o.y] = f(); }
{ [o.z] = xs; }
{ ({ ...o } = { x: 1 }); }
{ ({ ...o } = { y: "" }); }
{ ({ ...n } = o); }
{ [...s] = xs; }
{ [...[n, s]] = f(); }
{ [...[s]] = f(); }
{ [...{ length: n }] = xs; }
{ [n = "a"] = xs; }
{ [n = undefined] = xs; }
{ [n as number] = xs; }
{ [n!] = xs; }
{ [(n)] = xs; }
{ [n++] = xs; }
{ [f()] = xs; }
{ [f] = xs; }
{ [C] = xs; }
{ [undefined] = xs; }
{ [this] = xs; }
{ [un?.[0]] = xs; }
{ ({ a: un?.[0] } = ab); }
{ const [a, ...b, d] = xs; }
{ const [...b = []] = xs; }
{ [...n = 1] = xs; }
{ const [a?] = xs; }
{ const { x: [a] } = o; }
{ const { x: { zz } } = o; }
{ const { y: { size } } = o; }
{ const { y: { size } = "abc" } = o; }
{ try { } catch ([a]) { } }
{ try { } catch ({ a }) { print(a); } }
{ class D { constructor(public [a]: number[]) {} } }
{ class D { constructor(private { x }: { x: number }) {} } }
{ class D { m([a]: number[], { x }: { x: string }) { const z: string = a; } } }
{ const h: (v: [number, string]) => void = ([a, b]) => { const z: string = a; }; }
{ const h: (v: [number, string]) => void = ([a, b, d]) => {}; }
{ const h: (v: { x: number }) => void = ({ w }) => {}; }
{ g(([a]: [number]) => a)([""]); }
{ type T = [number, string]; const { 0: a, 1: b } = [1, ""] as T; const z: number = b; }
{ const { length } = xs; }
{ const { 0: a } = xs; const z: string = a; }
{ const { size } = "abc"; }
{ const { [n]: a } = xs; const z: string = a; }
{ declare const [a]: number[]; }
{ declare const { a }: { a: number }; }
{ let [a]; }
{ for (const [a] in ab) {} } // differs: the place or code
{ const h = ([a], b: number) => a; }
{ const h = function ({ x }: typeof o, { x: y }: typeof o) { const z: string = x + y; }; }
{ void ([n] = [""]); }
{ const z = delete n; }
{ delete o.x; }
{ delete o.y; }
{ delete c.r; }
{ delete ab["a"]; }
{ delete ix.foo; delete ix[key]; }
{ delete (o.y); delete o?.y; }
{ delete xs[0]; }
{ delete f(); }
{ n ??= 1; }
{ o.y ??= 1; }
{ o.y ||= "a"; const z: string = o.y; }
{ s -= 1; }
{ s += 1; n += ""; }
{ n += true; }
{ n **= "a"; }
{ (n, s) = 1; }
{ n = (s, 1); }
{ n = (print(1), s); }
{ xs = xs; }
{ c.r = 1; c.r++; c.r += 1; }
{ [c.r] = xs; }
{ void n = 1; }
{ (n) += 1; (n)++; }
{ let q: number | undefined; q ??= 1; const z: number = q; }
{ let q: number | undefined = un?.[0]; q ||= undefined; const z: number = q; }
