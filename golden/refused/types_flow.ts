interface O { n: number; [k: number]: string }
declare function given(): number | undefined;
declare const o: O;
declare const x: boolean;
// ---
{ const z = given(); if (z) { class A { static s = z + 1; } print(A); } }
{ const z = given(); if (z) { class A { s = z + 1; } print(A); } }
{ const z = given(); if (z) { class A { m() { return z + 1; } } print(A); } }
{ const z = given(); if (z) { function f() { return z + 1; } print(f); } }
{ const z = given(); if (z) { const f = () => z + 1; print(f); } }
{ const f = { q: (() => "a")() } satisfies { q: string }; const g: { q: "a" } = f; print(g); } // differs: the message or its place
{ delete o["n"]; }
{ const key = "n"; delete o[key]; }
{ delete o[3]; }
{ const v = (x ? { n: 1 } : undefined) || {}; print(v.n); }
{ print(((x ? { n: 1 } : undefined) || {}).n); }
{ const e = {}; print(((x ? { n: 1 } : undefined) || e).n); } // differs: the message or its place
{ print([1] === [1]); }
{ const p: { n?: number } = {}; print(p !== {}); }
{ print(given === (() => 1)); }
