export {};
declare const n: string;
class Base { x = 1; }
declare function mixed<T>(): new () => T;
// ---
declare const made: new () => number; class C extends made {}
declare const made: new () => string | Base; class C extends made {}
declare const made: new () => undefined; class C extends made {}
class C<T> extends mixed<T>() {}
class C<T> extends mixed<{ a: T[] }>() {}
class C extends mixed<string>() {}
class C extends Base { override [n] = 1; }
class C extends Base { override [n]() {} }
class C { declare x = 1; }
class C { declare readonly x: number = 1; }
class C { declare static x = "a"; }
class C { constructor = 1; }
class C { constructor: number; y = 1; }
class C { static constructor = 2; }
