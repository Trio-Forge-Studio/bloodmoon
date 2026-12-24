declare const n: number;
// ---
print(globalThis.nothing);
type A = typeof globalThis.print; print(n);
type B = typeof globalThis.game; print(n);
type C = globalThis.Nothing; print(n);
globalThis = n;
undefined = n;
type D = intrinsic; print(n);
type E<S extends string> = intrinsic; print(n);
type F = Array<intrinsic>; print(n);
