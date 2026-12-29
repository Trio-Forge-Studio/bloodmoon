declare const un: number[] | undefined; declare const xs: number[]; let n = 0; declare const o: { x: number; y?: string }; declare const nl: number[] | null; declare const nu: number[] | number;
declare const tu: [number, string?]; class C { private p = 1; v = 2; } declare const c: C;
// ---
{ const [a] = un; }
{ const [a] = nl; }
{ const [a] = nu; }
{ const { x = "s" }: { x?: number } = {}; }
{ const { x = "s" }: { x: number } = o; }
{ const f = ({ x = "s" }: { x?: number }) => x; }
{ function f({ x = "s" }: { x?: number }) { return x; } }
{ const f = ([x = "s"]: number[]) => x; }
{ const f: (v: { x?: number }) => void = ({ x = "s" }) => {}; }
{ const { x = "s" } = o; const z: number = x; }
{ const { x: { z = "s" } }: { x: { z?: number } } = { x: {} }; }
{ const { x: [z = "s"] = [1] }: { x?: number[] } = {}; }
{ const { x: [z] = ["s"] }: { x?: number[] } = {}; }
{ for (const { x = "s" } of [o]) print(x); }
{ const f = ({ y = undefined }: { y?: string }) => { const z: string = y; }; }
{ const [a, b] = tu; const z: string = b; }
{ const { nope: a } = o; }
{ const { "nope": a } = o; }
{ const { nope } = o; }
{ const { nope: { a } } = o; }
{ ({ nope: n } = o); }
{ ({ "nope": n } = o); }
{ ({ p: n } = c); }
{ const { p: a } = c; }
{ const { p } = c; }
{ const { x: a, x: { b } } = o; }
{ const { 5: a } = o; }
{ ({ 5: n } = o); }
{ const [a = "x", b = 2] = [1]; const z: number = a; }
{ const [a, b] = [1, 2] as const; const z: 3 = b; }
{ const [a] = "abc"; const z: number = a; }
{ const { size } = "abc"; }
{ const { a } = 5; }
{ let q: { v?: number } = {}; ({ v: n } = q); }
{ let q: { v?: number } = {}; ({ v: n = 1 } = q); }
{ [xs[0], n] = [1, "x"]; }
{ [o.x, o.y] = [1, 2]; }
