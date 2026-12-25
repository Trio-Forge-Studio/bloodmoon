// A type whose properties may all be missing, as a part of an intersection: what a type
// parameter is bound by need not have any of them there.
interface Weak { key?: string }
// ---
function a<P extends { a: string }>(p: P): Weak & P { return p; }
// ---
function a<P extends { a: string }>(p: P): P & Weak { return p; }
// ---
function a<P>(p: P): Weak & P { return p; }
// ---
function a<P extends object>(p: P): Weak & P { return p; }
// ---
function a<P extends { a: string }>(p: P): Weak { return p; }
// ---
function a<P extends { a: string }>(p: P): Weak & { a: string } { return p; }
// ---
function a<P extends { a: string }>(p: P): Weak & { a: number } { return p; } // wording: TypeScript says the lines under the message twice
// ---
function a<P extends { a: string }>(p: P & { b: number }): Weak & P { return p; }
// ---
function a<P extends { a: string }>(p: P): Weak & Partial<P> { return p; }
// ---
function a<P extends { a: string }>(p: P): Weak & Readonly<P> { return p; }
// ---
function a<P extends { key: number }>(p: P): Weak & P { return p; } // wording: TypeScript says the lines under the message twice
// ---
function a<P extends { a: string }>(p: P, take: (x: Weak & P) => void) { take(p); }
// ---
function a<P extends { a: string }, Q extends P>(q: Q): Weak & P { return q; }
// ---
function a<T extends { [name: string]: { a: string } }, K extends keyof T>(t: T, k: K): Weak & T[K] { return t[k]; }
// ---
function a<T extends { [name: string]: { a: string } }, K extends keyof T>(t: T, k: K): Weak { return t[k]; }
// ---
function a<P extends { a: string }>(p: Array<P>): Array<Weak & P> { return p; }
// ---
function a<P extends { a: string }>(p: { in: P }): { in: Weak & P } { return p; }
// ---
function a<P extends { a: string }>(p: { in: P }): { in: Weak } { return p; }
// ---
function a<P extends string>(p: P): Weak & P { return p; }
// ---
function a<P extends { a: string }>(p: P): (Weak & P) | undefined { return p; }
// ---
function a<P extends { a: string } | { b: string }>(p: P): Weak & P { return p; }
// ---
function a<P extends { a: string }>(p: P) { return p as Weak & P; }
