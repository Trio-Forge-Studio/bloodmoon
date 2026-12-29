// Import attributes, and what modifiers and `await` cannot open.
// ---
export {}; type A = import("./a", { with: { "resolution-mode": "import" } }).B; type C = import("./a", { with: { a: "b" } }).B; type D = import("./a", { a: 1 });
export {}; const c = import(...["a"]); const d = import<T>("./a"); import<T>
let V1 = 1; accessor export { V1 }; accessor export default V1; export {}
accessor export default 1; declare export { }; export accessor {}
export {}; declare const tag: any; const a = new tag `${1}`<string>("a"); const b = new tag<number> `${"h"}`(1, 2); const c = new tag `a``b`; const d = new tag.x<number> `${1}`<string>("a").y;
interface T { new (...a: any[]): T; (s: TemplateStringsArray, n: number): T } export {}; declare const tag: T; const a = new tag `${1}`("a"); const b = new tag `${"h"}`(1, 2); const c = new tag;
export {}; class A { constructor() { super **= 1; super = 1; super++; super `a`; super<number> `a`; } } class B extends A { m() { super += 1; super; super `a`; super<number>; } static n() { super *= 2; } } // differs: nothing is said of the type arguments behind `super`
export {}; declare const x: any; @await(x) class A {} @await class B {} class C { @await a = 1; @await(1) b = 1; @(await) c = 1; m(@await [x]: any) {} n(@await(1) x: any) {} @await ["d"] = 1; }
export {}; declare const x: any; class A extends await<string> {} class B extends (await<string>) {} class C extends await x {} class D extends await(x) {} // differs: a class behind `extends await<T> {}` opens no statement
export {}; declare const x: any; class B extends (await<string>) {} class C extends await x {} class D extends await(x) {}
export {}; declare let o: any; with (o) { bing = 1; zing; let q: Foo; f(zong); zung.a = 2; zang += 1; zz++; const w: number = ""; ({ a: mm } = o); [nn] = o; } // differs: names a `with` only writes to are not looked for
export {}; declare let o: any; with (o) zing;
export {}; declare let o: any; with (o) { with (o) { bing = 1; } function f() { bong = 2; } if (tt) { uu = vv; } for (kk of o) {} for (ll in o) {} } // differs: names a `with` only writes to are not looked for
export {}; declare let o: any; async function f() { with (o) { bing = 1; await o; } } // differs: names a `with` only writes to are not looked for
export {}; declare let o: any; with (nope) { let a; a = 1; const b = 1; b = 2; }
export {}; declare namespace N { declare export function f(): void; declare export import a = N.f; export declare let x: number; declare let y: number; }
export {}; { export function f() { } declare export function g(): void; export declare let y: number; export class C {} public class D {} }
export {}; function f() { declare const a: 1; public let b = 1; private function g() {} async function h() {} abstract class A {} static async function i() {} export async function j() {} } switch (1) { case 1: export const c = 1; }
export {}; namespace N { public class D {} declare function f(): void; { private interface I {} readonly enum E {} } } if (1) { declare global { } declare namespace O {} export import a = N; }
