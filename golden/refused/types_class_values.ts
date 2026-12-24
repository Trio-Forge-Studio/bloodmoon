declare class Known { static x: number; a: number; } declare class Wide<T> { t: T; constructor(t: T); m(a: T): void; } declare const flag: boolean; abstract class Ab { }
// ---
class A { a = 1; } const k: typeof Known = A;
class A { static x = 1; } const k: typeof Known = A;
class A { static x = 1; a = "a"; } const k: typeof Known = A;
class A { static x = 1; a = 1; constructor(q: string) {} } const k: typeof Known = A; // wording: the message
class A { static x = "x"; a = 1; } const k: typeof Known = A;
abstract class A { static x = 1; a = 1; } const k: typeof Known = A;
class A { private constructor() {} static x = 1; a = 1; } const k: typeof Known = A;
class A { t = 1; constructor(t: number) {} m(a: string) {} } const k: new (t: number) => Wide<number> = A; // differs: the message or its place
class A { t = 1; constructor(t: number) {} m(a: string) {} } const k: Wide<number> = new A(1);
class A<T> { constructor(public t: T) {} } const k: new (t: number) => A<string> = A; // differs: the message or its place
class A { constructor(public t: number) {} } const k: () => A = A;
class A { constructor(public t: number) {} } const k: { new (): A } = A; const j: { new (t: number): A; q: 1 } = A; // wording: the message
class A { f = 1; } const k: new () => { g: number } = A;
class A { f = 1; } const k: (new () => { g: number }) | undefined = A;
class A { f = 1; } const k: abstract new () => { f: string } = A; const j: abstract new () => { f: number } = A;
const k: new () => Ab = Ab;
function mk(c: new () => Known) {} class A { a = "a"; } mk(A);
function mk<T extends Known>(c: new () => T) {} class A { a = "a"; } mk(A);
flag(); flag``; new flag();
class A { private p = 1; } class B { private p = 1; } const k: typeof A = B; const j: A = new B();
class A { protected p = 1; } class B { p = 1; } const k: typeof A = B; const j: A = new B(); const i: B = new A();
