// What a loop declares, and the keys it goes over.
// ---
export {}; declare const o: { [x: number]: 1 }; declare const m: any; for (let i in o) { const a: "" = o[i]; (() => o[i]); const q = m; o[i] = 1; } for (const j in o) { o[j]; } for (const k in [1]) { [1, 2][k]; const f = function () { return [1][k]; }; } let z: string; for (z in o) { o[z]; } for (var w in o) { o[w]; { let x = o[w]; } }
export {}; declare const o: { [x: number]: 1; a: 2 }; declare const p: { [x: number]: 1; [y: string]: 1 }; for (let i in o) { o[i]; } for (let i in p) { o[i]; } for (let i in o) { p[i]; const r = { [i]: 1 }; }
export {}; for (let let of [1]) {} for (const let in {}) {} for (let [let] of [[1]]) {} for (let let, a of [1]) {} for (let let = 1 of [1]) {}
declare const x: any[]; for (await using of x); export {};
declare const x: any[]; for (using of x); export {};
declare const x: any[]; for (await using of of x); for (await using a of x); export {};
declare const x: any[]; for await (await using of x); for await (using of x); export {};
export {}; class C { #f = 1; m(v: object) { for (#f in v) {} for (const a in #f in v) {} return #f in v; } }
