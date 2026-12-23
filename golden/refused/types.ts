interface P { x: number; y?: string; readonly z: boolean }
type U = { k: "a"; a: number } | { k: "b"; b: string };
declare const p: P;
declare const u: U;
declare const ms: string | undefined;
declare const mn: number | undefined;
declare const xs: number[];
declare let ln: number;
declare let lsn: string | number;
declare function f(a: number, b?: string): number;
declare function g(...xs: number[]): void;
declare function h<T extends { id: number }>(x: T): T;
// ---
{ const a: number = "s"; } // differs: the message or its place
{ const a: string = p.y; } // differs: the message or its place
{ const a: string | undefined = p.y; }
{ p.x = "1"; } // differs: the message or its place
{ p.z = true; } // differs: the message or its place
{ p.w; } // differs: the message or its place
{ const a: P = { x: 1 }; } // differs: the message or its place
{ const a: P = { x: 1, z: true }; }
{ const a: P = { x: 1, z: true, q: 1 }; }
{ f(); } // differs: the message or its place
{ f(1, 2); } // wording: the message
{ f(1, "a", 3); } // differs: the message or its place
{ f("a"); }
{ f(1, undefined); }
{ g(1, 2, "3"); }
{ g(...xs); }
{ h({ id: 1, z: 2 }).z; }
{ h({ z: 2 }); } // differs: the message or its place
{ ms.size(); } // differs: the message or its place
{ if (ms) ms.size(); }
{ if (!ms) ms.size(); } // differs: the message or its place
{ if (ms !== undefined) ms.size(); else ms.size(); }
{ mn + 1; }
{ (mn ?? 1) + 1; }
{ u.a; } // differs: the message or its place
{ if (u.k === "a") u.a; else u.b; }
{ if (u.k === "a") u.b; } // differs: the message or its place
{ if (u.k === "c") u.k; } // differs: the message or its place
{ switch (u.k) { case "a": u.a; break; default: u.b; } }
{ const c = 1; c = 2; }
{ let c = 1; c = 2; }
{ let c = 1; c = "2"; } // differs: the message or its place
{ nope; }
{ nope(); }
{ p.x(); } // differs: the message or its place
{ xs.map(v => v.size()); } // differs: the message or its place
{ xs.map(v => v + 1).push("a"); }
{ xs.push("a"); }
{ xs[0] = "a"; } // differs: the message or its place
{ xs["a"]; } // differs: the message or its place
{ const a: string[] = xs; } // differs: the message or its place
{ const a = (q) => q; }
{ const a: (q: number) => string = q => q; } // differs: the message or its place
{ const a: (q: number) => string = q => `${q}`; }
{ const a: () => void = () => 1; }
{ function z(): number {} }
{ function z(): number { if (ln > 1) return 1; } }
{ function z(): string { return 1; } } // differs: the message or its place
{ function z(a: number) { return a; } z(1).size(); } // differs: the message or its place
{ let q: number; q + 1; }
{ let q: number; q = 1; q + 1; }
{ const a = 1; const a = 2; } // differs: the message or its place
{ lsn = 1; lsn.size(); } // differs: the message or its place
{ lsn = "a"; lsn.size(); }
{ if (typeIs(lsn, "string")) lsn.size(); else lsn + 1; }
{ if (typeIs(lsn, "string")) lsn + 1; else lsn.size(); } // differs: the message or its place
{ ln = lsn; } // differs: the message or its place
{ ln < "a"; }
{ ln - "a"; }
{ "a" - 1; }
{ ln === "a"; } // wording: the message
{ const t: [number, string] = [1, "a"]; t[0] + 1; }
{ const t: [number, string] = ["a", 1]; } // differs: the message or its place
{ const t: [number, string] = [1]; } // differs: the message or its place
{ const a: "x" | "y" = "z"; } // differs: the message or its place
{ const a: "x" | "y" = "x"; }
{ const a: { [k: string]: number } = { a: "1" }; } // differs: the message or its place
{ const a: { [k: string]: number } = { a: 1 }; a.q + 1; }
{ let a: Nope; }
{ let a: P<number>; }
{ let a: Array; }
{ const { q } = p; }
{ const { x, y = 1 } = p; }
{ const [a, b] = xs; a + b; }
{ for (const v of 5) print(v); }
{ for (const v of xs) v.size(); } // differs: the message or its place
{ function z() { break; } } // differs: the message or its place
{ xs.sort((a, b) => a - b); } // wording: the message
{ xs.filter(v => v); } // differs: the message or its place
{ xs.reduce((a, b) => a + b, "s"); }
{ xs.find(v => v > 1) + 1; }
{ const a = ms!; a.size(); }
{ p?.x; }
{ p satisfies P; }
{ p as unknown as string; }
{ p as string; } // wording: the message
{ const a: unknown = 1; a + 1; }
{ const a: unknown = 1; if (typeIs(a, "number")) a + 1; }
{ const a: never = 1; } // differs: the message or its place
{ const a: () => number = () => { throw "x"; }; }
{ 1 = 2; } // differs: the message or its place
{ f(1) = 2; } // differs: the message or its place
{ xs.size = 1; } // differs: the message or its place
{ let z2 = z3; let z3 = 1; } // differs: the message or its place
{ const w = { a: 1, a: 2 }; } // differs: the message or its place
{ const n1: number = f; } // wording: the message
{ const n1: number = ln as number | undefined; } // differs: the message or its place
{ const n1: object = 1; } // differs: the message or its place
{ const n1: {} = 1; }
{ const n1: { x: number } = p; }
{ const n1: P = { x: 1, y: undefined, z: false }; }
{ const fn: (a: number) => void = (a: number, b: number) => {}; } // differs: the message or its place
{ const fn: (a: number, b: number) => void = (a: number) => {}; }
{ const fn: (a: number) => void = (a: string) => {}; } // differs: the message or its place
{ let q: number; if (ln > 1) q = 1; q + 1; }
{ let q: number; if (ln > 1) q = 1; else q = 2; q + 1; }
{ let q: number; while (ln > 1) { q = 1; } q + 1; }
{ let q: number | undefined; q; }
{ let q: number; const w = () => q; q = 1; w(); }
{ const w = () => q; const q = 1; w(); }
{ ln + mn; }
{ mn < 1; }
{ ms + 1; }
{ ms + "a"; }
{ mn + "a"; }
{ -mn; }
{ let i = mn; i++; } // differs: the message or its place
{ throw "a"; }
{ function z(): number { throw "a"; } }
{ f(...xs); }
{ xs.push(ms); } // wording: the message
{ const a = { b: 1 }; a.b = "s"; } // differs: the message or its place
{ const a = [1, "a"]; a[0].size(); } // differs: the message or its place
{ let a = "x"; a = "y"; }
{ let a = ln > 1 ? "x" : 2; a = true; } // differs: the message or its place
{ if (f) print(1); }
{ break; }
{ return 1; }
