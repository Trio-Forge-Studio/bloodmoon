declare const pn: Promise<number>;
declare const n: number;
// ---
{ async function a1<T>(x: Promise<T>): Promise<T> { return await x; } } // differs: the message or its place
{ async function a2<T>(x: Promise<T>): Promise<T> { const y = await x; return y; } } // differs: the message or its place
{ async function a3<T>(x: T) { const y: T = await x; } } // differs: the message or its place
{ async function a4<T>(x: Promise<T>) { const y: T = await x; } } // differs: the message or its place
{ async function a5<T extends string>(x: Promise<T>) { const y: T = await x; } }
{ async function a6<T extends { a: number }>(x: Promise<T>) { return (await x).a; } }
{ async function b1(): number { return 1; } }
{ async function b2(): Promise<number> { return pn; } }
{ async function b3(): Promise<number> { return "a"; } } // differs: the message or its place
{ async function b4(): Promise<number> { } }
{ async function b5(): Promise<void> { } }
{ async function b6(): Promise<number | undefined> { } }
{ async function b7(): Promise<number> { if (n > 1) return 1; } }
{ async function b9(): Promise<void> { return; } }
{ async function b10(): Promise<"a" | "b"> { return "a"; } }
{ const c1: number = pn; } // differs: the message or its place
{ const c2: () => Promise<"a"> = async () => "a"; }
{ const c3: () => void = async () => {}; }
{ const c4: () => Promise<void> = async () => { return 1; }; } // differs: the message or its place
{ const c5: () => Promise<number> = () => 1; } // differs: the message or its place
{ async function d1() { const x: string = await pn; } } // differs: the message or its place
{ async function d2() { const x: number = await n; } }
{ async function d3() { const x: number = await await pn; } }
{ async function d4() { if (pn) print(1); } }
{ async function d5() { if (await pn > 1) print(1); } }
{ async function d6(p: Promise<number> | string) { const x: number | string = await p; } }
{ async function d7(p?: Promise<number>) { const x: number = await p; } } // differs: the message or its place
{ async function d8() { const x: { a: "x" } = await { a: "x" }; } }
{ const e1 = async () => n; const e2: Promise<number> = e1(); }
{ const e3 = async () => pn; const e4: Promise<number> = e3(); }
{ const e5 = async () => { throw "a"; }; const e6: Promise<never> = e5(); }
{ const e7 = async () => {}; const e8: Promise<void> = e7(); }
{ const e9 = async () => {}; const e10: Promise<undefined> = e9(); } // differs: the message or its place
{ async function g1(): Promise<never> { return g1(); } }
{ async function g3(x: number) { if (x > 1) return "a"; return 1; }  }
{ const h1: PromiseLike<number> = pn; }
{ type P2 = Promise<number>; async function h2(): P2 { return 1; } }
{ async function h3(): Promise<any> { } }
{ async function h4(): Promise<Promise<number>> { return 1; } }
{ async function h5(): any { } }
{ function f1() { const await = 1; return await; } }
{ async function f2() { const await = 1; } } // differs: the message or its place
{ async function f3() { const x = async (y = await pn) => y; } } // differs: the message or its place
{ async function f4() { const x = (y = await pn) => y; } } // differs: the message or its place
{ const k1 = async (x: string): Promise<string> => x; }
{ async function k4(): Promise<{ a: "x" | "y"; b: (n: number) => number }> { return { a: "x", b: v => v }; } }
{ const k5: Promise<void> = (async () => { return pn; })(); } // differs: the message or its place
{ const await = 1; } // differs: the message or its place
{ async function g3(x: number) { if (x > 1) return "a"; return 1; } const g4: Promise<string | number> = g3(1); }
{ async function g3(x: number) { if (x > 1) return "a"; return 1; } const g5: Promise<string> = g3(1); } // differs: the message or its place
{ interface W { m(): Promise<number>; f: (x: number) => Promise<string> } const k2: W = { async m() { return 1; }, f: async x => `${x}` }; }
{ interface W { m(): Promise<number>; f: (x: number) => Promise<string> } const k3: W = { async m() { return "a"; }, f: async x => "a" }; } // differs: the message or its place
{ function f() { await pn; } } // differs: the message or its place
{ pn.then(x => x + 1).then(x => x.size()); } // differs: the message or its place
{ const a: Promise<number> = pn.then(x => `${x}`); } // differs: the message or its place
{ const a: Promise<number> = pn.then(x => pn, () => "a"); } // differs: the message or its place
{ const a: Promise<number | string> = pn.catch(e => "a"); }
{ const a: Promise<number> = pn.finally(() => {}); } // differs: the message or its place
{ const a: Promise<string> = Promise.resolve(1); } // differs: the message or its place
{ const a: Promise<number> = Promise.reject("a"); } // differs: the message or its place
{ const a: Promise<number> = Promise.race([pn, pn]); }
{ const a: Promise<number[]> = Promise.some([pn, pn], 1); }
{ const a: Promise<string[]> = Promise.each([1, 2], x => `${x}`); }
{ const a: Promise<number> = Promise.try(() => 1); }
{ const a = Promise.delay(1).andThenReturn("x"); const b: Promise<string> = a; }
{ pn.cancel(); pn.expect() + 1; }
{ if (pn.getStatus() === "Started") print(1); }
{ if (pn.getStatus() === "Startd") print(1); } // wording: the message
{ const a = Promise.Status.Started; const b: "Started" = a; }
{ const f = Promise.promisify((x: number) => `${x}`); f("a"); } // differs: the message or its place
{ if (Promise.is(n)) print(1); }
