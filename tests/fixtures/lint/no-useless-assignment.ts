// rules: no-useless-assignment
declare const c: boolean;
declare const list: Array<number>;
declare function use(...args: Array<unknown>): number;
declare function test(...args: Array<unknown>): boolean;

export function a1() { let x = 1; x = 2; use(x); }
export function a2() { let x = 1; use(x); x = 2; }
export function a3() { let x: number = 1; x = 2; return x; }
export function a4() { let x = 1; }
export function a5() { let x = 1; x = 2; }
export function a6() { let x; x = 1; use(x); x = use(x); }
export function a7() { let x = 1; x = x + 1; use(x); x = x + 1; }
export function a8() { let x = 1; x += 1; use(x); x += 1; }
export function a9() { let x = 1; x++; use(x); x++; ++x; }
export function a10() { let x = 1; use(x++); return x--; }
export function a11() { let x = 1; use(() => x); x = 2; }
export function a12() { let x = 1; const f = () => { x = 2; }; f(); use(x); x = 3; }
export function a13() { let x = 1; const f = () => { let y = 1; y = 2; use(y); y = 3; }; f(); use(x); x = 3; }
export function a14(p: number) { p = 1; use(p); p = 2; }
export function a15(p = 1) { use(p); p = 2; }
export function a16() { let x = (use(1), 2), y = x; use(y); x = y; y = x; }

export function b1() { let x = 1; if (c) { x = 2; } use(x); }
export function b2() { let x = 1; if (c) { x = 2; } else { x = 3; } use(x); }
export function b3() { let x = 1; if (c) { x = 2; use(x); } else { x = 3; } }
export function b4() { let x = 1; if (c) { use(x); x = 2; } else { x = 3; use(x); } x = 4; }
export function b5() { let x = 1; if (c) { x = 2; return; } use(x); }
export function b6() { let x = 1; if (c) { x = 2; throw x; } x = 3; }
export function b7() { let x = 1; if (test(x)) { x = 2; } else if (test(x = 3)) { use(x); } else { x = 4; } }
export function b8() { let x = 1; if (c && (x = 2)) { use(x); } }
export function b9() { let x = 1; if (c || (x = 2)) { use(x); } else { use(x = 3); } }
export function b10() { let x = 1; if (c && test(x = 2) || test(x = 3)) { use(x); } }
export function b11() { let x = 1; if ((c || test(x = 2)) && test(x = 3)) { use(x); } else { return; } x = 5; }
export function b12() { let x = 1; if (!(c && (x = 2))) { use(x); } }
export function b13() { let x: number | undefined = 1; if ((x = use()) ?? c) { use(x); } }
export function b14() { return; let x = 1; x = 2; use(x); }
export function b15() { let x = 1; use(x); if (c) { return; x = 2; } use(x); }

export function d1() { let x = 1; x = c ? 2 : 3; use(x); }
export function d2() { let x = 1; x = c ? x : 3; use(x); }
export function d3() { let x = 1; use(c ? x = 2 : x); }
export function d4() { let x = 1; use(c ? x = 2 : x = 3); use(x); }
export function d5() { let x = 1; use(c && (x = 2)); use(x); x = 1; use(c && (x = 2)); }
export function d6() { let x = 1; use((x = 2) && c && x); }
export function d7(o?: { f(n: number): number; g: { h: number } }) { let x = 1; use(o?.f(x = 2)); use(x); x = 3; o?.f(x = 4); }
export function d8(o?: { f?: (n: number) => { g: number }; }) { let x = 1; use(o?.f?.(x = 2).g, x); }
export function d9() { let x: number | undefined = 1; x ??= 2; use(x); x ||= 3; x &&= 4; }
export function d10() { let x = 1; let y = 1; x = y = 2; use(x); y = x = 3; use(y); }
export function d11() { let x = 1; x = (x = 2, 3); use(x); }
export function d12() { let x = 1; x = use(x = 2); use(x); }
export function d13() { let x: number | undefined; x ??= (x = 2) || c ? 1 : 2; use(x); }

export function e1() { let { x, y = x } = { x: 1, y: 2 }; use(y); x = 1; }
export function e2() { let [x, y] = [1, 2]; use(x); [x, y] = [3, 4]; use(y); }
export function e3() { let x = 1, y = 2; ({ x, y } = { x: 1, y: 2 }); use(x); ({ x: y, ...x } = { x: 1, z: 1 } as never); }
export function e4() { let { a: { x }, ...rest } = { a: { x: 1 }, b: 2 }; use(x, rest); [x = 1, ...[rest]] = [2, { b: 1 }] as never; }
export function e5() { let x = 1; const { y = x = 2 } = { y: 1 } as { y?: number }; use(x, y); }
export function e6() { let x = 1; const { y = (x = 2) } = { y: 1 } as { y?: number }; x = 3; use(x, y); }
export function e7() { let x = 1; (x) = 2; use(x); (x as number) = 3; use(x); (x!) = 4; }
export function e8(p = 1, q = p = 2) { use(q); p = 3; use(p); }
export function e9() { let o = { x: 1 }; o.x = 2; o = { x: 2 }; use(o.x); o = { x: 3 }; o.x = 4; }

export function f1() { for (let i = 0; i < 9; i++) { use(1); } }
export function f2() { let x = 1; for (let i = 0; i < 9; i++) { x = i; } }
export function f3() { let x = 1; for (let i = 0; i < 9; i++) { use(x); x = i; } }
export function f4() { let x = 1; for (let i = 0; i < 9; i++) { x = i; use(x); x = 2; } }
export function f5() { let x = 1; for (;;) { x = 2; if (c) { break; } x = 3; } use(x); }
export function f6() { let x = 1; for (;;) { if (c) { x = 2; continue; } use(x); x = 3; break; } }
export function f7() { let x = 1; for (;; x = 2) { use(x); if (c) { x = 3; continue; } x = 4; } }
export function f8() { let x = 1; for (; test(x); x = use(x)) { x = 2; } }
export function f9() { let x = 1; for (x = 2; c;) { x = 3; } use(x); }
export function f10() { let i = 0; for (i = 1; i < 9; i++) { if (c) { i = 5; } } i = 3; }
export function f11() { let x = 1; while (c) { x = 2; } use(x); while (true) { x = 3; } }
export function f12() { let x = 1; while (test(x)) { x = 2; continue; } x = 3; while (test(x = 4)) { use(x); } }
export function f13() { let x = 1; while (true) { use(x); x = 2; if (c) { x = 3; break; } } }
export function f14() { let x = 1; do { x = 2; } while (test(x)); do { x = 3; if (c) { continue; } x = 4; } while (c); use(x); }
export function f15() { let x = 1; do { use(x); x = 2; } while (true); }
export function f16() { let x = 1; for (const v of list) { x = v; } use(x); for (const v of list) { use(x); x = v; } }
export function f17() { let x = 1; for (const v of list) { x = v; if (c) { x = 2; continue; } if (test()) { x = 3; break; } use(x); } }
export function f18() { let v = 1; for (v of list) { use(v); v = 2; } v = 3; }
export function f19() { let x = 1; for (const v of (x = 2, list)) { use(v, x); x = v; } }
export function f20() { let x = 1; for (const { v = x = 2 } of list as never as Array<{ v?: number }>) { use(v, x); } }
export function f21() { let x = 1; while (c && test(x = 2)) { use(x); x = 3; } }
export function f22() { let x = 1; while (c || test(x = 2)) { x = 3; } use(x); }
export function f23() { for (let i = 0, j = 1; i < 9; i += 1, j = i) { use(i); } }
export function f24() { let found = false; for (const v of list) { if (v === 1) { found = true; break; } } if (found) { found = false; } }
export function f25() { let x = 1; for (;;) { for (;;) { x = 2; break; } if (test(x)) { x = 3; continue; } x = 4; } }

export function g1(n: number) { let x = 1; switch (n) { case 1: x = 2; break; case 2: x = 3; } use(x); }
export function g2(n: number) { let x = 1; switch (n) { case 1: x = 2; break; default: x = 3; } use(x); }
export function g3(n: number) { let x = 1; switch (n) { case 1: x = 2; case 2: use(x); x = 3; case 3: x = 4; break; default: use(x); } }
export function g4(n: number) { let x = 1; switch (n) { default: x = 2; case 1: use(x); x = 3; break; case 2: x = 4; } }
export function g5(n: number) { let x = 1; switch (n) { default: case 1: x = 2; break; case 2: x = 4; use(x); } x = 5; use(x); }
export function g6(n: number) { let x = 1; switch (n) { case use(x = 2): use(x); x = 3; break; case use(x): x = 5; } }
export function g7(n: number) { let x = 1; switch (n) { default: x = 2; use(x); x = 3; break; } }
export function g8(n: number) { let x = 1; switch (n = 2) {} use(x); n = 3; }
export function g9(n: number) { let x = 1; for (;;) { switch (n) { case 1: x = 2; continue; case 2: use(x); x = 3; break; } x = 4; } }
export function g10(n: number) { let x = 1; switch (n) { case 1: x = 2; return; case 2: x = 3; return x; default: } x = 6; }
export function g11(n: number) { let x = 1; switch (n) { case 1: x = 2; break; default: case 2: use(x); x = 3; case 3: } }

export function h1() { let x = 1; try { x = 2; use(); } catch { use(x); } }
export function h2() { let x = 1; try { use(); x = 2; } catch { x = 3; } use(x); }
export function h3() { let x = 1; try { use(x); } catch { x = 3; } x = 4; }
export function h4() { let x = 1; try { use(); } finally { use(x); x = 2; } x = 3; }
export function h5() { let x = 1; try { use(); } catch { x = 2; return; } finally { x = 3; } use(x); }
export function h6() { let x = 1; try { return; } catch { x = 2; return; } finally { use(x); x = 4; } use(x); }
export function h7() { let x = 1; try { use(); } catch { x = 2; use(); x = 3; } finally { use(x); } }
export function h8() { let x = 1; try { throw 1; } catch (e) { x = 2; e = 3; } use(x); }
export function h9() { let x = 1; for (;;) { try { x = 2; continue; } catch { x = 3; break; } finally { x = 4; } } use(x); }
export function h10() { let x = 1; try { try { use(); } catch { x = 2; use(); } finally { x = 3; } } catch { use(x); } }
export function h11() { let x = 1; x = 5; try { const y = 1; } catch { use(x); } }
export function h12() { let x = 1; x = 5; try { use(); } catch { use(x); x = 6; } finally { if (c) { x = 7; use(x); x = 8; } } }
export function h13() { let x = 1; try { use(); } catch { x = 2; } finally { try { x = 3; } finally { x = 4; } } use(x); }
export function* h14() { let x = 1; try { yield x; x = 2; } finally { x = 3; } x = 4; yield x; x = 5; }
export function* h15() { let x = 1; try { use(); } catch { x = 2; yield 1; x = 3; } finally { use(x); } }
export async function h16() { let x = 1; x = await (async () => 2)(); use(x); x = await (async () => 2)(); }

let m1 = 1;
m1 = 2;
use(m1);
m1 = 3;
export let m2 = 1;
use(m2);
m2 = 2;
let m3 = 1;
use(m3);
m3 = 2;
export { m3 };
let m4 = 1;
export default m4;
m4 = 2;
namespace N { let q = 1; use(q); q = 2; export let r = 1; use(r); r = 3; }
export class C {
	f = () => { let x = 1; use(x); x = 2; };
	g = use(m1 = 2);
	static { let x = 1; use(x); x = 2; }
	[use(m1)] = 1;
	m(p: number) { use(p); p = 2; }
	set s(p: number) { use(p); p = 2; }
	constructor(p: number, public q = 2) { use(p, q); p = q = 2; }
}
export function k1() { function x() {} use(x); let y = 1; type T = typeof y; y = 2; let z: T = 1; use(z); z = 2; { let z = 1; use(z); z = 3; } }
export function k2() { let x = 1; { x = 2; } { use(x); } { x = 3; } }
export function k3(x: unknown): x is number { x = 1; return true; }
export const k4 = (x: number) => (x = 2, x);
export const k5 = (x: number) => use(x, x = 2);
export const o = { get v() { let x = 1; use(x); return x = 2; }, w: (() => { let x = 1; x = 2; return x; })() };
use(m1);
