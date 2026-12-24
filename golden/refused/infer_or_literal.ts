// A type parameter beside a literal, `T | "none"`: what a callback returns of that literal is no
// part of `T`.
declare function wait2<T>(get: () => T | "none"): Promise<T>; declare function got(): Instance | undefined;
// ---
const a: never = wait2(() => { if (got()) return "none"; return 1; }); const b: never = wait2(() => (got() ? "none" : "x")); const c: never = wait2(() => "none");
function a<K extends keyof Instances>(k: K): Promise<Instances[K]> { return wait2(() => { const i = got(); if (!i || !classIs(i, k)) return "none"; return i; }); } const b: Promise<string> = wait2(() => { if (got()) return "none"; return 1; });
function a<T>(x: T): Promise<T> { return wait2(() => { if (got()) return "none"; return x; }); } function b<T>(x: T): Promise<T> { return wait2(() => { if (got()) return "some"; return x; }); }
declare function f<T>(x: T | 0, y: () => T | true | undefined): T; const a: never = f(0, () => { if (got()) return true; if (got()) return undefined; return "a"; }); const b: never = f("b", () => true); enum E { A, B } declare function g<T>(x: () => T | E.A): T; const c: never = g(() => { if (got()) return E.A; return E.B; });
