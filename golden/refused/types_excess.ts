interface P { a: number; b?: { c: number } }
interface Q { k: "q"; q: number }
interface R { k: "r"; r: { s: number } }
declare const p: P;
declare const some: P | undefined;
declare let flag: boolean;
declare function take(p: P): void;
declare function takes(...p: P[]): void;
declare function gen<T extends P>(p: T): T;
// ---
const a1: P = { a: 1, b: { c: 1, d: 2 } }; // wording: the message
const a2: P[] = [{ a: 1, z: 2 }];
const a3: [P, P] = [{ a: 1 }, { a: 1, z: 1 }];
const a4: P = flag ? { a: 1, z: 1 } : p; // differs: the message or its place
const a5: P = some ?? { a: 1, z: 1 }; // differs: the message or its place
const a6: P = { ...p, z: 1 }; print(a6);
const a7: P = { ...p, b: { c: 1, d: 1 } }; // wording: the message
const a8: { [k: string]: P } = { x: { a: 1, z: 1 } };
const a9: P | Q = { a: 1, k: "q" };
const b1: Q | R = { k: "q", q: 1, r: { s: 1 } };
const b2: Q | R = { k: "r", r: { s: 1, t: 1 } }; // wording: the message
const b3: { a: number } | { b: string } = { a: 1, b: 2 }; // differs: the message or its place
const b4: { a: number } | { b: string } = { a: 1, b: "x" }; print(b4);
const b5: P = ({ a: 1, z: 1 });
const b6: P = { a: 1, z: 1 } as P; print(b6);
take({ a: 1, z: 1 });
take({ a: 1, b: { c: 1, d: 1 } }); // wording: the message
takes({ a: 1 }, { a: 1, z: 1 });
print(gen({ a: 1, z: 1 }).z);
print(gen({ a: 1, b: { c: 1, d: 1 } }));
function f1(): P { return { a: 1, z: 1 }; } print(f1());
const f2 = (): P => ({ a: 1, z: 1 }); print(f2());
const f3: () => P = () => ({ a: 1, z: 1 }); print(f3());
const f4: () => P[] = () => [{ a: 1, z: 1 }]; print(f4());
let c1: P; c1 = { a: 1, z: 1 }; print(c1);
let c2 = p; c2 = { a: 1, b: { c: 1, d: 1 } }; print(c2); // wording: the message
const c3: P = { a: 1, ["z"]: 1 };
const c4: P = { a: 1, z() {} };
const c5: object = { a: 1, z: 1 }; print(c5);
const c6: {} = { a: 1 }; print(c6);
const c7: unknown = { a: 1 }; print(c7);
const c8: P | string = { a: 1, z: 1 };
const c9: P | undefined = { a: 1, z: 1 };
const d1: P & { x: number } = { a: 1, x: 1 }; print(d1);
const d2: P & { x: number } = { a: 1, x: 1, z: 1 }; // wording: the message
const d3: P & { b: { e: number } } = { a: 1, b: { c: 1, e: 1 } }; print(d3);
const d4: P & { b: { e: number } } = { a: 1, b: { c: 1, e: 1, f: 1 } }; // wording: the message
const d5: ReadonlyArray<P> = [p, { a: 1, z: 1 }];
const d6: { x: P[] } = { x: [{ a: 1, z: 1 }] };
const d7 = { a: 1, z: 1 }; const d8: P = d7; print(d8);
const d9: P = { a: 1, b: flag ? { c: 1 } : { c: 1, d: 1 } }; // differs: the message or its place
const e1: P = flag && some ? some : { a: 1, z: 1 }; // differs: the message or its place
for (const e2 of new Array<P>()) take({ ...e2, z: 1 } as never);
const e3: Array<Q | R> = [{ k: "q", q: 1, z: 1 }];
const e4: { [k: number]: number } = { 1: 1, a: 1 }; // wording: the message
const e5: { v: P | number } = { v: { a: 1, z: 1 } };
const e6: { v: P | { w: number } } = { v: { a: 1, z: 1 } }; // wording: the message
const e7: { v: P | { w: number } } = { v: { a: 1, w: 1 } }; print(e7);
const e8: P = { a: 1, b: undefined }; print(e8);
