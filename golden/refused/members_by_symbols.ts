// What is said of members whose keys are symbols, by the names the symbols have.
export {};
// ---
abstract class A { abstract [Symbol.iterator](): void; } class B extends A {}
declare const s: unique symbol; abstract class A { abstract [s]: number; } class B extends A {}
declare const s: unique symbol; class A { [s]: number = 1; } class B extends A { [s]: string = ""; }
declare const s: unique symbol; class A { private [s]: number = 1; } new A()[s]; class B extends A { [s] = 2; }
declare const s: unique symbol; class A { static [s]: number = 1; } class B extends A { static [s]: string = ""; }
declare const s: unique symbol; interface A { [s]: number } class B implements A {} class C implements A { [s] = ""; }
declare const s: unique symbol; class A { [s] = 1; } declare const a: A; const b: { [s]: string } = a; const c: { [s]: number; b: 1 } = a; const d: { a: 1 } = { a: 1, [s]: 2 }; // wording: a member named by a symbol comes last in the text of a type
declare const s: unique symbol; interface A { [s]: number } interface B { [s]: string } interface C extends A, B {}
declare const s: unique symbol; class A { readonly [s] = 1; } new A()[s] = 2; delete new A()[s];
declare const s: unique symbol; class A { [s]() { return 1; } } class B extends A { [s] = 1; } class C { [s] = 1; } class D extends C { [s]() { return 1; } } class E { [s]; }
declare const s: unique symbol; class A { [s] = this[s]; get [s]() { return this[s]; } } // differs: TypeScript only tells of the second
