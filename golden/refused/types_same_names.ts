namespace F { export enum E { a, b, c } export interface I { a: number } export interface G<T> { t: T } export class K { x = 1 } interface H { h: 1 } export const h: H = { h: 1 }; export type Al = { q: 1 } | { q: 2 }; export namespace In { export interface I { z: string } export enum E { a, b } } export type Lit = "a" | "b"; export enum W { one = "1", "a b" = "2" } export enum One { o } }
namespace S { export enum E { a, b, c = 5 } export interface I { a: string } export interface G<T> { t: T; u: 1 } export class K { x = "" } interface H { h: 2 } export const h: H = { h: 2 }; export type Al = { q: 3 }; export type Lit = "c" | "d"; export enum W { one = "1", "a b" = "3" } export enum One { o = 4 } }
namespace U { export enum E { a = "x".size(), b = 1, c = 2 } export enum W { one, "a b" } export const enum One { o } }
declare namespace Lone { interface Only { only: 1 } enum Sole { s, t } }
interface I { top: 1 }
declare const fe: F.E; declare const fi: F.I; declare const fg: F.G<string>; declare const fk: F.K; declare const fin: F.In.I; declare const al: F.Al; declare const top: I; declare const only: Lone.Only;
// ---
const a: string = F.E.a;
const a: string = fe;
const a: S.E = fe;
const a: S.E = F.E.a;
const a: F.In.E = fe;
const a: F.E = {} as F.In.E;
const a: S.E.a = F.E.b;
const a: S.E.c = F.E.c;
const a: U.E = fe;
const a: F.E = {} as U.E;
const a: S.W = {} as F.W;
const a: S.W = F.W["a b"];
const a: U.W = {} as F.W;
const a: S.One = F.One.o;
const a: U.One = F.One.o;
const a: S.I = fi;
const a: S.I = fin;
const a: I = fi;
const a: S.G<string> = fg;
const a: S.K = fk;
const a = S.h; let b = F.h; b = a;
const a: S.Al = al;
const a: S.G<F.I> = {} as F.G<F.I>;
const a: F.I | S.I = 1;
const a: [F.I, S.I] = 1;
const a: F.I & S.I = 1;
const a: F.E | S.E = "";
const a: F.E.a | S.E.a = "";
const a: { p: F.I; q: S.I } = 1;
const a: (x: F.I, y: S.I) => F.I | S.I = 1;
const a: Map<F.I, S.I> = 1;
const a: F.I | S.I | undefined = 1;
const a: F.I | F.In.I | I = "";
const a: F.I[] | S.I[] = 1;
const a: typeof S.K = F.K;
const a: string = F.E.a as F.E.a | F.E.b;
const a: S.Lit = "a" as F.Lit;
const a: { e: S.E } = { e: fe };
const a: (e: S.E) => void = (e: F.E) => {};
const a: S.K[] = [fk];
const a: S.K[] = [] as F.K[];
function f() { interface I { l: 1 } return {} as I; } const a: S.I = f();
function f() { interface I { l: 1 } return {} as I; } function g() { interface I { l: 2 } return {} as I; } let a = g(); a = f();
const a: keyof F.I | keyof S.I = 1;
const a: S.E = 9;
const a: 5 = F.E.a;
const a: F.K | S.K = 1;
const a: F.Al | S.Al = 1; // wording: TypeScript makes the union of an alias where it checks the alias, before the next type
if (fe === ({} as S.E.c)) { print(1); }
if (fi === ({} as S.I)) { print(1); }
print(fi + ({} as S.I));
const o = { e: fe, i: fi }; const a: string = o;
const o = { only, s: Lone.Sole.s }; const a: string = o;
const a: string = only; const b: string = Lone.Sole.s;
namespace F2 { export interface J { j: 1 } const o = { j: {} as J, i: fi }; const a: string = o; print(a); }
namespace F2 { export namespace F3 { export interface J { j: 1 } } const o = { j: {} as F3.J }; const a: string = o; print(a); }
const o = (e: F.E, i: F.I) => fk; const a: string = o;
function f(e: S.E) { print(e); } f(fe);
function f(e: string) { print(e); } f(F.E.a);
function f<T extends S.I>(e: T) { print(e); } f(fi);
class C extends F.K { x = ""; }
class C implements F.I { a = ""; }
const a = fe as S.E; const b = fi as S.I;
const a = [fi, {} as S.I]; const b: string = a;
declare const l: "a", m: 1, n: F.E.a, t: true; if (l === m) { print(1); }
declare const l: "a", m: "b"; if (l === m) { print(1); }
declare const n: F.E.a, t: true; if (n === t) { print(1); }
declare const n: F.E.a, m: F.E.b; if (n === m) { print(1); }
declare const n: F.E.a, t: true; print(n + t);
declare const n: F.E.a, m: "b" | 2 | undefined; if (n === m) { print(1); } print(m === 3 as 3);
