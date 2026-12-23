interface P { a: number; b?: string }
interface Q { c: string }
declare const p: P;
declare const mp: P | undefined;
declare const pq: P | Q;
declare const u: unknown;
declare const s: string;
declare const n: number;
declare const f: false | P;
class C { x = 1; m() {} }
declare const c: C;
// ---
{ const o = { ...u }; } // differs: the message or its place
{ const o = { ...s }; } // differs: the message or its place
{ const o = { ...n }; } // differs: the message or its place
{ const o = { ...undefined }; } // differs: the message or its place
{ const o = { ...f }; const x: number = o.a; } // differs: the message or its place
{ const o = { ...mp }; const x: number = o.a; } // differs: the message or its place
{ const o = { ...mp }; const x: number | undefined = o.a; }
{ const o = { a: 1, ...p }; }
{ const o = { a: 1, ...mp }; const x: number = o.a; }
{ const o = { b: 1, ...p }; const x: number = o.b; } // differs: the message or its place
{ const o = { b: 1, ...p }; const x: number | string = o.b; }
{ const o = { ...p, a: "x" }; const x: string = o.a; }
{ const o = { ...pq }; o.a; } // differs: the message or its place
{ const o = { ...pq }; const x: P | Q = o; }
{ const o = { a: 1, a: 2 }; } // differs: the message or its place
{ const o = { a: 1, ...mp, a: 2 }; } // differs: the message or its place
{ const o = { ...p, ...{ c: 1 } }; const x: { a: number; c: number } = o; }
{ function g<T extends object>(t: T) { const o = { ...t }; const x: T = o; } }
{ function g<T extends object>(t: T) { const o = { ...t, z: 1 }; const x: T = o; const y: number = o.z; } }
{ function g<T extends string>(t: T) { const o = { ...t }; } } // differs: the message or its place
{ const o = { ...c }; o.x; o.m; } // differs: the message or its place
