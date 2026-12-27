// Index signatures by symbol, and the members beside them that a symbol names: one `unique symbol`, one of
// several, or one that may be text too.
declare const u: unique symbol; declare const w: unique symbol; declare const s: symbol; declare const n: number; declare const a: string;
declare const uw: typeof u | typeof w; declare const su: symbol | string; declare const sn: symbol | number; declare const ul: typeof u | "p"; declare const uo: typeof u | undefined;
// ---
class C { [k: symbol]: () => number; [u]() { return 1; } } const x: string = new C()[u](); const y: string = new C()[w]();
class C { [k: symbol]: number; [u]() {} }
class C { [k: symbol]: number; [s] = 1; [u] = 2; b = "b"; [a] = "c"; } const x: boolean = new C()[a];
class C { static [k: symbol]: () => number; static [u]() { return 1; } } const x: string = C[w]();
class C { static [k: symbol]: number; static [u] = "a"; }
class C { static [k: symbol]: number; static [s] = "a"; }
class C { static [k: symbol]: number; [u] = "a"; }
class C { [k: symbol]: number; static [u] = "a"; static [s] = "a"; }
class C { [k: symbol]: number; [k: string]: string; [u] = "a"; b = 1; }
class C { [k: symbol | string]: number; [u] = "a"; b = "b"; }
class C { [k: symbol]: number; [k: symbol]: string; }
class C { [k: symbol]: number; [u]?: number; }
class C { [k: symbol]: (...args: never[]) => unknown; *[Symbol.iterator]() { yield 1; } async [u]() { return 1; } }
interface C { [k: symbol]: number; [u](): void; }
interface C { [k: symbol]: () => void; [u](): void; [w]?(): void; }
class C { [k: symbol]: number; } class D extends C { [s] = "a"; }
class C { [k: symbol]: number; [uw] = 1; } const x: string = new C()[uw];
class C { [k: symbol]: number; [uw] = "a"; }
class C { [k: symbol]: number; [uw]() { return 1; } }
class C { [k: symbol]: number; [su] = "a"; [sn] = "a"; [ul] = "a"; }
class C { [k: string]: number; [uw] = "a"; [su] = "a"; }
class C { [k: symbol]: number; [uo] = 1; }
class C { static [k: symbol]: number; static [uw] = "a"; }
class C { [uw] = 1; } const x: string = new C()[uw]; const y: string = new C()[a];
class C { [uw]() { return 1; } [w] = "a"; b = true; } const x: boolean = new C()[s];
class C { [su] = 1; [w] = "a"; b = true; } const x: string = new C()[a];
class C { [ul] = 1; } const x: string = new C()[a];
class C { [sn] = 1; } const x: string = new C()[n]; const y: string = new C()[a];
class C { static [uw] = 1; } const x: string = C[uw];
interface C { [uw]: number; } declare const c: C; const x: string = c[uw]; const y: string = c[a];
interface C { [su]: number; } declare const c: C; const x: string = c[a];
type C = { [uw]: number; }; declare const c: C; const x: string = c[s];
interface C { [uo]: number; }
class C { [uw] = 1; } const c: { [k: symbol]: number } = new C(); const d: { [k: symbol]: string } = new C();
