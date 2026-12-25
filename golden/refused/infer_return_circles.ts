// Return types that are written and lead back to their own function: those that need what the
// function returns are refused, those that only name it are not.
// ---
type R = ReturnType<typeof f>; function f(a: number): R { return a; } export const r = f(1);
type R = typeof v; const v = f(); function f(): R { return 1 as never; }
type R = ReturnType<I["m"]>; interface I { m(): R } export declare const r: R;
type R = ReturnType<typeof f>; function f(): R | undefined { return undefined; } export const r = f();
type R = ReturnType<typeof f>; type S = R; function f(): S { return 1; } export const r = f();
class C { m(): R { return 1; } } type R = ReturnType<C["m"]>; export declare const r: R;
type R = ReturnType<typeof f>; const f = (): R => 1; export const r = f();
type R = typeof f; function f(): R { return f; } const r: never = f(); type S = typeof g | undefined; function g(): S { return g; } const s: never = g();
type R = Parameters<typeof f>; function f(a: number, b?: string): R { return [a, b]; } const r: never = f(1);
type R = { a: ReturnType<typeof f> }; function f(): R { return undefined!; } const r: never = f().a.a; type S = ReturnType<typeof g>; function g(): { v: S } { return undefined!; } const s: never = g().v.v;
type R = ReturnType<typeof f>[]; function f(): R { return []; } const r: number = f(); const q: number = f()[0][0][0].size();
type R = ReturnType<typeof f>; function f() { return { me(): R { return undefined!; }, n: 1 }; } const r: never = f().me().me().n; class C { me(): S { return this; } n = 1 } type S = InstanceType<typeof C>; const s: never = new C().me().n;
type R = keyof typeof o; const o = { a: (): R => "b", b: (): R => "a" }; const r: never = o.a(); interface I { m(): S } type S = I["m"]; declare const i: I; const s: never = i.m()()();
