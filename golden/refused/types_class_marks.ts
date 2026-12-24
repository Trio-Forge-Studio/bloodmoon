declare const cond: boolean; declare function dec(...args: unknown[]): any; declare function mk(n: number): number;
interface I { a: number; f(): void } namespace NN { export interface J { a: 1 } } type Al = { a: 1 };
declare function dm(t: unknown, k: string, d?: unknown): number; declare function dv(t: unknown, k: string, d?: unknown): void; declare function dc(t: new () => unknown): number; declare function dp(t: unknown, k: string): number; declare function dg(t: unknown, k: string): <T>(x: T) => T; declare function dq(t: unknown, k: string | undefined, i: number): number;
// ---
class B8 extends B9 {} class B9 extends B8 {}
class C1 extends C1 { a = 1; } print(new C1().a);
class C2 extends C3 {} class C3 extends C4 {} class C4 extends C2 {}
class B5 extends I {}
class B5 extends NN.J {} // differs: said of the namespace
class B5 extends Al {}
const x1 = class extends I {};
class B5 extends I { constructor() { super(); this.zz; } m() { return this.a; } }
class H3 { @dec constructor() {} }
class H3 { @dec constructor(); constructor(a?: number) {} }
class H4 { @dm m() {} }
class H4 { @dv m() {} }
class H4 { @dm static m() { return 1; } }
@dc class H5 {}
class H6 { @dp x = 1; }
class H7 { m(@dq a: number) {} }
class H8 { constructor(@dq a: number) {} }
class H8 { @dp m() {} }
class J1 { static { await 1; } }
class J1 { static { const f = async () => { await 1; }; for await (const x of []) {} } }
class J1 { static { class Q { x = await 1; } } }
class J1 { static { yield 1; } }
class J1 { static { arguments; } }
class J1 { static { let await = 1; } } // differs: `await` cannot be read as a name where it is an operator
class J1 { x = await 1; }
class J1 { x = arguments; }
class J1 { static { break; } }
class J1 { static x = await 1; }
class H3 { @dec constructor() {} }
class H3 { @dec @dec("a") public constructor() {} }
class H3 { @dec static {} }
class H3 { @dec [x: string]: number; }
class Q { m() { this.zz; const { yy } = this; this["xx"]; this.kk = 1; this.zz(); } }
class Q<T> { m() { this.zz; } static s() { this.zz; } }
function f<T extends Q>(x: T) { x.zz; const { yy } = x; x["xx"]; } class Q {}
class Q { m() { const s: string = this; } n(x: this) { const s: string = x; x.zz; } }
class J1 { static { const f = () => { await 1; }; } }
class J1 { static { continue; } }
class J1 { static { while (true) { break; } } }
class J1 { static { for (;;) { class Q { static { break; } } } } }
class J1 { static { await; } } // differs: `await` cannot be read as a name where it is an operator
class J1 { static { function await() {} } } // differs: `await` cannot be read as a name where it is an operator
