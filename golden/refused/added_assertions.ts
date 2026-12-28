export {};
declare function give(cb: (this: any) => void): void; declare const s: string | number;
// ---
give(function () { this.sure(1); });
const check = (v: unknown): asserts v is string => {}; check(s); print(s);
const check = () => {}; check.text = (v: unknown): asserts v is string => {}; check.text(s); const n: number = s; // differs: as TypeScript 7.1 judges it
declare const sure: (v: unknown) => asserts v; const check = () => {}; check.sure = sure; check.sure(s);
function f(v: string | number) { const check = () => {}; check.text = (x: unknown): asserts x is string => {}; check.text(v); print(v); }
const check: { (): void; text?: (v: unknown) => asserts v } = () => {}; check.text!(s);
