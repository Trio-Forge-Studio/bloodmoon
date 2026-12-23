declare const xs: number[];
declare const triple: [number, string, boolean];
declare const o: { a: number; readonly b: string; c?: boolean; m(): void };
declare const u: { k: "a"; x: number } | { k: "b"; y: string };
declare const index: { [k: string]: number; a: number };
declare const ro: readonly [number, string];
declare const text: string;
declare const which: "a" | "c";
class C { p = 1; private q = 2; m() { return this.q; } r = "a"; }
let p = 0;
let q = "";
let ns: number[] = [];
let ss: string[] = [];
let mix: (string | boolean)[] = [];
let bag: { b?: string };
// ---
{ const [, ...r] = triple; const n: [string, boolean] = r; }
{ const [, ...r] = triple; const n: [string] = r; } // differs: the message or its place
{ const [...r] = triple; const n: [number, string, boolean] = r; }
{ const [, , , ...r] = triple; const n: [] = r; }
{ const [, , , ...r] = triple; const n: [number] = r; } // differs: the message or its place
{ const [, ...r] = ro; r[0] = "a"; }
{ const [, ...r] = text; const n: string[] = r; }
{ const [, ...r] = text; const n: number[] = r; } // differs: the message or its place
{ const [, ...r] = [1, "a", true]; const n: [string, boolean] = r; }
{ const [...r] = [1, 2]; r.push(3); }
{ const [...r] = [1, 2]; const n: [number, number] = r; } // differs: the message or its place
{ const [a, ...r] = [1]; const n: [] = r; }
{ const [a, ...[b, ...r]] = triple; const n: [boolean] = r; }
{ const [a, b, ...r] = [1]; }
{ const { a, ...r } = o; r.b = "x"; r.m(); }
{ const { a, ...r } = o; print(r.a); } // differs: the message or its place
{ const { a, b, ...r } = o; print(r.b); } // differs: the message or its place
{ const { k, ...r } = u; print(r.k); } // differs: the message or its place
{ const { k, ...r } = u; const n: { x: number } | { y: string } = r; }
{ const { a, ...r } = index; const n: { [k: string]: number } = r; }
{ const { [which]: a, ...r } = o; print(r.b); }
{ const { [which]: a, ...r } = o; print(r.c); } // differs: the message or its place
{ const { p, ...r } = new C(); print(r.r); }
{ const { p, ...r } = new C(); r.m(); } // differs: the message or its place
{ const { ...r } = 5; }
{ const { ...r } = text; }
{ const [...r, a] = xs; }
{ const { ...r, a } = o; }
{ const [...r = []] = xs; }
{ [p, ...ns] = xs; }
{ [p, ...ss] = triple; } // wording: the lines that explain it
{ [p, ...mix] = triple; }
{ [p, ...ns] = [1, 2, "a"]; } // wording: the lines that explain it
{ [p, ...[q, ...mix]] = triple; }
{ [...ns, p] = xs; }
{ [...ns = []] = xs; }
{ ({ a: p, ...bag } = { a: 1 }); }
{ ({ a: p, ...ns } = o); } // differs: the message or its place
{ ({ ...bag, a: p } = { a: 1 }); }
{ ({ ...{ a: p } } = { a: 1 }); }
{ ({ ...(p) } = o); } // wording: how the type is written
{ ({ ...({ a: p }) } = o); }
{ ({ ...o.a } = o); } // wording: how the type is written
{ ({ ...q } = o); } // wording: how the type is written
{ const f = ([a, ...r]: [number, ...string[]]) => r; const n: string[] = f([1, "a"]); }
{ const f = ([a, ...r]: [number, ...string[]]) => r; const n: number[] = f([1, "a"]); } // differs: the message or its place
{ const f = ({ a, ...r }: { a: number; b: string }) => r; print(f({ a: 1, b: "b" }).b); }
{ const f = ({ a, ...r }: { a: number; b: string }) => r; print(f({ a: 1, b: "b" }).a); } // differs: the message or its place
{ [p, ...xs] = [1]; }
{ const h = { a: 1 }; ({ ...h } = o); }
