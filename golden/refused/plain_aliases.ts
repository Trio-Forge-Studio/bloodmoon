// Aliases of interfaces and lists lose their names where members are compared, and what a
// literal has too much is said of `T[K]` too.
interface Held<T> {
	ref: T;
	more: 1;
}
type Alias<U> = Held<U>;
type Text = Held<string>;
type List<T> = Array<T>;
type Short<T> = T[];
declare const known: Alias<string>;
interface Kinds {
	a: { size?: number };
	b: { title?: string };
}
declare function take<T extends "a" | "b">(kind: Kinds[T]): void;
declare function two<A extends { a: string }>(props: A): void;
// ---
const x: Alias<string> = {};
const x: Alias<string> = { ref: "a" };
const x: Text = {};
const x: List<string> = {};
const x: Short<string> = {};
const x: Alias<string> = { ref: 1, more: 1 };
const x: Alias<string> = { ref: "a", more: 1, other: 1 };
const x: { a: 1; b: 1 } = known;
const x: { a: 1 } = known;
const x: string = known;
function f<U>() { const x: Alias<U> = {}; }
function f<T extends "a" | "b">(kind: T) { const x: Kinds[T] = { kind }; }
function f<T extends "a" | "b">(kind: T) { const x: Kinds[T] = { size: "a" }; }
function f<T extends "a" | "b">(kind: T) { const x: Kinds[T] = { size: 1, other: 1 }; }
function f<T extends "a" | "b">(kind: T) { take<T>({ kind }); }
two<string,>("a");
two<{ a: string }, 1 /* , */ , >("a");
