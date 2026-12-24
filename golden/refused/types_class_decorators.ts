declare class Known { static x: number; a: number; } declare const flag: boolean; declare function dec(target: object): void; declare function pd(t: object, k: string | undefined, i: string): void; declare function md(t: object, k: number, i: object): void; declare function fd(t: Known, k: "a"): void; declare function kn(t: typeof Known): void;
declare function ddd(...a: any[]): any;
// ---
const E1 = @dec class {};
const E1 = @dec class A { @dec b = 1; };
const E1 = [@dec class A extends Known {}, 1];
const E1 = @dec 1; // differs: the message or its place
print(@dec @dec class {});
class A { private constructor() {} static x = 1; a = 1; } const k: typeof Known = A;
class A { protected constructor() {} } class B { constructor() {} } class C {} const k: typeof B = A; const j: typeof C = A; const i: typeof A = B; const h: typeof A = C;
class A { protected constructor() {} } class B extends A {} class C {} const k: typeof C = B; const j: new () => A = B; const i: new () => B = A;
class A { public static accessor x = 1; private accessor é = 2; readonly a = 1; }
class A { accessor new = 1; }
class A { static accessor __index = 1; accessor accessor = 1; }
class A { m(@pd a: number) {} constructor(@pd b: string) {} }
class A { @md m() {} @md b = 1; }
class A { @fd a = 1; @fd b = 1; }
class A { a = 1; @fd b = 1; }
@kn class A { static x = "a"; a = 1; }
@kn class A { static x = 1; a = 1; constructor(q: number) {} } // wording: the message
@kn abstract class A { static x = 1; a = 1; }
@flag @kn class A { static x = 1; a = 1; }
class A { @flag m() {} @flag n = 1; o(@flag p: number) {} }
export default @dec class A {}
export default @ddd class A {}
export @ddd class A {}
@ddd export default class A {}
@ddd export class A {}
@ddd export @ddd class A {}
@ddd export default @ddd class A {}
export @ddd default class A {}
export default @ddd class {}
export default @ddd abstract class A {}
export @ddd abstract class A {}
declare @ddd class A {}
abstract @ddd class A {}
export default @ddd function f() {}
export @ddd function f() {}
export @ddd const x = 1;
class A { public @ddd m() {} private static @ddd x = 1; static @ddd readonly y = 1; } // differs: the message or its place
class A { @ddd public @ddd static m() {} }
class A { constructor(private @ddd x: number) {} m(@ddd x: number) {} }
class A { static @ddd {} }
class A { public @ddd constructor() {} }
class A { async @ddd m() {} }
class A { static @ddd async m() {} abstract @ddd q(): void; }
class A { static @ddd get x() { return 1; } }
class A { public @ddd [k: string]: unknown; }
export default @ddd function() {}
export default @ddd 1;
export @ddd enum E { A }
export @ddd default function f() {}
@ddd @ddd export default class {}
export @ddd @ddd class A { static x = 1; }
export @ddd {};
