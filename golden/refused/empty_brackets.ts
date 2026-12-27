// `x[]`, and a field that reads `this` under a key that is not there: only the key is wrong then.
declare const any: any; declare const list: number[]; declare const s: string; declare const y: symbol; declare const o: { x: 1 };
// ---
any[]; const a = any[]; any[] = 1; any[][]; any?.[];
new any[]; new any[](); class C {} new C[];
const n = list[] + 1; list[];
class C { a = 1; b = this[]; c() { return this[]; } }
class C { static a = 1; static b = this[]; }
class C { a = 1; b = this["zz"]; }
class C { ab = 1; b = this["abb"]; }
class C { a = 1; b = this[s]; c = this[y]; d = this[any]; e = this[o]; }
class C { a = 1; b = { x: this["zz"], y: this[0] }; }
class C { a = this["b"]; b = this["a"]; }
let a: any[[]]; let b: any[() => void]; let c: any[1 | {}]; let d: any[undefined]; let e: any[true | "a"]; let f: any[object];
let a: any["a"]; let b: any[symbol]; let c: any[1 | "b"]; type K<T extends string> = any[T]; let d: any[]; let e: any[never];
