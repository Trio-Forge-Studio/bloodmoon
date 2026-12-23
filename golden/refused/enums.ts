declare function f(n: number): number;
// ---
enum A { X } enum A { Y = 1 }
enum B { X } declare enum B { Y = 1 }
const enum C { X } const enum C { Y = 1 }
enum D { X } interface I { x: D.X }
enum self { X }
enum E { X = "x", Y = "y" } print(E.X);
declare enum error2 { X }
