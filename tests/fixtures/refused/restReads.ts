// Items of a LuaTuple past its fixed ones, and optional ones.
export {};
declare const rest: LuaTuple<[false, ...undefined[]]>;
declare const some: LuaTuple<[string, number?]>;
declare const both: LuaTuple<[true, ...string[]] | [false, ...number[]]>;
// ---
const x: 5 = rest[0];
const x: 5 = rest[1];
const x: 5 = rest[4];
const x: 5 = some[0];
const x: 5 = some[1];
const x: 5 = some[2];
const x: 5 = both[0];
const x: 5 = both[1];
if (both[0]) { const x: 5 = both[1]; }
