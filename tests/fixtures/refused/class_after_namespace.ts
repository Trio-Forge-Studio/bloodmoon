// A class and the namespaces and interfaces of its name, in whatever order they stand.
// ---
declare namespace A { const z: number; } interface A { f(n: number): void } declare class A { f(): void; static s: string } declare const a: A; a.f(1); a.f(); print(A.z, A.s); const b: A = new A(); print(b);
interface A { f(n: number): void } declare namespace A { const z: number; type T = 1; } declare class A { f(): void } new A().f(1); print(A.z); const t: A.T = 1; print(t);
interface A { q: number } namespace A { export type T = 1; } class A { f() { return this.q; } } print(new A().f()); const t: A.T = 1; print(t);
namespace A { export type T = 1; } interface A { q: number } class A { f() { return this.q; } } print(new A().f()); const t: A.T = 1; print(t);
namespace A { export type T = 1; } class A { f() {} } interface A { q: number } namespace A { export type U = 2; } new A().f(); const t: A.T = 1; const u: A.U = 2; print(t, u);
declare namespace A { const z: number; } declare class A { f(): void } declare namespace A { const y: number; } new A().f(); print(A.z, A.y);
declare namespace f { const z: number; } declare function f(): void; declare namespace f { const y: number; } f(); print(f.z, f.y);
namespace f { export type T = 1; } function f() {} namespace f { export type U = 2; } f(); const t: f.T = 1; const u: f.U = 2; print(t, u);
namespace f { export type T = 1; } function f() {} namespace f { export const y = 2; } f(); const t: f.T = 1; print(t, f.y);
namespace A { export type T = 1; } class A {} namespace A { export const y = 2; } const t: A.T = 1; print(t, A.y, new A());
declare namespace A { const z: number; } interface A { q: 1 } declare namespace A { const y: number; } declare class A { f(): void } print(new A().q, A.z, A.y);
declare namespace f { const z: number; } interface f { q: 1 } declare function f(): f; print(f().q, f.z);
interface f { q: 1 } declare namespace f { const z: number; } declare function f(): f; print(f().q, f.z);
declare namespace A { const z: number; } type A = 1; const a: A = 1; print(a, A.z);
declare namespace v { type T = 1; } declare const v: number; const t: v.T = 1; print(v, t);
declare namespace v { type T = 1; } interface v { a: 1 } const v = 1; const t: v.T = 1; const w: v = { a: 1 }; print(v, t, w);
declare namespace N { namespace A { const z: number; } interface A { f(n: number): void } class A { f(): void } } new N.A().f(1); print(N.A.z);
declare global { namespace Zed { const z: number; } interface Zed { f(n: number): void } class Zed { f(): void } } export {}; new Zed().f(1); print(Zed.z);
declare namespace A { type T = 1; } declare class A { f(): void } declare namespace A { const y: number; } new A().f(); const t: A.T = 1; print(t, A.y);
declare namespace A { type T = 1; } interface A { q: 1 } declare class A { f(): void } declare namespace A { const y: number; } print(new A().q, A.y);
namespace A { export type T = 1; } class A { static s = 1; f(t: A.T) { return t; } } class B extends A {} print(A.s, new B().f(1), A); namespace A { export interface U { a: T } } const u: A.U = { a: 1 }; print(u);
export namespace A { export type T = 1; } export class A { f() {} } new A().f(); const t: A.T = 1; print(t);
namespace A { export type T = 1; } export class A { f() {} }
export namespace A { export type T = 1; } class A { f() {} } print(A);
namespace A { export type T = 1; } type A = 1; class A { f() {} }
declare namespace A { const z: number; } type A = 1; declare class A { f(): void }
namespace A { export type T = 1; } abstract class A<X> { abstract g(x: X): A.T; } class C extends A<string> { g() { return 1 as const; } } print(new C().g());
namespace M { export namespace A { export type T = 1; } export class A { f() {} } } new M.A().f(); const t: M.A.T = 1; print(t);
namespace M { export namespace A { export type T = 1; } } namespace M { export class A { f() {} } export const a = new A(); } new M.A().f(); const t: M.A.T = 1; print(t, M.a);
namespace M { export namespace A { export type T = 1; } } namespace M { class A { f() {} } new A().f(); } const t: M.A.T = 1; print(t);
namespace A { export type T = 1; } class A { constructor(readonly x: A.T) {} } const make = (a: A) => a.x; print(make(new A(1))); const k: keyof A = "x"; const s: typeof A = A; print(k, s); print(new A(1) instanceof A);
namespace A { export type T = 1; } let q = new A(); class A { a = 1; } print(q);
function A() {} namespace A { export type T = 1; } class A {}
enum A { X } namespace A { export type T = 1; } class A {}
export namespace A { export type T = 1; } interface A { q: 1 } class A { f() {} } print(new A().q);
namespace M { export namespace A { export type T = 1; } class A { f() {} } print(A); }
namespace M { namespace A { export type T = 1; } export class A { f() {} } } new M.A().f();
namespace M { export type C = 1; export function g() {} export namespace g { export type T = 1; } export const h = 1; } M.g(); print(M.h);
namespace M { export interface A { z: 1 } export class A { f() {} } } new M.A().f();
