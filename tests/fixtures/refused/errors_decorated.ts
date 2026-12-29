// Decorators where none can be, and names in brackets beside them.
// ---
export {}; function dec(...a: unknown[]): any { return a; } class C { @dec get x() { return 1; } @dec set x(v) {} @dec static get x() { return 1; } @dec get y() { return 1; } @dec private get #z() { return 1; } @dec #w = 1; @dec #m() {} @dec accessor q = 1; }
export {}; function dec(...a: unknown[]): any { return a; } @dec class C { static #x = 1; #y = 2; } abstract class D { @dec abstract get x(): number; @dec abstract y: number; @dec abstract z(): void; @dec abstract accessor w: number; }
export {}; class C { @((t, c) => {}) accessor x = 1; @((t) => {}) get y() { return 1; } @((t: number) => {}) get z() { return 1; } @(() => {}) set z(v: number) {} @nope get w() { return 1; } }
export {}; function dec(...a: unknown[]): any { return a; } const D = class { @dec [dec()] = 1; @dec get x() { return 1; } @dec m() {} @dec n(): void; n() {} }; class E { @dec [dec(1) + ""] = 1; }
export {}; function p(t: object, k: string | undefined, i: 0) {} class C { m(this: C, @p a: number, @p b: number) {} }
export {}; let s = "a"; function test(x: string) { class C { [s + x] = 2; static [s] = 1; } }
