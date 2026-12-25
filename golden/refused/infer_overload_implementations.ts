// Whether the implementation of overloads can be called as each of them says, and whether their
// declarations go together.
// ---
class A { x(a: number, cb: (x: "hi") => number): void;⏎x(a: number, cb: (x: string) => number): void {} } export { A };
// ---
class A { x(cb: (x: string) => number): void;⏎x(cb: (x: "hi") => number): void {} } export { A };
// ---
class A { x(cb: (x: "hi") => number): void;⏎x(cb: (x: string) => number) { cb("a"); } } export { A };
// ---
class A { constructor(cb: (x: "hi") => number);⏎constructor(cb: (x: string) => number) {} } export { A };
// ---
class A { constructor(cb: (x: string) => number);⏎constructor(cb: (x: "hi") => number) {} } export { A };
// ---
class A { x(cb: (x: number) => string): void;⏎x(cb: (x: number) => number): void {} } export { A };
// ---
class A { x(cb: (x: number) => string | number): void;⏎x(cb: (x: number) => number): void {} } export { A };
// ---
class A { x(cb: (x: number) => number): void;⏎x(cb: (x: number) => string | number): void {} } export { A };
// ---
class A { x(cb?: (x: "hi") => number): void;⏎x(cb: ((x: string) => number) | undefined): void {} } export { A };
// ---
class A { x(cb: (x: "hi") => number): void;⏎x(cb?: (x: string) => number): void {} } export { A };
// ---
class A { x(cb: (this: "a", x: number) => void): void;⏎x(cb: (this: string, x: number) => void): void {} } export { A };
// ---
class A { x<T extends string>(cb: (x: T) => T): T;⏎x(cb: (x: string) => string): string { return cb("a"); } } export { A };
// ---
class A { x(name: "a", cb: (n: number) => void): void;⏎x(name: "b", cb: (s: string) => void): void;⏎x(name: string, cb: (v: never) => void): void {} } export { A };
// ---
class A { x(name: "a", cb: (n: number) => void): void;⏎x(name: "b", cb: (s: string) => void): void;⏎x(name: string, cb: (v: number | string) => void): void {} } export { A };
// ---
class A { x(name: "a", cb: (n: number) => void): void;⏎x(name: "b", cb: (s: string) => void): void;⏎x(name: string, cb: Callback): void {} } export { A };
// ---
class A { x(name: "a", cb: (n: number) => void): void;⏎x(name: "b", cb: (s: string) => void): void;⏎x(name: string, cb: (...args: unknown[]) => void): void {} } export { A };
// ---
class A { x(o: { cb: (x: "hi") => number }): void;⏎x(o: { cb: (x: string) => number }): void {} } export { A };
// ---
class A { x(...a: string[]): void;⏎x(...a: number[]): void {} } export { A };
// ---
class A { x(a: string, b: number): void;⏎x(...a: [string, string]): void {} } export { A };
// ---
class A { x(a: string): void;⏎x(a: string, b: number): void {} } export { A };
// ---
function f(cb: (x: "hi") => number): void;⏎function f(cb: (x: string) => number): void {} export { f };
// ---
function f(cb: (x: string) => number): void;⏎function f(cb: (x: "hi") => number): void {} export { f };
// ---
function f(a: string): void;⏎function f(a: "a"): void {} export { f };
// ---
class A { constructor(cb: (x: "hi") => number) {} } class B { constructor(cb: (x: string) => number) {} } let a: typeof A = B; let b: typeof B = A; export { a, b };
// ---
class A { constructor(x: "hi") {} } class B { constructor(x: string) {} } let a: typeof A = B; let b: typeof B = A; export { a, b };
// ---
class A { constructor(x: "hi") {} } class B { constructor(x: string) {} } let a: new (x: "hi") => A = B; let b: new (x: string) => B = A; export { a, b };
// ---
declare namespace M { export function f(): void }⏎namespace M { export function f(): void {} } export { M };
// ---
declare namespace M { function f(): void }⏎namespace M { export function f(): void {} } export { M };
// ---
declare namespace M { function f(): void; export function f(a: string): void } export { M };
// ---
export function bar(s: string): void;⏎function bar(s?: string): void {}
// ---
declare function baz(): void;⏎export function baz(s: string): void;⏎function baz(s?: string): void {}
// ---
function bar(s: string): void;⏎export function bar(s?: string): void {}
// ---
declare const s: symbol; class C { [s](): void;⏎x(): void {} } export { C };
// ---
declare const s: string; class C { x(): void {}⏎[s](): void; } export { C };
