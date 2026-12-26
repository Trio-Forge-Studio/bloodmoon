// `void & {}` is a type of its own, and `-?` takes `void` away.
interface Marked { readonly __m: 1 }
declare const none: void;
declare function kept<T>(x: T | undefined): NonNullable<T>;
// ---
declare const a: NonNullable<void>; const b: 1 = a;
declare const a: void & Marked; const b: 1 = a;
declare const a: Marked & void; const b: 2 = a.__m; const c: undefined = a;
declare const a: NonNullable<void | "a">; const b: 1 = a;
declare const a: void & undefined; const b: 1 = a;
declare const a: void & undefined & {}; const b: 1 = a;
declare const a: void & {} & Marked; const b: 1 = a;
declare const a: void & null; const b: 1 = a;
declare const a: void & string; const b: 1 = a;
declare const a: void & object; const b: 1 = a;
declare const a: undefined & Marked; const b: 1 = a;
declare const a: NonNullable<void>; const b: void = a; const c: {} = a; const d: undefined = a;
const a = kept<void>(none); const b: 1 = a;
const a: Marked & void = none;
declare const a: Required<{ a?: void; b?: void | 1; c?: void | undefined }>; const b: 1 = a.a; const c: 2 = a.b; const d: 1 = a.c;
declare const a: Partial<{ a: void }>; const b: 1 = a.a;
declare const a: Required<[void?, (void | 1)?]>; const b: 1 = a[0]; const c: 2 = a[1];
function f<T extends { a?: void }>(a: Required<T>["a"]) { const b: 1 = a; }
declare const a: void | string; const b: 1 = a!; if (a) { const c: 1 = a; }
