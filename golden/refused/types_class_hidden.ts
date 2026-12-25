// Private names behind `in` and in brackets, and members that were meant to override.
// ---
class C { #bar = 1; f() { return this["#bar"]; } }
class C { static #bar = 1; f() { return C["#bar"]; } }
class C { #bar = 1; f() { return C["#bar"]; } }
class C { static #bar = 1; f() { return this["#bar"]; } }
class C { static #bar = 1; f() { return this.#bar; } }
class C { #bar = 1; "#bar" = "a"; f() { return this["#bar"]; } } // differs: a member called "#bar" is taken for the private one
class C { #bar = 1; [k: string]: unknown; f() { return this["#bar"]; } }
class C { #bar() {} f() { this["#bar"](); } }
class C { "#bar" = 1; f(): string { return this["#bar"]; } }
class C { #bar = 1; } type T = C["#bar"];
class C { #bar = 1; } const { "#bar": x } = new C();
class C { #bar = 1; } type K = keyof C; const k: K = "#bar";
class C { #brand = 1; static is(v: object) { return #brand in v; } }
class C { #brand = 1; static is(v: C) { return #brand in v ? v.#brand : 0; } }
class C { #brand = 1; static is(v: object): v is C { return #brand in v && v.#brand === 1; } }
class C { static #brand = 1; static is(v: object) { return #brand in v; } }
class C { #brand() {} is(v: object) { if (#brand in v) { v.#brand(); } } }
class C { is(v: object) { return #brand in v; } }
class C { #brand = 1; is(v: number) { return #brand in v; } }
class C { #brand = 1; is(v: object) { return (#brand in v) in v; } }
class C { #brand = 1; is(v: object) { return 1 + #brand in v; } }
class A { foo = 1; } class C extends A { override fooo = 1; }
class A { foo = 1; static foe = 1; } class C extends A { static override fooo = 1; }
class A { foo() {} } class C extends A { override foes() {} }
class A { foo = 1; } class C extends A { constructor(public override fooo: number) { super(); } }
class A { foo = 1; } class C extends A { override get fooo() { return 1; } }
class A { private foo = 1; } class C extends A { override fooo = 1; }
class A { Foo = 1; } class C extends A { override foo = 1; }
class A<T> { foo!: T; } class C extends A<number> { override fooo = 1; }
class A { foo = 1; } class C extends A { override other = 1; }
abstract class C { abstract constructor(); }
abstract class C { abstract constructor() {} }
class C { abstract constructor(); }
