// Code that breaks off, or that lacks a part.
// ---
export {}; @dec class A {} class B { @dec m() {} @dec static x = 1; @(dec()) y = 1; @dec.a.b z = 1; @dec[0] w = 1; @new dec() v = 1; }
export {}; let a = 1; a++ ++; ++a++; a = b => 1; a ? 1 : ; (a, ); [1, , 2]; f(1, , 2); { a: 1, b: 2 }
export {}; class A { constructor(); constructor(x: 1) {} constructor(y: 2) {} get constructor() { return 1; } static constructor() {} static prototype = 1; async constructor() {} *constructor() {} } // differs: a getter named `constructor`
export {}; function f(a?, b, ...c, d) {} function g(...a = [], ...b?) {} function h(a, a) {} const i = (a, a) => 1; function j({ a, a }) {} function k(this, this) {}
export {}; try { } let x; try { } catch { } finally { } catch (e) { } try { } catch (e: string) { } try { } catch ({ e }, f) { }
export {}; switch (1) { default: 1; default: 2; case 1: break; case 1: continue; foo: 1; let x = 1; } while (1) { switch (1) { case 2: continue; } }
export {}; let x = 1 let y = 2; const z = { a: 1 b: 2 }; f(1 2); [1 2]; if 1 { } while (1 { } for (;;;) { } do { } while 1;
export {}; type A = { a: 1, b; c: 2 d: 3 }; type B = [1 2]; type C = <T>(x: T) =>; type D = new () => 1; type E = keyof; type F = A[; type G = typeof 1; type H = import("x").; 
export {}; interface A extends { } { } interface B extends A, { } class C extends A, B { } class D extends A extends B { } class E implements A implements B { } class F implements A extends B { } enum G { a, b = , c d } enum { } // differs: as TypeScript 7.1 judges it
export {}; let s = 'abc
export {}; let s = `abc ${1 `; let t = "a\u{110000}b\x1\u12"; let u = 'a\⏎b'; let v = "\08\1";
export {}; import a, b from "x"; import { a, b c } from "x"; import * from "x"; import a from x; import "x" y; import { default } from "x"; import { "a" } from "x"; export { default }; export * as from "x"; export { a as }; export a;
export {}; const f = async x => x; const g = async (x) => await x; const h = async⏎x => x; const i = (x): => 1; const j = (x)⏎=> 1; const k = x: number => 1; const l = (x?) => 1; const m = (x => 1)(2); const n = () => { a: 1 }.b;
export {}; a.; a?.; a[; a.1; a..b; a?.[; a!.b; a.b!; new; new a.; new a?.b(); delete; typeof; void; !; -; ~; a **; -a ** 2; (-a) ** 2; a ?? b || c; a && b ?? c;
export {}; label: label: for (;;) { break label; continue other; } function f() { break label; } foo: { continue foo; } label2: function g() {} label3: class C {} label4: let x = 1; // wording: as TypeScript 7.1 says it
export {}; @a @b export class A {} export @a class B {} @a export @b class C {} @a function f() {} @a let x = 1; class D { @a constructor() {} f(@a x, @a y) {} } @a enum E {} @a interface F {}
export {}; class A { constructor(x: 1); constructor(x: 1) {} constructor(x: 1) {} m(x: 1): void; m(x: 1) {} m(x: 1) {} } class B { constructor(x: 1); constructor(x: "") {} constructor(y: 2) {} }
export {}; enum { } enum A { a = , b } namespace { } interface { } type = 1; class { } function () { } let; const; var = 1; let [] = 1;
export {}; function f(x: number { } function g(x: ) { } function h(: number) { } function i(x number) { } function j(x, y: string, ) { } function k(,) { }
export {}; const { a: } = { a: 1 }; const { : b } = { b: 1 }; const [a b] = [1, 2]; const { ...{ c } } = { c: 1 }; const { ...d, e } = { e: 1 }; const [...f, g] = [1];
export {}; class A { a: ; b = ; c(); d() ; e(): void { } get f(); set g(v); get h { } i; static j; readonly; k?; l!; m?() { } ; ; }
export {}; for (;;; ) { } for (let i = 0, i < 1; i++) { } for (const x of 1, 2) { } for (const x) { } for (x) { } for (let x = 1 of [1]) { } for (let x, y of [1]) { }
export {}; if (1) else { } if () { } else else { } while () { } do 1; while (0) 2; do { } switch { } switch (1) { foo } switch (1) { case: 1; } return; throw; throw⏎1;
export {}; const x = { get a { return 1; }, set b() { }, get c(x) { return 1; }, set d(x, y) { }, set e(x = 1) { }, set f(...x) { }, async get g() { return 1; }, *h, async i, get };
export {}; const a = [1, 2; const b = (1, 2; const c = { a: 1; const d = f(1; const e = g<1; const h = `a${`;
export {}; let a: number | ; let b: & string; let c: (number; let d: { a: number; let e: [number; let f: Array<number; let g: () => ; let h: new; let i: abstract new () => 1;
export {}; let a = 1 +; let b = * 2; let c = !; let d = a ? 1; let e = a ? : 1; let g = a.b.; let h = a[1; let i = new (; let j = a ||; let k = a, ; let l = ...a;
export {}; type A<> = 1; type B<T,> = 1; type C<T U> = 1; type D<T extends> = 1; type E<T = > = 1; type F<1> = 1; type G<T extends 1 = 2> = 1; let a: Array<>; let b: Map<string,>; f<>(); new Set<>(); class H<> { } function g<>() { } interface I<> { }
export {}; let a = "a" "b"; let b = 1 2; let c = a b; a b; a 1; 1 a; "a" a; f() g(); f()⏎g() h(); let d = f() g();
export {}; }⏎let a = 1; ) let b = 2; ] let c = 3; > let d = 4; , let e = 5; : let f = 6; = let g = 7; . let h = 8; => let i = 9; ? let j = 10;
export {}; let a = @; let b = #; let c = \; let d = 1 # 2; let e = a#b; let f = §; let g = 3in; let h = 3.toString(); let i = 0x; let j = 0b2; let k = 0o9; let l = 1e; let m = 1_; let n = 1__2; // differs: as TypeScript 7.1 judges it
export {}; export { ; export { a, ; import { ; import { a, ; import x, { ; let y = 1; // differs: what follows the last `import`
export {}; const { ...{ c } } = { c: 1 };
export {}; const { a: } = { a: 1 }; const { : b } = { b: 1 };
export {}; const { a: , c: } = { a: 1 , c: 1 }; let; let; const; 
export {}; const [...{ length }] = [1]; const { ...[x] } = []; function f({ ...{ c } }) {}
export {}; import { a, ; let y = 1;
export {}; import { ⏎let y = 1;
export {}; let a = 1; a#b; a.#b; a #b; let #c = 1; #d; f(a#b); class A { #x; m() { a#x; this #x; } } // differs: an assignment to a missing name
export {}; enum { a } enum { b } interface { } interface { } class { } class { } function () { } function () { } type = 1; type = 2; namespace { } import a, { ;
