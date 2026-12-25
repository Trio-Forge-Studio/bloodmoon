// Literals that stand beside each other are widened together, at each name in them.
export {};
type S1 = { input: { a: number } };
type S2 = { input: { b: number } };
type S3 = { input: { c: number } };
type S4 = { input: { d: number } };
type S5 = { input: { e: number } };
type S6 = { input: { f: number } };
type S7 = { input: { g: number } };
type S8 = { input: { h: number } };
type S9 = { input: { i: number } };
type S10 = { input: { j: number } };
type S11 = { input: { k?: string[] } };
type Base = { type: string; settings: S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | S11 };
type Action = Base & { type: '1'; settings: S1 } | Base & { type: '2'; settings: S2 } | Base & { type: '3'; settings: S3 } | Base & { type: '4'; settings: S4 } | Base & { type: '5'; settings: S5 } | Base & { type: '6'; settings: S6 } | Base & { type: '7'; settings: S7 } | Base & { type: '8'; settings: S8 } | Base & { type: '9'; settings: S9 } | Base & { type: '10'; settings: S10 } | Base & { type: '11'; settings: S11 };
declare function read<T>(arg: T): void;
declare function made<T>(arg: T): T;
declare const step: Action; declare const yes: boolean;
// ---
read({ ...step, settings: { ...step.settings, input: { ...step.settings.input, k: ["5"] } } });
const x = [{ a: { b: 1 } }, { a: { c: 2, d: { e: 1 } } }, { a: { d: { f: "" } } }]; const n: never = x;
const x = yes ? { a: { b: 1 }, z: 1 } : { a: yes ? { c: [{ g: 1 }, { h: 1 }] } : { c: [] } }; const n: never = x;
const x = [{ a: { b: 1, ...step } }, { a: { c: 2 } }]; const n: number = x[0].a.b; const m: number = x[1].a.settings;
const x = [{ a: {} }, { a: { c: 2 } }, {}]; const n: never = x; const m: string = x[2].a!.c;
const x = made([{ a: 1, b: { c: 1 } }, { a: "", b: { d: 1 } }]); const n: never = x; x[0].b.d; x[0].b.e;
let x = yes ? { a: { b: 1 } } : { a: { c: { d: 1 } } }; x = { a: { b: 1 } }; x = { a: { c: { d: 1 } } }; x = { a: { c: { e: 1 } } };
