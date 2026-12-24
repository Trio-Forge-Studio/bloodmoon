declare const D: () => (target: unknown) => void;
declare const on: <T>(e: T) => T;
// ---
export @D() function f() {}
export @D() const x = 1;
@D() export @D() class E {}
@D() export function g() {}
export @D();
export type A = Array<<T>(x: T) => void, 1>;
export type B = Array<<<T>() => T>() => 1>; // differs: TypeScript sees `<<` and `<`, which start no type
export const c = on<<T>(x: T) => T;
export const d = 1 <<T>2;
export const e = <<T>(x: T) => T>on;
export const f = on<<T>(x: T) => T>((x) => 1);
