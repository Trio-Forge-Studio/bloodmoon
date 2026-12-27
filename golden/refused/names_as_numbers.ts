// Names that are numbers to TypeScript: what JavaScript writes for one, `Infinity`, `-Infinity` and `NaN` too.
export {};
// ---
interface I { [n: number]: string; Infinity: number; NaN: number; "-Infinity": number; "1.2e-20": number; "0.000000000000000000012": number; "1e21": number; "1000000000000000000000": number; "1e+21": number; "0x10": number; "-0": number; "-1": number; "+1": number; " 1": number; "1.": number; ".5": number; "0.5": number; "0.0000001": number; "1e-7": number; "123456789012345680000": number }
interface I { [n: number]: string; Infinity: string; NaN: string; "-Infinity": string } declare const i: I; const a: 1 = i.Infinity; const b: 1 = i["NaN"]; const c: 1 = i["-Infinity"]; const d: 1 = i["1e-7"]; const e: 1 = i["0.0000001"];
interface I { [n: number]: string } declare const i: I; const a: 1 = i["Infinity"]; const b: 1 = i["NaN"]; const c: 1 = i["-Infinity"]; const d: 1 = i["1e-7"];
interface I { [n: number]: string } declare const i: I; i.Infinity;
interface I { [n: number]: string } declare const i: I; print(i["Infinity"], i["NaN"], i["-Infinity"], i["-1"], i["1.5"]);
interface I { [n: number]: string } const i: I = { Infinity: "a", NaN: "b", "-Infinity": "c", 1: "d" }; print(i);
interface I { [n: number]: string } const i: I = { Infinity: 1, NaN: 2, "-Infinity": 3, a: 1 };
const o: { [n: number]: string } = { "1e-7": "a", "0.0000001": 1 };
declare const xs: string[]; print(xs["Infinity"]); print(xs["1"]); xs["NaN"];
enum E { Infinity, NaN, "-Infinity" } print(E.Infinity, E.NaN, E["-Infinity"]);
enum E { "1" } enum F { "-1" = 1 } enum G { "1.5" = 1 } enum H { "1.0" = 1 } enum J { "01" = 1 } enum K { "1e21" = 1 } enum L { "1e+21" = 1 } enum M { "1e-7" = 1 } enum N { 1 } enum O { 1.0 } enum P { "0.0000001" = 1 }
enum E { A = 1 / 0 } print(E.A);
enum E { A = -1 / 0 } print(E.A);
const enum E { A = 1 / 0 } print(E.A);
const enum E { A = 0 / 0 } print(E.A);
enum E { A = 1 / 0, B } print(E.B);
enum E { A = 1 / 0, B = A + 1, C = `${A}` } print(E.B, E.C);
enum E { A = "x", B = 1 / 0 } print(E.A, E.B, E[1 / 0]);
declare enum E { A = 1 / 0 } const a: 1 = E.A;
enum E { A = 1 / 0 } const a: 1 = E.A; const b: 1 = undefined! as E; type T = `${E}`; const c: 1 = undefined! as T;
enum E { A = Infinity } print(E.A);
enum E { A = NaN } print(E.A);
enum E { Infinity = 5, B = Infinity } print(E.B);
enum E { NaN = 5, B = NaN } print(E.B);
declare const Infinity: number; enum E { A = Infinity } print(E.A);
const o = { Infinity: 1, NaN: 2 }; print(o.Infinity, o["NaN"]); const { Infinity: x, NaN: y } = o; print(x, y);
const o = { [1 / 0]: 1 }; print(o); const n: string = o;
type T = { [K in "Infinity" | "NaN" | "a"]: K }; const t: 1 = undefined! as T; type K = keyof { Infinity: 1; "-Infinity": 2; "-1": 3; 1: 4 }; const k: 1 = undefined! as K; // wording: the order of the keys
const o: { "-1": number; "-Infinity": 1; "1.50": 1; "1e-7": 2; "0.0000001": 3; Infinity: 4 } = 1;
type A = Record<number, string>; const a: A = { Infinity: "x", "-Infinity": "y" }; const b: A = { NaN: 1 };
class C { [n: number]: string; Infinity = 1; "NaN" = 2; "-Infinity"() {} static Infinity = 1; }
class C { static [n: number]: string; static Infinity = 1; static "NaN" = "a"; static "1e21" = 1; static "1e+21" = 1 }
const o = { "-1": 1, "1": 2, "-0": 3 }; print(o[-1], o[1]); print(o["-1"]); o[-0];
type N = `${number}`; const a: N = "Infinity"; const b: N = "NaN"; const c: N = "-Infinity"; const d: N = "1e21"; const e: N = "0x10"; const f: N = "1e+21"; const g: N = ""; const h: N = " 1";
interface I { [k: `${number}`]: string; Infinity: number; NaN: number; "1": number; a: number }
type X = { [n: number]: 1; Infinity: 1 }[number]; type Y = { Infinity: 1; 1: 2 }[number]; const x: 5 = undefined! as X; const y: 5 = undefined! as Y;
interface L { length: number; [n: number]: string } const l: L = { length: 1, Infinity: "a" }; print(l);
const t: [number, string] = [1, "a"]; t["Infinity"]; t["0"]; t["NaN"]; t["1.5"]; t["-1"];
const a = { "1": 1, 2: 2, '3': 3, "-4": 4, [-5]: 5, [6]: 6, ["7"]: 7, 0x8: 8, 1e21: 9, "a": 10 }; const n: string = a; const m: typeof a = {}; m[1]; m["-4"];
type T = Record<1 | "2" | -3 | "-4", 5>; const t: string = undefined! as T; const p: string = undefined! as Pick<{ "1": 1; "2": 2; "-3": 3; 4: 4 }, "1" | 4>; const q: T = { 1: 5 }; type M = { [K in keyof { "1": 1; 2: 2 }]: K }; const r: string = undefined! as M; // wording: the order of the keys
class C { "1" = 1; 2 = 2; "-3"() {} } const c: { 4: 1 } = new C(); const d: string = { ...new C() };
interface I { "1": 1; 2(): void; "-3"?: 3 } const i: I = {}; const j: { [K in keyof I]: 1 } = {}; const s: string = undefined! as Partial<I>;
enum E { "1a", A = 1 } const e: string = { [E.A]: 1 }; const f: string = { [E["1a"]]: 1 }; const g: Record<E, 1> = {};
