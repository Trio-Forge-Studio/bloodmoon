// A field that a class and the interfaces of its name declare: the first in the file tells its type.
// ---
interface A { f(n: number): void } class A { f = 1 } // differs: as TypeScript 7.1 judges it
interface A { f(n: number): void } class A { f = (n: number): void => {} } new A().f(1); // missed: TypeScript 7.1 refuses it
interface A { f(n: number): void; f(s: string): void } class A { f = (n: number): void => {} } // differs: as TypeScript 7.1 judges it
interface A { f(n: number): void } interface A { f(s: string): void } class A { f = 1 } // differs: as TypeScript 7.1 judges it
interface A { f: number } class A { f = "a" }
interface A { f: number } class A { f = 1 } print(new A().f);
interface A { f: number } class A { f: number = 1; g = "a" } interface A { g: number }
interface A { readonly f: number } class A { f = 1 }
interface A { f?: number } class A { f = 1 }
interface A { f?: number } class A { f?: number } print(new A().f);
interface A { f?: number } class A { f?: string }
interface A { f: number } class A { private f = 1 }
interface A { f: number } class A { private f = "a" }
interface A { f: number } class A { f: string = ""; } interface A { f: boolean }
interface A { f: number } interface A { f: number } class A { f: string = ""; }
interface A { f: number } class A { static f = "a" } print(A.f);
interface A { f: number } class A { constructor(public f: string) {} }
interface A { f: number } class A { constructor(public f: number) {} } print(new A(1).f);
interface A { f: number } class A { f() {} }
interface A { ["f"]: number } class A { "f" = "a" }
interface A<T> { f: T } class A<T> { f!: T; g!: T } interface A<T> { g: T[] }
interface A { f(n: number): void } declare class A { f: number } // differs: as TypeScript 7.1 judges it
class A { f = 1 } interface A { f(n: number): void }
class A { f = 1 } interface A { f: string }
class A { f = 1 } interface A { readonly f: number }
