// How the errors of a class name the members of its bases that a symbol or a written name names.
declare const S: unique symbol; declare const R: unique symbol;
enum K { A = "x" }
declare namespace N { const S: unique symbol; }
// ---
abstract class C { abstract [S](): void } class D extends C {}
abstract class C { abstract [Symbol.iterator](): void } class D extends C {}
abstract class C { abstract [N.S](): void; } class D extends C {}
abstract class C { abstract [K.A](): void } class D extends C {}
abstract class C { abstract "d-e": 1 } class D extends C {}
abstract class C { abstract get [S](): number; abstract set [S](v: number); } class D extends C {}
abstract class C { abstract [S](): void } export const d = class extends C {};
abstract class C { abstract [S](): void; abstract [R]: number } class D extends C {}
abstract class C { abstract 1: 1; abstract ["x"]: 2 } class D extends C {}
abstract class C { abstract [S](): void; abstract [R]: number } export const d = class extends C {};
abstract class C { abstract [S](): void; abstract [R]: number; abstract a: 1; abstract b: 1; abstract c: 1; abstract "d-e": 1 } class D extends C {}
abstract class C { abstract [S](): void; abstract [R]: number; abstract a: 1; abstract b: 1; abstract c: 1; abstract "d-e": 1 } export const d = class extends C {};
abstract class B { abstract [S]: 1; abstract a: 1; } abstract class C extends B { abstract [R]: 1; abstract b: 1 } class D extends C {}
abstract class C<T> { abstract [S]: T; abstract a: T } class D extends C<number> {}
interface I { [S]: number } class D implements I {}
interface I { [Symbol.iterator](): void } class D implements I {}
interface I { [S]: number; [R]: string } class D implements I {}
interface I { [S]: 1; [R]: 1; a: 1; b: 1; c: 1; d: 1 } class D implements I {}
interface I { [K.A]: 1; a: 1; ['q']: 1; 'r': 1; 5: 1 } class D implements I {}
interface I { [N.S]: 1; a: 1 } class D implements I {}
interface A { [S]: 1 } interface B { [R]: 1; a: 1 } interface I extends A, B { c: 1 } class D implements I {}
type I = Record<typeof S | "a", 1>; class D implements I {} // wording: as TypeScript 7.1 says it
type I = { [S]: 1; a: 1 }; class D implements I {}
interface G<T> { [S]: T; [R]: T } class D implements G<number> {}
interface I { [S]: number } class D implements I { [S] = "a" }
interface I { [S]?: number } class D { [S] = "a" } class E extends D implements I {}
interface I { [S]?: number } class D implements I { private [S] = 1 }
class I { [S] = 1 } class D implements I {}
class I { private [S] = 1 } class D implements I { [S] = 1 }
class I { protected [S] = 1 } class D implements I { [S] = 1 }
class I { #x = 1; [S] = 1 } class D implements I {}
class I { [S] = 1; constructor(public a: number) {} b = 1 } class D implements I {}
declare class M { [S]: number } interface M { [R]: string; a: 1 } class D implements M {}
class C { private [S] = 1 } class D extends C { [S] = 1 }
class C { [S] = 1 } class D extends C { private [S] = 1 }
class C { private [S] = 1 } class D extends C { private [S] = 1 }
class C { [S] = 1; a = 1 } class D extends C { private [S] = 1; private a = 1 }
class C { [S] = 1 } class D extends C { [S] = "a" }
class C { static [S] = 1 } class D extends C { static [S] = "a" }
class C { static [S] = 1 } class D extends C { private static [S] = 1 }
class C { static [S] = 1; static a = 1 } class D extends C { private static [S] = 1; private static a = 1 }
class C { [N.S] = 1 } class D extends C { [N.S]() { return 1; } }
class C { [N.S] = 1 } class D extends C { get [N.S]() { return 1; } }
abstract class C { abstract ["x"]: number; abstract "y": number } class D extends C { ["x"]() {} "y"() {} }
interface I { [S]: 1; [-1]: 1; [`x`]: 1; [2]: 1; a: 1 } class D implements I {}
