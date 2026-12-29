interface S<A, G extends boolean = false> { a: A; g: G; z: 1 } type W = S<string>; type W2 = S<string, false>; type L = W[]; type T = [W, 1]; type RL = ReadonlyArray<string>;
declare const o: { q: 1 }; declare const w: W; declare const w2: W2; declare const l: L; declare const t: T;
// ---
const a: W = o; const b: W2 = o; const c: L = o; const d: T = o; const e: S<W> = o; const f: W | 1 = o; const g: { w: W } = { w: o }; // differs: as TypeScript 7.1 judges it
const a: 0 = w; const b: { zz: 1 } = w; const c: { a: number } = w; const d: S<number> = w; const e: 0 = w2; const f: { zz: 1 } = w2; // differs: as TypeScript 7.1 judges it
const a: { zz: 1; yy: 1 } = l; const b: 0 = l; const c: { length: 1 } = l; const d: Map<1, 1> = l; const e: T = l; const f: { zz: 1 } = t; const g: RL = o; // differs: as TypeScript 7.1 judges it
class D<A = 1> { protected y = 1; private a!: A } type DD = D;⏎declare const dd: DD;⏎const a: DD = {}; const b: { y: number } = dd; const c: DD = { y: 1 }; // differs: as TypeScript 7.1 judges it
function f<X extends W>(x: X) { const a: { zz: 1 } = x; const b: X = w2; }
(w as T); (o as W); (t as { zz: 1 }); class E implements S<string> {} interface F extends S<string> { a: 1; g: true }
type Some<T extends Callback> = Omit<Fires<T>, "fire">; interface Fires<T extends Callback, G = false> { fire: T; on: G } type Any = Fires<(...args: any[]) => void>;⏎declare const s: Some<(a?: boolean) => void>; (s as Any).fire(); const x: Any = s; // differs: as TypeScript 7.1 judges it
