export {};
// ---
declare const o: { a: 1 }; declare const s: string; const { [s]: y } = o;
declare const o: { a: 1 }; declare const s: string; let y; ({ [s]: y } = o);
declare const o: { a: 1 }; declare const s: string; o[s];
declare const o: { a: 1 }; o[true];
declare const o: { a: 1 }; declare const b: boolean; o[b];
declare const o: { a: 1 }; declare const b: boolean | "a"; o[b];
declare const o: { a: 1 }; declare const b: undefined; o[b];
declare const o: { a: 1 }; declare const b: "a" | undefined; o[b];
declare const o: { a: 1 }; o[{}];
declare const o: number[]; o[{}];
declare const o: number[]; o[undefined];
declare const o: number[]; declare const b: unknown; o[b];
