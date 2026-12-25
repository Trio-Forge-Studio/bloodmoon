// Where an error in a statement points, and what it names.
// ---
declare const x: { id: number };⏎switch (x) { case { id: 12, name: "" }: break; }⏎export {};
declare const x: { id: number };⏎switch (x) { case { name: 1 }: break; case { id: "a" }: break; }⏎export {};
declare const x: { id: { a: 1 } };⏎switch (x) { case { id: { a: 1, b: 2 } }: break; }⏎export {};
declare const x: { id: number } | { z: string };⏎switch (x) { case { id: 12, name: "" }: break; case { id: 1 }: break; case { q: 1 }: break; }⏎export {};
declare const x: { id?: number };⏎switch (x) { case { name: "" }: break; case {}: break; }⏎export {};
try { } catch ({ a: x, b: x }) { }⏎export {};
try { } catch ([x, x]) { }⏎export {};
declare const x: unknown;⏎if (typeof x === "symbol") { const y: number = x; }⏎export {};
declare const x: {};⏎if (typeof x === "symbol") { const y: number = x; } else { const y: number = x; }⏎export {};
let o: { a: [number, string] }; let b: "x";⏎({ b, ...o } = { a: [1, 2], b: "x" });⏎export {};
let o: { a: number }; let a: number;⏎({ a, ...o } = { a: 1 });⏎export {};
let o: { a: number }; let a: number; declare const r: { a: number };⏎({ a, ...o } = r);⏎export {};
let o: number; let a: number;⏎({ a, ...o } = { a: 1 });⏎export {};
let o: any; let a: "x";⏎({ a, ...o } = { a: "x", c: 2 });⏎export {};
