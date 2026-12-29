// Index signatures of an interface that a class of its name has too: they are the class's own.
declare const u: unique symbol; declare const w: unique symbol; declare const s: symbol; declare const s2: symbol; declare const a: string; declare const uw: typeof u | typeof w;
// ---
interface C { [k: symbol]: number; } class C { [u] = 1; } const x: string = new C()[s]; const y: string = new C()[w];
interface C { [k: symbol]: number; } class C { [u] = "a"; [s] = "b"; }
class C { [u] = "a"; } interface C { [k: symbol]: number; [w]: string }
interface C { [k: string]: number; } class C { b() {} c = "c"; [a] = "d"; }
interface C { [k: string]: number } class C { constructor(public b: string) {} }
interface C { [k: string]: number } class C { static b = "b"; m() { return this[a]; } } const x: boolean = new C().m();
interface C { [k: symbol]: number } class C { static [s] = "a"; static [u] = "b"; } const y: null = C[s];
class C { [k: symbol]: number; } interface C { [k: symbol]: string; }
class C { [k: symbol]: number; } interface C { [k: string]: string; b: 1; } const x: boolean = new C()[a];
interface C { [k: number]: number } class C { [k: string]: string }
interface C { [k: string]: string } interface C { [k: symbol]: string } class C { b = 1; [u] = 1 }
interface C<T> { [k: symbol]: T; } class C<T> { [u] = 1; } const x: string = new C<1>()[w];
interface C { readonly [k: symbol]: number; } class C { [u] = 1; } new C()[w] = 1;
interface C { [k: symbol]: number; } class B { [u] = "a"; } class C extends B {}
class B { [u] = "a"; } interface X { [k: symbol]: number } interface C extends X {} class C extends B {}
interface X { [k: string]: number } interface C extends X {} class C { b = "b"; } const x: null = new C()[a];
interface C { [k: string]: number } class C { b = 1 } class D extends C { c = "c"; } const x: string = new D()[a];
interface C { [k: string]: number } class C { b = 1 } class D implements C { b = 1; }
interface C { [k: string]: number } class C { b = 1 } const c: C = { b: 1, z: 2 }; const d: C = { b: 1, z: "z" };
interface C { [k: string]: unknown } class C { b = 1; c() {} } const x: { [k: string]: unknown } = new C(); const y: { [k: string]: number } = new C();
interface C { [k: string]: C["b"] } class C { b = 1 } const x: string = new C()[a];
interface C { [k: string]: C } class C { next = this[a]; } const x: null = new C().next.next;
interface C { [s]: number } class C { [s2] = "a"; b = true; } const x: null = new C()[s];
interface C { [uw]: number } class C { [u] = "a"; } const x: boolean = new C()[s];
interface C { [s](): number } class C { b = true; } const x: null = new C()[s];
interface C { [a]?: number } class C { b = true; } const x: null = new C()[a];
interface C { readonly [s]: number; } class C {} new C()[s] = 1;
namespace N { export interface C { [k: symbol]: number } export class C { [u] = "a"; } }
abstract class C { abstract b: string; } interface C { [k: string]: number }
