class K { a = 1; static s = 2; }
namespace K { export type T = number; export interface I { b: T } export const enum F { P = 7 } }
const i: K.I = { b: K.s }; print(new K().a, i.b, K.F.P);
const kf: K.F = K.F.P; print(kf);
declare class D { x: number; static y: string; }
declare namespace D { const v: number; type U = string; function f(): U; interface O { q: D } class In { z: U; } }
print(D.v, new D().x, D.f(), new D.In().z);
declare const od: D.O; print(od.q.x, D.y);
declare namespace D { let w: number; }
D.w = 3; print(D.w);
class Sub extends D { r = 1; }
print(Sub.v, new Sub().x);
abstract class G<T> { v?: T; }
namespace G { export type Any = G<unknown>; }
const g: G.Any | undefined = undefined; print(g);
class Ev { kind = Ev.Kind.A; at(k: Ev.Kind) { return k === Ev.Kind.B; } }
namespace Ev { export const enum Kind { A, B } export namespace Deep { export const enum L { Q = "q" } } }
print(new Ev().at(Ev.Kind.B), Ev.Deep.L.Q);
namespace Out { export class C { m = 1; } export namespace C { export type T = number; export const enum E { A = 4 } } }
const oc: Out.C.T = new Out.C().m; print(oc, Out.C.E.A);
