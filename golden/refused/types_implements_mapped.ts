// A class that implements a mapped type.
interface Shape { x: number; y?: string }
// ---
class A implements Partial<Shape> { x = "a"; }
class A implements Partial<Shape> { z = 1; }
class A implements Required<Shape> { x = 1; }
class A implements Readonly<Shape> { }
class A<T> implements Partial<T> { }
class A<T extends Shape> implements Partial<T> { }
class A<K extends string> implements Record<K, number> { }
class A implements Record<string, number> { x = 1; }
class A implements Record<"a" | "b", number> { a = 1; }
type U = { a: number } | { b: number }; class A implements U { a = 1; }
type U = "a"; class A implements U { a = 1; }
type U = [number]; class A implements U { a = 1; } // wording: a tuple is shown by its name, and why it does not fit
type U = () => void; class A implements U { a = 1; } // wording: the lines that say why
type U<T> = T extends string ? { a: 1 } : { b: 1 }; class A<T> implements U<T> { a = 1; }
type U<T> = T extends string ? { a: 1 } : { b: 1 }; class A implements U<number> { a = 1; }
type U = typeof A; class A implements U { a = 1; } // missed: a class that implements what its own name stands for
type U = { a: number } & string; class A implements U { a = 1; }
type U<T> = T; class A<T> implements U<T> { a = 1; }
type U<T> = T; class A implements U<{ b: number }> { a = 1; }
