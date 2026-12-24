declare const b: boolean; declare const p: { z: number; y: string };
// ---
const x = { q: 1, ...(b ? { a: 1 } : { c: 2 }) }; x.a;
const x = { ...(b ? { a: 1 } : {}) }; x.a + 1;
const x: { a: number } = { ...(b ? { a: 1 } : {}) };
const x: never = { a: 1, ...(b ? { a: "a" } : {}), z: 1 };
const x: never = { q: 1, z: "a", ...p, k: 1 };
const x: never = { y: 1, ...{ x: 2 }, w: 3, ...{ v: 4 }, u: 5 };
function f<T>(x: T): { [K in keyof T]: number } { return {}; } // differs: the mapped type shows as `{}`, so the two look the same
function f<T extends string>(x: T): `b${T}` { return `a${x}`; }
