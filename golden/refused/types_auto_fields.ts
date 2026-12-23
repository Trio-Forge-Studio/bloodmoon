declare function print(...args: unknown[]): void;
declare const cond: boolean; declare const maybe: string | undefined;
class Base { n = 1; }
// ---
class C1 { v; constructor() { this.v = 1; } } new C1().v + 1;
class C2 { v; constructor(b: boolean) { if (b) this.v = 1; else this.v = "a"; } } const c2: number | string = new C2(true).v;
class C3 { v; constructor(b: boolean) { if (b) this.v = 1; } } new C3(true).v + 1;
class C4 { v; constructor(b: boolean) { if (b) this.v = 1; } } new C4(true).v!.foo;
class C5 { v; constructor() { this.v = 1; } k() { return this.v + 1; } } const c5: string = new C5().k();
class C6 { v; constructor(x?: string) { if (x === undefined) { this.v = 0; return; } this.v = x; } } const c6: number | string = new C6().v; const c6b: string = new C6().v;
class C7 { v; w; constructor() { this.v = 1; this.w = this.v; } } const c7: number = new C7().w;
class C8 { v; w; constructor() { this.v = "a"; this.w = this.v.size() + 1; print(this.v.size()); } } const c8: string = new C8().w;
class C9 { v; constructor() { this.v = this.k(); } k() { return 1; } } const c9: string = new C9().v;
class D1 { v; constructor() { this.v = this.k(); } k() { return this.v; } }
class D2 { v; constructor() { this.v = []; } }
class D3 { v; constructor() { this.v = [1]; this.v.push(2); } } const d3: string[] = new D3().v;
class D4 { v; constructor() { this.v = () => 1; } } const d4: string = new D4().v();
class D5 { v; constructor() { this.v = (x) => 1; } }
class D6 { v; constructor() { const f = () => { this.v = 1; }; f(); } }
class D7 { v; constructor() { while (cond) { this.v = 1; } } } const d7: undefined = new D7().v;
class D8 { v; constructor() { this.v = 1; this.v = "a"; } } const d8: number = new D8().v;
class D9 { v; constructor() { this.v = 1; } k() { this.v = "a"; } }
class E1 { private v; constructor(a: number) { this.v = a; } get2() { return this.v; } } const e1: string = new E1(1).get2();
class E2 { readonly v; constructor() { this.v = 1; } } const e2: 2 = new E2().v;
class E3 { readonly v; constructor() { this.v = "a" as const; } } const e3: "b" = new E3().v;
class E4 { v?; constructor() { this.v = 1; } } new E4().v + 1;
class E5 { v; constructor() { this.v = undefined; } }
class E6 { v; constructor() { this.v = maybe; } } new E6().v.size();
class E7 { v; constructor() { print(this.v); this.v = 1; } }
class E8 { v; constructor() { this.v = 1; this.v += 1; } } const e8: string = new E8().v;
class E9 { v; constructor() { this.v = 1; this.v++; } } const e9: string = new E9().v;
class F1 extends Base { v; constructor() { super(); this.v = this.n; } } const f1: string = new F1().v;
class F2<T> { v; constructor(x: T) { this.v = x; } } const f2: string = new F2(1).v;
class F3 { v; constructor(b: boolean) { try { this.v = 1; } catch { this.v = "a"; } } } const f3: number = new F3(true).v;
class F4 { v; constructor(b: number) { switch (b) { case 1: this.v = 1; break; default: this.v = "a"; } } } const f4: number = new F4(1).v;
class F5 { v; constructor() { this.v = { a: 1, b: [2] }; } } new F5().v.b[0].foo;
class F6 { static v; static { this.v = 1; } } const f6: string = F6.v;
class F7 { v; w = this.v; constructor() { this.v = 1; } } const f7: string = new F7().w;
class F8 { v; constructor() { this.v = new F8b(this); } } class F8b { constructor(public o: F8) {} } const f8: string = new F8().v;
class F9 { v; constructor() { throw "a"; } }
class G1 { v; constructor() { this.v = cond ? 1 : "a"; } } const g1: number = new G1().v;
class G2 { v; constructor(a: number); constructor(a: string); constructor(a: number | string) { this.v = a; } } const g2: number = new G2(1).v;
class G3 { v; constructor(public x: number) { this.v = this.x; } } const g3: string = new G3(1).v;
class G4 { v = 1; w; constructor() { this.w = this.v; } } const g4: string = new G4().w;
class G5 { "v"; constructor() { this.v = 1; } } const g5: string = new G5().v;
class G6 { v; constructor() { this["v"] = 1; } } const g6: string = new G6().v;
class G7 { v; constructor() { [this.v] = [1]; } }
class G8 { v; constructor() { for (const i of [1, 2]) { this.v = i; } } } new G8().v + 1;
class G9 { v; constructor() { this.v = 1; print(() => this.v.foo); } }
const h1 = class { v; constructor() { this.v = 1; } }; new h1().v.foo;
class H2 { v; constructor() { this.v = 1; } } class H3 extends H2 { v = "a"; }
class H4 { v; constructor() { (this.v) = 1; } } const h4: string = new H4().v;
class H5 { v; constructor() { this.v = 1; } } new H5().v = "a";
class JA1 { v; constructor() { this.v = []; this.v.push(1); } } const a1: string[] = new JA1().v;
class JA2 { v; constructor() { this.v = []; this.v[0] = "a"; } } const a2: number[] = new JA2().v;
class JA3 { static v; static { this.v = 1; } } const a3: string = JA3.v;
class JA4 { static v; static { JA4.v = 1; } } const a4: string = JA4.v;
class JA5 { static v; static { if (cond) this.v = 1; } static { this.v = "a"; } } const a5: number = JA5.v;
class JA6 { static v; static { print(this.v); this.v = 1; } } const a6: string = JA6.v;
class JA7 { static v; }
class JA8 { static v; static { this.v = undefined; } static { this.v = 2; } } const a8: string = JA8.v;
class JA9 { static v; static f() { this.v = 1; } }
class JB1 { v: number = 1; } class JB2 extends JB1 { declare v; } const b2: string = new JB2().v;
class JB3 { v; constructor() { this.v = []; for (const i of [1, 2]) this.v.push(i); print(this.v.size()); } sum() { return this.v[0]; } } const b3: string = new JB3().sum();
class JB4 { v; constructor() { this.v = []; print(this.v); } }
class JB5 { v; constructor() { this.v = [] as number[]; this.v.push(1); } } const b5: string = new JB5().v;
class JB6 { v; constructor(f: () => number) { this.v = f; this.v(); } } const b6: string = new JB6(() => 1).v;
class JB7 { v; constructor() { const self = this; self.v = 1; } }
class JB8 { v; constructor() { this.v = { f: () => this.v }; } }
class JB9 { v; constructor() { this.v = new Map<string, number>(); this.v.set("a", 1); } } const b9: string = new JB9().v.get("a");
abstract class JC1 { abstract v; } abstract class JC2 { v; }
class JC3 { v; constructor() { let x = 0; while (cond) { this.v = x; x = this.v + 1; } this.v = x; } } const c3: string = new JC3().v;
