// Types that are read although they are written wrong.
// ---
export {}; interface I { get foo() { return 0 } set foo(v) { } get bar() { return zork; } } declare let i: I; const s: string = i.foo;
export {}; type I = { get foo(): string { return 0 } }; 
export {}; interface I { [a?: string]: number; [b: string]: number } interface J { [a: string, b: string]: number; [b: string]: number } interface K { [...a: string]: number; [c: string]: string; x: number }
export {}; interface I { [a?: "x"]: number; } interface J { [public a: "x"]: number; } interface K { [a: "x", ]: number; } interface L { [a: string = ""]: number }
export {}; interface Foo { 'a': string } interface Bar { 'a': number } type N<T extends Foo> = T; let x: N<Bar>; declare let f: Foo; declare let g: Bar; f = g;
export {}; interface Foo { ["a"]: string; 'b c': 1 } interface Bar { 'a': number; 'b c': 1 } declare let f: Foo; declare let g: Bar; f = g; declare let h: { 'b c': 1 }; h = { 'b c': 2 }; h = { "b c": 2 };
export {}; declare let a: (p: any) => p is string; declare let b: (p: any) => p is number; a = b; declare let c: (p: any, q: any) => q is string; a = c; c = a; declare let d: (p: any, q: any) => p is string; d = c; declare let e: (p: any) => boolean; a = e;
export {}; let a: number? = 1; let b: ?number = null; let c: number! = 1; let d: !number = 1; let e: * = 1; function f(x: a is ?string) {} let g: Array.<number>; let h: function(number): string; // differs: as TypeScript 7.1 judges it
export {}; let a: function(number, string): boolean; let b: function(this: number, string); let c: function(new: number, string); let d: function(); a = 1; c = 2; // differs: as TypeScript 7.1 judges it
