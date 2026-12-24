class B { constructor(c?: unknown) {} m() { return "k"; } static s() { return "k"; } } declare const o: { a: number }; declare function sc(k: string): string;
// ---
const v = { "a\/b": 1 }; print(v["a/b"]);
const v = { "\q": 1 }; print(v.q);
const v = { "a\n": 1 }; print(v["a\n"]);
const v = { "a\x41": 1 }; print(v.aA);
const v = { "A": 1 }; print(v.A);
const v = { "\u{41}": 1 }; print(v.A);
type T = { "a\/b": number }; const v: T = { "a/b": 1 }; print(v);
class C { "a\/b" = 1; } print(new C()["a/b"]);
class C { "a\/b"() { return 1; } } print(new C()["a/b"]());
enum E { "a\/b" = 1 } print(E["a/b"]);
const { "a\/b": x } = { "a/b": 1 }; print(x);
interface I { "\q": number } declare const i: I; print(i.q);
const v: "a\/b" = "a/b"; print(v);
const ab = 1; print(ab);
const v = { ab: 1 }; print(v.ab);
const v = { ab: 1 }; print(v.ab);
const v = { "a\
b": 1 }; print(v.ab);
const v = { 'a"b': 1 }; print(v["a\"b"]);
const v = { "it's": 1 }; print(v['it\'s']);
const v = { 0x10: 1, 1e3: 2, .5: 3 }; print(v[16], v[1000], v[0.5]);
const v = { "16": 1 }; print(v[16]);
const v = { 16: 1 }; print(v["16"]);
class C { 1 = 1; "2" = 2; } print(new C()[1], new C()[2]);
class D { private _t; constructor() { const s = this._t; } }
class D { private _t; constructor() { const s = this._t; this._t = 1; } }
class D { _t; constructor() { print(this._t); } }
class D { _t; constructor() { const f = () => this._t; f(); } }
class D { _t; constructor() { const f = () => { this._t = 1; }; print(this._t); } }
class D { _t; u = this._t; }
class D { _t; u = this._t; constructor() { this._t = 1; } }
class D { static _t; static u = D._t; }
class D { static _t; static { print(this._t); } }
class D { static _t; static { this._t = 1; print(this._t + 1); } }
class D { _t; m() { return this._t; } }
class D { _t; m() { this._t = 1; return this._t; } }
class C extends B { m() { const x = { [super.m()]: 1 }; return "a"; } }
class C extends B { m() { const x = { [super.m()]() { return 1; } }; return "a"; } }
class C extends B { m() { class D { [super.m()]() { return 1; } } return "a"; } }
class C extends B { m() { const x = { a: super.m() }; return x.a; } }
class C extends B { [super.m()]() {} }
class C extends B { static [super.s()]() {} }
class C extends B { m() { const x = { [sc(super.m())]: 1 }; print(x); return "a"; } }
class C extends B { m() { const x = { [(() => super.m())()]: 1 }; print(x); return "a"; } }
class C extends B { constructor() { const x = { [super()]: 1 }; } }
class C extends B { constructor() { super(); const x = { [super.m()]: 1 }; print(x); } }
class C extends B { foo = { [super.m()]: 1 }; }
class C { m() { const x = { [sc("a")]: this }; print(x); } }
class C { [this.x] = 1; x = "a"; } // differs: a second problem of the name
class C { m() { const x = { [this.n()]: 1 }; print(x); } n() { return "a"; } }
class C { m() { class D { [this.n()] = 1; } } n() { return "a"; } } // differs: a second problem of the name
