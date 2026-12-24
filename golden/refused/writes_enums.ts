// Writing by a key that waits for a type parameter.
export {};
enum Foo { A, B, C }
enum S { A = "a", B = "b" }
// ---
function f<T extends Foo>(v: T, a: number[]) { a[v] = 3; }
function f<T extends Foo.A>(v: T, a: number[]) { a[v] = 3; }
function f<T extends Foo>(v: T, a: { [k: number]: string }) { a[v] = "x"; }
function f<T extends S>(v: T, a: { [k: string]: number }) { a[v] = 1; }
function f<T extends Foo>(v: T, a: [1, 2, 3]) { a[v] = 3; }
function f<T extends 0 | 1>(v: T, a: [1, 2, 3]) { a[v] = 1; }
function f<T extends Foo>(v: T, a: number[]) { a[v] = "x"; }
function f<T extends Foo>(v: T, a: { [k: number]: string }) { a[v] = 1; }
function f<T extends { a: 1 }>(v: T) { v["a"] = 1; }
function f<T extends { a: 1 }, K extends keyof T>(v: T, k: K) { v[k] = 1; }
function f<K extends "a" | "b">(v: { a: 1; b: 2 }, k: K) { v[k] = 1; }
function f<K extends "a" | "b">(v: { a: number; b: number }, k: K) { v[k] = "x"; }
function f<K extends "a" | "b">(v: { a: { x: 1 }; b: { x: 1 } }, k: K) { v[k] = { x: 2 }; }
let i; if ((i = JSON) > 2) {}
let i: any; if ((i = 1) > 2) {}
let i; let j: any; if ((i = j) > 2) {}
