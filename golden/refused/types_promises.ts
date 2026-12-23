declare const pn: Promise<number>;
declare const n: number;
declare const e: unknown;
// ---
{ async function b8(): Promise<number> { return Promise.resolve(n); } }
{ async function g2() { return await g2(); } }
{ async function f(k: number) { if (k > 1) await f(k - 1); } }
{ const a: Promise<string> = pn.then(x => `${x}`); }
{ const a: Promise<number> = Promise.resolve(1); }
{ const a: Promise<void> = Promise.resolve(); }
{ Promise.retry((x: number) => pn, 3, 1); }
{ const a: unknown = 1; if (Promise.is(a)) a.then(() => {}); }
{ const f = async () => { return { a: 1 }; }; f().then(x => x.a + 1); }
{ const o = { async f() { return this.n; }, n: 1 }; const a: Promise<number> = o.f(); }
{ const [ok, value] = pn.await(); if (ok) { const x: number = value; } }
{ const [ok, value] = pn.await(); const x: number = value; } // differs: the message or its place
{ const [ok, value] = pn.await(); if (!ok) { const x: number = value; } } // differs: the message or its place
{ const [status, value] = pn.awaitStatus(); const s: Promise.Status = status; }
{ const [status, value] = pn.awaitStatus(); const s: number = status; } // differs: the message or its place
{ const [status] = pn.awaitStatus(); if (status === Promise.Status.Resolved) print(1); }
{ const s: Promise.Status = "Started"; }
{ const s: Promise.Status = "Other"; } // differs: the message or its place
{ const s: Promise.Status = pn.getStatus(); }
{ const x = new Promise.Error({ kind: "TimedOut" }); const k: Promise.Error.Kind | undefined = x.kind; }
{ const x = new Promise.Error({ kind: "Other" }); } // differs: the message or its place
{ const x: Promise.Error = new Promise.Error(); print(x.error, x.getErrorChain().size()); }
{ if (Promise.Error.is(e)) print(e.createdTrace); }
{ if (Promise.Error.isKind(e, Promise.Error.Kind.TimedOut)) print(e.kind); }
{ if (Promise.Error.isKind(e, "Nope")) print(e.kind); } // wording: the message
{ const a: Promise<string> = pn.andThenCall((x: number, y: string) => y, 1, "a"); }
{ const a: Promise<number> = pn.andThenCall((x: number, y: string) => y, 1, "a"); } // differs: the message or its place
{ pn.andThenCall((x: number, y: string) => y, 1, 2); } // differs: the message or its place
{ const a: Promise<string> = pn.andThenReturn("a"); }
{ const a: Promise<Promise.Status[]> = Promise.allSettled([pn, pn]); }
{ const a: Promise<number> = Promise.race([pn, pn]); }
{ const a: Promise<number[]> = Promise.some([pn, pn], 1); }
{ const a: Promise<string> = Promise.race([pn, pn]); } // differs: the message or its place
{ const a: Promise<string[]> = Promise.each([1, pn], (v, i) => `${v}${i}`); }
{ const a: Promise<number> = new Promise<number>((resolve) => resolve(1)); }
{ const a = new Promise<number>((resolve) => resolve("a")); }
{ const a: Promise<number> = Promise.try(() => 1); }
{ const a: Promise<number> = Promise.defer<number>((resolve) => resolve(1)); }
{ const f = (this: void) => 1; }
{ const f = (this: number, x: number) => x; }
{ const f: (this: number) => number = () => 1; }
{ function f(x: number, this: void) {} }
{ function f(this: void, x: number) {} }
{ const o = { m(x: number, this: void) {} }; }
{ const both = pn.await(); const x: boolean = both[0]; }
{ const both = pn.await(); const x: number = both[0]; } // differs: the message or its place
{ const x: [number, string] | [string, number] = [1, "a"] as [number, string] | [string, number]; const y: string | number = x[1]; }
{ const x = [1, "a"] as [number, string] | [string]; x[1]; }
{ const x = [1, "a"] as [number, string] | [string]; const y: string = x[1]; } // differs: the message or its place
{ const x = [1, "a"] as [number, string] | [string]; const y: string | undefined = x[1]; }
{ const x = [1, "a"] as [number, string] | [string]; x[2]; }
