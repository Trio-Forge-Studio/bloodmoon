// What a namespace cannot export, and what a class says of its own names.
// ---
namespace N { const a = 1; export = a; }
namespace N { export default 1; }
declare namespace N { export default class A {} }
declare namespace N { const a: number; export default a; }
declare module "x" { const a: number; export default a; }
declare module "x" { export default class A {} }
declare global { export default class A {} }
namespace N { export default interface I {} }
namespace N { function f() { export default class A {} } }
function f() { export default class A {} }
{ export default class A {} }
{ namespace N { export default abstract class A {} } }
namespace N { export default async function f() {} }
declare function d(...a: any[]): void; class A { @((t, c) => {}) accessor y = 2; }
class B { accessor a = 1; } class C extends B { f() { return super.a; } }
declare class C { #prop; #m(); private q; private m(); r; }
class C { declare #m(); declare #p; }
class I { static c = 1; m() { return class J { [this.c] = 1; }; } }
class I { c = "a" as const; m() { return class J { [this.c] = 1; static [this.c] = 2; }; } }
class I { static { class J { [this.c] = 1; } } static c = "a" as const; }
class C<T> { static s = 1; f() { return this.s; } g(c: C<number>) { return c.s; } }
abstract class A { abstract f(a: number): void; g(): void; g() {} abstract f(a: string): void; }
class C extends N.E { a = 1; } namespace N { export class E { c = 1; } }
class C extends N.E { a = 1; } namespace N { export class E extends C { c = 1; } }
class C extends E { a = 1; } class E extends C { c = 1; }
const x = N.E; namespace N { export class E { c = 1; } }
const x = () => N.E; namespace N { export class E { c = 1; } }
new N.E(); namespace N { export class E { c = 1; } }
let y: N.E; let z: typeof N.E; namespace N { export class E { c = 1; } }
namespace N { print(N.E); export class E { c = 1; } }
N["E"]; namespace N { export class E { c = 1; } }
const e = N.E.A; namespace N { export enum E { A } }
class Q { a = N.E; static b = N.E; static { N.E; } } namespace N { export class E { c = 1; } }
const { E } = N; namespace N { export class E { c = 1; } }
declare namespace N { class E { c: number; } } namespace M { export const q = N.E; }
class C implements N.E { c = 1; } namespace N { export class E { c = 1; } }
class C { m() { return N.E; } } namespace N { export class E { c = 1; } }
const z = N.v; namespace N { export const v = 1; }
