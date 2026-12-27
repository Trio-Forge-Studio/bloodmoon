export {};
declare const a: number | undefined, b: number | undefined, c: number | undefined, d: number | undefined;
declare function use(...given: unknown[]): void; let x: unknown;
// ---
use(a || b ?? c);
use(a && b ?? c);
use(a ?? b || c);
use(a ?? b && c);
x = a ?? b || c;
use(a ?? b ?? c || d);
use(a ?? b || c ?? d);
use(a && b ?? c && d);
use(a ?? b && c || d);
use(d || a ?? b);
x = d === (a ?? b && c);
if (a ?? b || c) use(1);
