declare const o: { x: number; y: number };
declare const b: number[];
declare const an: any;
declare const tn: [number, string] | null[];
declare const rec: { p: [number | undefined, string | undefined]; q?: string };
// ---
if (rec.p[0]) { let c0: number; [c0 = 1] = rec.p; const s: string = c0; }
if (rec.p[0]) { let c0: number; [[c0]] = [rec.p]; }
let t = [1, undefined] as [number | undefined, number | undefined]; if (t[0]) { let c0: number; for ([c0] of [t]) print(1); }
let x: boolean; ({ ["x" + ""]: x } = 0);
let x: boolean; ({ ["x"]: x } = 0);
let x: boolean; const k = 0; ({ ["x" + ""]: x } = k);
let x: boolean; ({ ["x" + ""]: x } = "s");
let x: boolean; ({ ["x" + ""]: x } = true);
let x: boolean; ({ ["x" + ""]: x } = o);
let x: boolean; ({ [1 + 1]: x } = 0);
let x: boolean; ({ [1 + 1]: x } = o);
let { ["x" + ""]: x } = 0;
let { ["x" + ""]: x } = "s";
let { ["x" + ""]: x } = true;
let { [1 + 1]: x } = 0;
let { ["x" + ""]: x } = 0 as 0 | "s";
let { ["x" + ""]: x } = o;
let [c0, c1]: [number, number] = [...b];
let [c0, c1]: [string, string] = [...b];
let q: [string, string] = [...b];
let q: [string, string] = [...b, ...b];
let q: [string, string] = [...b, 1];
let q: [string, string] = [1, ...b];
let p2: [number, number] = [1, 2]; let q: [string, string] = [...p2];
let p2: [number, number] = [1, 2]; let q: [string, string] = [...p2, ...b];
let q: string[] = [...b];
let q: string[] = [...b, 1];
let q: [string, ...string[]] = [...b];
let q: { a: [string] } = { a: [...b] };
function f7(q: [string, string]) {} f7([...b]);
let q: [string, string] = ([...b]);
let q: [string?] = [...b];
function b7([[a], b, [[c, d]]] = [[undefined], undefined, [[undefined, undefined]]]) {} b7([["string"], 1, [[true, false]]]);
function b7([c, d] = [undefined, undefined]) {} b7([true, false]);
function b7([c] = [undefined]) {} b7([1]);
function b7({ c } = { c: undefined }) {} b7({ c: true });
let u: undefined = true;
let u: [undefined] = [true];
let u: [undefined, undefined] = [true, false];
let u: { a: undefined } = { a: true };
let u: undefined[] = [true];
let u: null = 1; let v: [null] = ["s"];
function fu(x: undefined) {} fu(true);
function fu(x: [undefined]) {} fu([true]);
function fu(x: [undefined, number]) {} fu([true, 1]);
type F = ({ a: b }) => void; // differs: as TypeScript 7.1 judges it
type F = ({ a: b, c }) => void;
type F = ({ a: b }: { a: string }) => void;
type F = ({ a: b }) => typeof b;
type F = ({ a: string }) => void; // differs: as TypeScript 7.1 judges it
type F = ([{ a: b }, { b: a }]) => void;
type F = ({ a: { b: c } }) => void;
type F = ({ a: b = 1 }) => void;
interface I { m({ a: b }): void } // differs: as TypeScript 7.1 judges it
interface I { ({ a: b }): void; new ({ a: b }): I } // differs: as TypeScript 7.1 judges it
declare function f({ a: b }): void; // differs: as TypeScript 7.1 judges it
declare class C { m({ a: b }): void } // differs: as TypeScript 7.1 judges it
function f({ a: b }) {}
function f([x, y]?: [string, number]) { const s: string = x; const n: string = y; }
function f([x, y]?: [string, number]) {} f(); f(undefined); f(["s", 1]);
f(); function f([x, y]?: [string, number]) { const n: string = y; }
function f({ x }?: { x: string }) { const n: number = x; }
function f({ x }?: { x: string } | undefined) { const n: number = x; }
function f({ x: { y } }?: { x: { y: string } }) { const n: number = y; }
function f([x, y]?) {}
function f({ x }?) {}
const f = ({ x }?: { x: string }) => { const n: number = x; };
const f: (p?: { x: string }) => void = ({ x }?) => { const n: number = x; };
const f: (p?: { x: string }) => void = ({ x }) => {};
class A { m([a]?: [number]) { const s: string = a; } }
class A { constructor({ a }?: { a: number }) { const s: string = a; } }
interface F2 { d4({ x, y }?): void } class C4 implements F2 { d4({ x, z }) {} }
interface F2 { d4([x, y]?): void } declare const f2: F2; const n: number = f2.d4;
interface F2 { d4([x, y]?: [number, number]): void } declare const f2: F2; const n: number = f2.d4;
interface F2 { d4({ x = 1 }?): void } declare const f2: F2; const n: number = f2.d4;
declare function d4({ x }?): void; d4(undefined); d4({ x: 1 }); d4({ z: 1 });
function f(...{ length }) {} f(1);
function f(...{ a }: { a: number }) {} f(1); // differs: as TypeScript 7.1 judges it
function f(...{ a }) {} f(1); // differs: TypeScript also holds the arguments to the pattern
let [{ f21 } = { f212: "s" }]: [{ f21: string }?] = [];
let [{ f21 } = { f21: 1 }]: [{ f21: string }?] = [];
let [{ m } = { m: "x" }]: [{ m: "x" | "y" }?] = [];
let [{ m } = { m: "z" }]: [{ m: "x" | "y" }?] = [];
let [[m] = ["x"]]: [["x" | "y"]?] = [];
let [[m] = ["x"]]: ["x"[]?] = [];
let { a: { n } = { c: 1 } }: {} = {};
let { a: { n } = { c: 1 } }: { [k: string]: { n: string } } = {};
let { a: { n } = { n: 1 } }: { [k: string]: { n: string } } = {};
function f([{ a } = { b: 1 }]: [{ a: number }?]) {}
function f([{ a } = {}]: [{ a: number }?]) {}
