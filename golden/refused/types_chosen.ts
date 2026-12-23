// Aliases of what a conditional type picks.
export {};
declare class Box<T> { constructor(value: T); value: T; }
interface IBox<T> { value: T }
// ---
type A = Box<string>; const a: A = 1;
type A = IBox<string>; const a: A = 1;
type A = Extract<Box<string> | number, object>; const a: A = 1;
type A = ReturnType<() => { x: string }>; const a: A = 1;
type A = ReturnType<() => Array<string>>; const a: A = 1;
type A = ReturnType<() => [string, number]>; const a: A = 1;
type A = ReturnType<() => "a" | "b">; const a: A = 1;
type A = Exclude<"a" | "b" | "c", "a">; const a: A = 1;
type A = ReturnType<() => Partial<{ x: string }>>; const a: A = 1;
type A<T> = ReturnType<() => T>; const a: A<[string]> = 1;
type A = Parameters<(x: string) => void>; const a: A = 1;
type A = { x: { y: string } }["x"]; const a: A = 1;
type A = Pick<{ x: string, y: number }, "x">; const a: A = 1;
type A = Omit<{ x: string, y: number }, "x">; const a: A = 1;
type A = { x: { y: string }, z: "q" }["x" | "z"]; const a: A = 1;
type A = { x: "r" | "s" }["x"]; const a: A = 1;
type A = "q" extends string ? { x: string } : 1; const a: A = 1;
type A = "q" extends string ? "x" | "y" : 1; const a: A = 1;
