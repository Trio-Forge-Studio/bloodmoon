// Files that end in the middle of something, as they do while someone types.
export {};
// ---
interface I { [k: n // differs: as TypeScript 7.1 judges it
interface I { [k: number // differs: as TypeScript 7.1 judges it
class A { [k: string // differs: as TypeScript 7.1 judges it
type T = { [k: 0 // differs: as TypeScript 7.1 judges it
const b = (x: TemplateStringsArray) => 1; const a = b`
const a = 1; const b = (x: TemplateStringsArray, y: number) => 1; const c = b`x${a}
const a = 1; const b = (x: TemplateStringsArray, y: number) => 1; const c = b`x${
@f((a) => { const e = 1; })
@f('x)⏎function f(k) { return () => { const e = k ?? []; }; }
