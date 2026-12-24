// ---
class S<P extends unknown[]> { f?: (cb: (...a: P) => void) => void; } declare const s: S<[string]>; const t: S<[number]> = s; // wording: parameters are not named after a tuple
class S<P extends unknown[]> { f?: (a: P) => void; } declare const s: S<[number]>; const t: S<[]> = s;
type S<T> = { get: () => T; set: (v: T) => void }; declare const s: S<string>; const t: S<number> = s;
type S<T> = { set: (v: T) => void }; declare const s: S<"a">; const t: S<string> = s;
