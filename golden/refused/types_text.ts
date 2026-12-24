// Text of a pattern is no object, and properties that may be left out agree.
export {};
interface Corner { topLeft?: number }
declare const t: `a${string}`, up: Uppercase<string>;
declare const u: `${number}` | Corner, v: `a${string}` | { a: 1 } | Uppercase<string>;
declare const w: `${number}` | `${number}px` | number | Corner | undefined;
interface Loose { x?: number | undefined; y?: number; z?: string }
// ---
const a: object = t; print(a);
const a: object = up; print(a);
const a: { a: 1 } = t; print(a);
const a: { size: unknown } = t, b: {} = t; print(a, b);
function f<T extends `a${string}`>(y: T) { const q: object = y; print(q); } print(f);
if (typeIs(u, "table")) { const q: 1 = u; } else { const q: 1 = u; }
if (typeIs(v, "table")) { const q: 1 = v; } else { const q: 1 = v; }
if (!typeIs(w, "table")) { const q: 1 = w; } else { const q: 1 = w; }
if ("a" in v) print(v.a);
interface I extends Loose, Same {} type Same = { [K in "x" | "y"]?: number } & { w: 1 }; print({} as I);
interface I extends Loose, Same {} type Same = { z?: string | number }; print({} as I);
interface I extends Loose, Same {} type Same = { z: string | undefined }; print({} as I);
interface I extends Loose, Same {} interface Same { readonly z?: string } print({} as I);
const a: 1 = up, b: "A" = up, c: { a: 1 } = up, d: Lowercase<string> = up, e: Lowercase<string> = t; print(a, b, c, d, e);
declare const lo: Uppercase<`a${string}`>; const a: object = lo, b: number = lo, c: boolean | number = up; print(a, b, c); // wording: the text with its cases taken off
