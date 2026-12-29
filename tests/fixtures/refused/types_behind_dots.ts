// Names behind a dot: classes of namespaces used too early, enums under another name, types that
// are no namespaces, and members of a namespace that an instance of its class does not have.
// ---
class D extends A.C {} namespace A { export class C {} } print(D);
import a = A; class D extends a.C {} namespace A { export class C {} } print(D);
namespace B { export import a = A; export class D extends a.C {} } namespace A { export class C {} } print(B.D);
namespace B { import a = A; export class D extends a.C {} } namespace A { export class C {} } print(B.D);
namespace B { export import a = A; } class D extends B.a.C {} namespace A { export class C {} } print(D);
import a = A; print(a.v); namespace A { export const v = 1; }
import a = A; print(a.E.x); namespace A { export enum E { x } }
import a = A.C; new a(); namespace A { export class C {} }
import a = A.v; print(a); namespace A { export const v = 1; }
import a = A.E; print(a.x); namespace A { export enum E { x } }
import a = A; const f = () => a.v; print(f); namespace A { export const v = 1; }
class C2 { foo() {} } namespace C2 { export const unrelated = 3; } print(new C2().unrelated);
class C2 { static un = 1; } namespace C2 { export const unrelated = 3; } print(new C2().un, new C2()["un"], new C2()["unrelated"]);
class B2 { static un = 1; } class C2 extends B2 {} print(new C2().un);
declare const v: { a?: "x" | 1 }; const { a = "123" } = v; enum E { t = a }
declare const v: string; enum E { t = v }
declare const v: { a: 1 }; enum E { t = v } enum F { t = v as unknown as string | undefined }
declare const v: () => number; enum E { t = v }
type Foo = { bar: number } | { bar: string }; let x: Foo.bar; let y: Foo.baz;
type Foo = { bar: number } | { wat: string }; let x: Foo.bar;
function foo<T extends { abc: number }>(x: T) { let a: T.abc; let b: T.d; }
class G<T extends { abc: number }> { a!: T.abc; }
enum Color { Red } type C1 = Color; type C2 = typeof Color; let a: C1.Red; let b: C2.Red; let c: C2.Blue;
interface B { a: 1 } interface I extends B { b: 1 } let x: I.a; let y: I.b;
type M = { [K in "a" | "b"]: K }; let x: M.a; let y: M.c; type P = Partial<{ z: 1 }>; let z: P.z;
type S = string; let x: S.size; type R = Array<number>; let y: R.size; type U = undefined; let z: U.a;
interface I { b: { c: 1 } } let x: I.b.c;
type F = () => void; let x: F.name; type N = never; let y: N.a; type A2 = any; let z: A2.b;
let e: typeof E; const f = () => { const x = E; print(x.a, e.a); }; enum E { a } e = E; f();
print(E.a); enum E { a }
namespace A { export class C {} } class D extends A.C {} print(D);
const f = () => new A.C(); namespace A { export class C {} } f();
declare namespace A { class C {} } print(new A.C());
print(new B.C()); declare namespace B { class C {} }
print(new A.C()); namespace A { export class C {} }
print(A["C"]); namespace A { export class C {} }
const { C } = A; print(C); namespace A { export class C {} }
class K { a = A.C; static b = A.C; c = () => A.C; m() { return A.C; } } print(K); namespace A { export class C {} }
class K { static b = A.B.C; } print(K); namespace A { export namespace B { export class C {} } }
let t: typeof A.C; let u: A.C; namespace A { export class C {} }
print(A.C); namespace A { export interface C { a: 1 } export class C {} }
namespace A { print(A.C); export class C {} }
namespace A { new A.C(); export class C { m() { return new A.C(); } } }
print(A.C.s); namespace A { export class C { static s = 1; } }
