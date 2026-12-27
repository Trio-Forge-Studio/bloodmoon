// Type parameters bound by what stands in themselves.
export {};
// ---
const f = <T extends T[number]>(x: T): T["a"] => "a";
const f = <T extends T["a"]>(x: T): T["b"] => "a";
const f = <T extends T["a"]["b"]>(x: T): T["c"] => "a";
function f<T extends T["a"]>(x: T) { return x.a; }
type A<T extends T["a"]> = T["a"]; type B = A<{ a: 1 }>;
function f<T extends U["a"], U extends T["b"]>(x: T["b"], y: U["a"]) { x = y; }
function f<T extends { a: 1 }[T]>(x: T): T { return x; } f(1);
type A<T extends { [K in keyof T]: T[K] }> = T["a"]; type B = A<{ a: 1 }>;
function f<T extends { a: T["b"]; b: 1 }>(x: T): T["a"] { return x.b; } f({ a: 1, b: 1 });
function f<T extends U["a"], U extends { a: string }>(x: T, y: U): U["a"] { return x; } f("a", { a: "a" });
