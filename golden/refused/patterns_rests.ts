declare const an: any;
// ---
let l: ((x: number) => void)[]; [...l] = [(x) => { const n: null = x; }];
let l: [string, number]; [...l] = ["x"];
let l: number[]; [...l] = ["x"];
let l; [...l] = ["x", ["y", "z"]]; const n: null = l;
let l: any; [...l] = ["x", ["y", "z"]];
let l: [string, string][]; let h: string; [h = "s", ...l] = ["q", ["y", "z"], ["y"]];
let l: { x: [number, number] }[]; [...l] = [{ x: [1, 2] }, { x: [1] }];
let l: [string, string][]; for ([...l] of [[["y", "z"]]]) print(1);
let o = { a: 1, b: "x" }; let k = "b"; let x, y; ({ [k]: x, ...o } = o);
let o = { a: 1, b: "x" }; let k = "b"; let r; ({ [k]: r, ...o } = o);
let o = { a: 1, b: "x" }; const k = "b"; let x; ({ [k]: x, ...o } = o);
let o = { a: 1, b: "x" }; let k = "b"; let x; let p; ({ [k]: x, ...p } = o); const n: null = p;
let o = { a: 1, b: "x" }; let k = "b"; const { [k]: x, ...p } = o; const n: null = p;
let o: { a?: number; b?: string } = { a: 1 }; let k = "b"; let x; ({ [k]: x, ...o } = o);
let o = { a: 1, b: "x" }; let x; ({ a: x, ...o } = o);
let o = { a: 1, b: "x" }; let x: number; ({ a: x, c: x, ...o } = o);
let t1: [number], t2: [number, number]; t1 = t2; t2 = t1;
let t1: [number] = [1], t2: [number, number] = [1, 2], arr: number[] = []; t1 = t2; t2 = t1; t1 = arr; t2 = arr;
let t0: []; let t1: [number]; let t2: [number, number]; let len1: 1 = t1.length;
let t1: [number]; let t1 = t2; let t2: [number, number]; let t2 = t1; // differs: a variable declared twice
let t1: [number]; let t2: [number, number]; let t1 = t2; let t2 = t1; t1 = [1, 2]; t2 = [1]; // differs: a variable declared twice
let a: number; let b: string; let a = b; let b = a; a = "s"; b = 1; // differs: a variable declared twice
function f(x: { y: string } | undefined): { y: string } { return { y: 123, ...x }; }
function f(x: { y: string } | undefined): { y: string } { return { y: 123, z: 1, ...x }; }
function f(x: { y?: string }): { y: string } { return { y: 123, ...x }; }
function f(x: { y: string } | undefined) { const r: { y: string } = { y: 123, ...x }; }
function f(x: { y: string } | undefined) { const r: { y: string } = { ...x, y: 123 }; }
function f(x: { y: number } | undefined) { const r: { y: string } = { y: "s", ...x }; }
function f(x: { y: number } | undefined) { const r: { y: string } = { y: 1, ...x }; }
class C { static s = 1; } const { ...r } = C; r.q; const n: null = r;
class C { static s = 1; static m() {} } const { ...r } = C; r.q; const n: null = r;
class C { } const { ...r } = C; r.q; const n: null = r;
class C { static s = 1; } const { s, ...r } = C; const n: null = r;
class C { static s = 1; } const r = { ...C }; const n: null = r;
function f({ n: { p = "c" } }: { n?: { p: "a" | "b" } }) {}
function f({ p = "c" }: { p: "a" | "b" }) {}
type N = { p: "a" | "b" }; function f({ n: { p = "c" } }: { n?: N }) {}
let { p = { ...an }, y: { n: { ["n" + "p"]: q = { a: 1 }, ...r } = { b: 1 } } = { n: 1 }, ...z } = {} as any;
let { y: { ["n" + "p"]: q = { a: 1 }, ...r } = { b: 1 } } = {} as any;
let { y: { n: { [`k${1}`]: q, ...r } = { a: 1 } } = {} } = {} as any;
let { y: { n: { ["n" + "p"]: q = 1 } = { ...an } } = { ...an } } = {} as any;
let l; [...l] = ["x", 1]; const n: null = l;
let l; [...l] = [1]; const n: null = l;
let l; [, ...l] = [1, "s"]; const n: null = l;
let l; let h; [h, ...l] = [1, "s"]; const n: null = l;
let l; const t: [number, string] = [1, "s"]; [...l] = t; const n: null = l;
let l; const t: number[] = [1]; [...l] = t; const n: null = l;
let l; ({ ...l } = { a: 1 }); const n: null = l;
let l; ({ a: [...l] } = { a: [1] }); const n: null = l;
let l; [...[l]] = [1]; const n: null = l;
let l; [...[...l]] = [1]; const n: null = l;
let l: number[] | string[]; [...l] = [1]; const n: null = l;
let l: number[] | [1]; [...l] = [1]; const n: null = l;
let l = [1]; [...l] = [2]; const n: null = l;
let l: string | number[]; [...l] = [1]; const n: null = l;
let l; for ([...l] of [[1]]) { const n: null = l; }
let l; let c = [1]; [...l] = c; l.push("x"); const n: null = l;
let l; [l] = [[1]]; const n: null = l;
let l; [l] = [[]]; const n: null = l;
let l; [...l] = []; const n: null = l;
const { y: { b } = { b: 1 } } = an; const n: null = b;
const { y: { b } = { b: 1 } } = {} as any; const n: null = b;
const { y: { c } = { b: 1 } } = an;
const { y: { c } = { b: 1 } } = {} as any;
const { y: { ["b" + "c"]: q } = { b: 1 } } = an;
const { y: { ["b" + "c"]: q } = { b: 1 } } = {} as any;
const { y: { ["bc"]: q } = { b: 1 } } = {} as any;
let { y: { ["b" + "c"]: q } = { b: 1 } } = {} as any;
let { y: { ...q } = { b: 1 } } = {} as any;
let { y: { ...q } = 1 } = {} as any;
let { y: [q] = 1 } = {} as any;
let [{ ["b" + "c"]: q } = { b: 1 }] = {} as any;
function f({ y: { ["b" + "c"]: q } = { b: 1 } }: any) {}
let q; ({ y: { ["b" + "c"]: q } = { b: 1 } } = {} as any);
let q; ({ y: { c: q } = { b: 1 } } = {} as any);
let l; [, ...l] = [1, 2]; print(l);
let l; let h; [h, ...l] = [1, 2]; print(h, l);
let l; [...l] = [1, 2]; l.push("x");
let l; ({ ...l } = { a: 1 }); print(l);
let l; [...[, ...l]] = [1, 2]; print(l);
let l: number[]; [...l] = [1, "s"]; print(l.size());
let l: number[]; [...l] = [, 1]; print(l.size());
let l: number[]; const xs = [1]; [...l] = [...xs, "s"]; print(l.size());
let l: [number, number]; const xs = [1]; [...l] = xs; print(l.size());
let l: unknown[]; [, ...l] = [1, (x) => x]; print(l.size());
let l; let h; [...[h, ...l]] = [1, 2]; print(h, l);
let l; let h; [h, ...[...l]] = [1, 2]; print(h, l);
let l; let h: number; [h, ...[l]] = [1, 2]; print(h, l);
let l: any; [...[l]] = [1]; print(l);
let l: number; [...[l = an]] = [1]; print(l);
let l; [...[...[, l]]] = [1, 2]; print(l);
let l; [...[{ ...l }]] = [{ a: 1 }]; print(l);
let l: number; [...{ length: l }] = [1, 2]; print(l);
let l: number; const x = [1]; [...{ length: l }] = x; print(l);
const [, ...{ length: l }] = [1, 2]; print(l);
const x: [number, string] = [1, "a"]; const [, ...{ length: l }] = x; print(l);
const { length: l } = [1, 2]; print(l);
let l: number; ({ length: l } = [1, 2]); print(l);
let l: number; const x: [number, string] = [1, "a"]; ({ length: l } = x); print(l);
let l: number; [{ length: l }] = [[1, 2]]; print(l);
let l: number; const x: [[number, string]] = [[1, "a"]]; [{ length: l }] = x; print(l);
