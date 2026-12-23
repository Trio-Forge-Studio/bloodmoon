declare const n: number;
// ---
print(globalThis.nothing); // differs: the message or its place
type A = typeof globalThis.print; print(n);
type B = typeof globalThis.game; print(n); // differs: the message or its place
type C = globalThis.Nothing; print(n); // differs: the message or its place
globalThis = n;
undefined = n;
type D = intrinsic; print(n);
type E<S extends string> = intrinsic; print(n);
type F = Array<intrinsic>; print(n);
