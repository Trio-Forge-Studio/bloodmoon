export {};
class P { a = 1; } class Q extends P { b = "b"; } class R { a = 1; } class Box<T> { held!: T; } abstract class S { s = 1; }
declare let v: Q | string; declare let w: P | number; declare let pair: P | R; declare let box: Box<number> | P; declare let u: unknown; declare let s: S | P; declare function wants(x: never): void;
interface Made { constructor: unknown; a: number } declare let made: Made | P; declare let made_two: { constructor: unknown; b: number } | { constructor: unknown; b: string };
interface Maker { new (): { b: number }; prototype: { b: number } } declare const Maker: Maker; declare const Any: { new (): P }; declare let any: any;
// ---
if (v.constructor === Q) { wants(v); }
if (v.constructor === P) { wants(v); v.a; }
if (w.constructor == P) { wants(w); } else { wants(w); }
if (w["constructor"] == P) { wants(w); }
if (P == w.constructor) { wants(w); }
if (w.constructor !== P) { wants(w); } else { wants(w); }
if (w.constructor != P) { wants(w); } else { wants(w); }
if (pair.constructor === R) { wants(pair); }
if (box.constructor === Box) { wants(box); }
if (s.constructor === S) { wants(s); }
if (u.constructor === P) { wants(u); }
if (made.constructor === P) { wants(made); }
if (made_two.constructor === Maker) { wants(made_two); }
if (made_two.constructor === Any) { wants(made_two); }
if (made_two.constructor === any) { wants(made_two); }
if (any.constructor === P) { wants(any); }
if (made_two.constructor === P) { wants(made_two); }
if (v.constructor === 1) { wants(v); }
function f<T extends P | string>(t: T) { if (t.constructor === P) { wants(t); } }
const same = w.constructor === P; if (same) { wants(w); }
if (w.constructor === P && w.a > 1) { wants(w); }
