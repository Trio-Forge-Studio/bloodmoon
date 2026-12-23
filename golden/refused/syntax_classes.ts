export {};
// ---
class { }
class A
class A {
class A }
class A { b
class A { b = }
class A { b: }
class A { b: number c: number }
class A { b = 1 c = 2 }
class A { b = 1, c = 2 }
class A { b() }
class A { b() { return 1 }
class A { b( { return 1; } } // differs: the message or its place
class A { b() return 1; }
class A { b(c d) { return 1; } }
class A { b(): { return 1; } }
class A { constructor( { } }
class A { constructor() }
class A { constructor(): number { } } // differs: the message or its place
class A { constructor<T>() { } } // missed: not looked at yet
class A { constructor(private) { } }
class A { constructor(private a b) { } }
class A { function b() { } }
class A { const b = 1; }
class A { let b = 1; }
class A { var b = 1 }
class A { let b; }
class A { f(); }
class A { this.b = 1; } // differs: the message or its place
class A { return 1; }
class A { if (true) { } }
class A { 1 }
class A { + }
class A { = 1 }
class A { ( }
class A { } }
class A { [b } // differs: the message or its place
class A { [1 = 2; }
class A { static }
class A { static static b = 1; }
class A { private public b = 1; }
class A { private private b = 1; }
class A { static private b = 1; }
class A { readonly private b = 1; }
class A { readonly static b = 1; }
class A { abstract b: number; }
class A { readonly b() { } }
class A { async b = 1; }
class A { declare b() { } }
class A { override override b() { } }
class A { export b = 1; }
class A { private constructor() { } b = ; }
class A { b? c }
class A { b! = 1; }
class A { b?! : number; }
class A { b!: number = 1; }
class A { b?() { } }
class A { b<() { } }
class A { b<>() { } }
class A { *() { } }
class A { async() { } async } // differs: the message or its place
class A { static { }
class A { static { return 1; } }
class A extends { }
class A extends B, C { }
class A extends B extends C { }
class A implements { }
class A implements B extends C { }
class A implements B implements C { }
class A extends B<number { }
class A extends B { constructor() { super; } } // differs: the message or its place
class A { constructor() { super(); } }
class A< { }
class A<> { }
class A<T { }
class A<T extends > { }
class 1 { }
class if { }
class string { }
class A { @ b() { } }
@ class A { }
@f
@f let a = 1;
@f function g() { }
@f() @g() class A { b = ; }
abstract A { }
abstract class A { abstract b() { } }
abstract class A { abstract b = 1; }
abstract class A { private abstract b: number; }
abstract class A { abstract private b: number; }
abstract class A { abstract static b: number; }
let a = class { b = };
let a = class A { b = 1 c };
let a = new class { };
new A(;
new A(1;
new A<number;
new A.;
class A { get b { return 1; } }
class A { b() { }; ; c() { } }
class A { b: number;⏎  c( {⏎  }⏎}⏎let a = 1 2;
class A {⏎  b() {⏎    f(;⏎  }⏎  c = 1;⏎}
class A {⏎  b() {⏎    if (true) {⏎  }⏎  c() { }⏎}
class A { a = 1; }⏎const b = ;⏎class C { d = ; }
