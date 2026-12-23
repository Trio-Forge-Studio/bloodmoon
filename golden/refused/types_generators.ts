declare function sent(): Generator<number, string, number>;
declare function free(): Generator<number, string, unknown>;
declare function cond(): boolean;
interface Node { value: number; left?: Node }
// ---
{ function* f() { yield 1; } const x: Generator<number, void, unknown> = f(); }
{ function* f() { yield 1; } const x: Generator<1, void, unknown> = f(); } // differs: the message or its place
{ function* f() { yield 1; yield 2; } const x: Generator<1 | 2, void, unknown> = f(); }
{ function* f() { yield 1; yield "a"; } const x: Generator<number, void, unknown> = f(); } // differs: the message or its place
{ function* f() { } const x: Generator<never, void, unknown> = f(); }
{ function* f() { return 1; } const x: Generator<never, number, unknown> = f(); }
{ function* f() { return 1; } const x: Generator<never, void, unknown> = f(); } // differs: the message or its place
{ function* f() { if (cond()) return 1; } const x: Generator<never, number, unknown> = f(); } // differs: the message or its place
{ function* f() { if (cond()) return 1; } const x: Generator<never, number | undefined, unknown> = f(); }
{ function* f() { while (true) yield 1; } const x: Generator<number, never, unknown> = f(); } // differs: the message or its place
{ const f = function* () { while (true) yield 1; }; const x: Generator<number, never, unknown> = f(); }
{ function* f() { yield true; } const x: Generator<boolean> = f(); }
{ function* f() { yield true; } const x: Generator<true> = f(); } // differs: the message or its place
{ function* f() { yield; } const x: Generator<undefined> = f(); }
{ function* f() { yield { a: 1 }; } const x: Generator<{ a: number }> = f(); }
{ function* f() { yield { a: 1 }; } const x: Generator<{ a: string }> = f(); } // differs: the message or its place
{ function* f() { const x: string = yield 1; return x; } f().next("a"); }
{ function* f() { const x: string = yield 1; return x; } f().next(1); } // wording: the message
{ function* f() { const x: string = yield 1; return x; } f().next(); }
{ function* f() { const x: string = yield 1; const y: number = yield 1; return x; } const t: Generator<number, string, never> = f(); }
{ function* f() { const x = yield 1; return x; } } // differs: the message or its place
{ function* f() { let x: number; x = yield 1; return x; } }
{ function* f() { print(`${yield 1}`); } } // differs: the message or its place
{ function* f() { return (yield 1) + 1; } } // differs: the message or its place
{ function* f() { return yield 1; } } // differs: the message or its place
{ function* f() { yield yield 1; } } // differs: the message or its place
{ function* f() { (yield 1); void (yield 2); } }
{ function* f() { for (yield 1; cond(); yield 2) {} } }
{ function* f() { if (yield 1) print(1); } } // differs: the message or its place
{ function* f() { const [a] = [yield 1]; return a; } } // differs: the message or its place
{ function* f(): void { yield 1; } }
{ function* f(): number { yield 1; } }
{ function* f(): any { const x = yield 1; return x; } }
{ function* f(): unknown { yield 1; return 2; } }
{ function* f(): Iterable<number> { yield 1; } }
{ function* f(): Iterable<number> { yield "a"; } }
{ function* f(): Iterable<number> { yield 1; return 1; } } // differs: the message or its place
{ function* f(): Iterable<number> { const x: undefined = yield 1; } }
{ function* f(): Iterable<number> { const x: string = yield 1; } } // differs: the message or its place
{ function* f(): IterableIterator<number> { yield 1; } }
{ function* f(): IterableIterator<number> { yield "a"; } }
{ function* f(): Iterator<number> { yield 1; } }
{ function* f(): Iterator<number, string> { yield 1; return "a"; } }
{ function* f(): Iterator<number, string> { yield 1; return 1; } } // differs: the message or its place
{ function* f(): Iterator<number, string> { yield 1; } }
{ function* f(): Generator<number, string> { yield 1; } }
{ function* f(): Generator<number, string> { if (cond()) return "a"; } }
{ function* f(): Generator<number, string | undefined> { if (cond()) return "a"; } }
{ function* f(): Generator<number, string> { yield 1; return "a"; } }
{ function* f(): Generator<number, string> { yield 1; return 1; } } // differs: the message or its place
{ function* f(): Generator<number, string> { while (true) yield 1; } }
{ function* f(): Generator<number> { yield; } }
{ function* f(): Generator<number, void, string> { const x: string = yield 1; } }
{ function* f(): Generator<number, void, string> { const x: number = yield 1; } } // differs: the message or its place
{ function* f(): Generator<number, void, string> { const x = yield 1; x.size(); } }
{ function* f(): Generator<"a" | "b"> { yield "a"; } }
{ function* f(): Generator<"a" | "b"> { yield "c"; } }
{ function* f(): Generator<{ k: "a" }> { yield { k: "a" }; } }
{ function* f(): Generator<{ k: "a" }> { yield { k: "a", z: 1 }; } } // wording: a type written in place, or an alias, is shown in short
{ function* f(): Generator<(n: number) => number> { yield n => n + 1; } }
{ function* f(): Generator<number, (n: number) => number> { return n => n + 1; } }
{ function* f(): Generator<number> | undefined { yield 1; } }
{ function* f(): Generator<number> | Generator<string> { yield 1; } } // wording: the message
{ function* f(): number[] { yield 1; } } // differs: the message or its place
{ const f: () => Generator<"a"> = function* () { yield "a"; }; }
{ const f: () => Generator<"a"> = function* () { yield "b"; }; } // differs: the message or its place
{ const f: () => Generator<number, "a"> = function* () { return "a"; }; }
{ const f: () => Generator<number, void, string> = function* () { const x = yield 1; x.size(); }; }
{ const f: () => Generator<number, void, string> = function* () { const x = yield 1; x.push(); }; } // differs: the message or its place
{ const f: () => Generator<(n: number) => number> = function* () { yield n => n; }; }
{ const f: () => Iterable<number> = function* () { yield 1; }; }
{ const f: () => Iterable<number> = function* () { yield "a"; }; } // differs: the message or its place
{ function* f() { const x: string = yield* free(); } }
{ function* f() { const x: number = yield* free(); } } // differs: the message or its place
{ function* f() { yield* 1; } }
{ function* f() { yield* { a: 1 }; } }
{ function* f() { yield* sent(); } }
{ function* f() { const x = yield* free(); return x.size(); } }
{ function* f() { yield* sent(); } const x: Generator<number, void, number> = f(); }
{ function* f() { yield* sent(); } const x: Generator<number, void, string> = f(); } // differs: the message or its place
{ function* f(): Generator<number> { yield* sent(); } } // wording: the message
{ function* f(): Generator<number, void, number> { yield* sent(); } }
{ function* f(): Generator<number, void, undefined> { yield* sent(); } } // wording: the message
{ function* f(): Generator<number, void, undefined> { yield* free(); } }
{ function* f(): Generator<string> { yield* free(); } }
{ function* f(): Iterable<number> { yield* free(); } }
{ function* f() { yield* [1, 2]; } const x: Generator<number> = f(); } // differs: the message or its place
{ function* f(): Generator<"a" | "b"> { yield* ["a", "b"]; } } // wording: the message
{ function* f(): Generator<"a" | "b"> { yield* ["a", "c"]; } } // wording: the message
{ for (const x of sent()) print(x); } // wording: the message
{ for (const x of free()) print(x); }
{ print([...sent()].size()); } // differs: the message or its place
{ print([...free()].size()); }
{ print(...sent()); } // wording: the message
{ print(...free()); }
{ const [a] = sent(); } // differs: the message or its place
{ const [b] = free(); }
{ let c = 1; [c] = sent(); } // differs: the message or its place
{ let c = 1; [c] = free(); }
{ function* walk(n: Node) { yield n.value; if (n.left) yield* walk(n.left); } } // wording: the message
{ function* walk(n: Node): Generator<number> { yield n.value; if (n.left) yield* walk(n.left); } }
{ function* f() { yield f(); } } // wording: the message
{ function* f() { yield 1; f(); } }
{ function* f() { const x = f(); yield 1; } }
{ function* f() { const x: number = yield x; } } // differs: the message or its place
{ const it = free(); const r = it.next(); if (r.done) { const s: string = r.value; } else { const n: number = r.value; } }
{ const it = free(); const r = it.next(); const s: string = r.value; } // differs: the message or its place
{ const x: Iterable<number> = free(); } // differs: the message or its place
{ function* f() { yield 1; } const x: Iterable<number> = f(); }
{ function* f() { yield 1; } const x: Iterable<string> = f(); } // differs: the message or its place
{ function* f() { yield 1; } const x: IterableIterator<number> = f(); }
{ function* f() { yield 1; } const x: Iterator<number> = f(); }
{ const g: Generator<number, string, string> = free(); }
{ const g: Generator<number, string, unknown> = sent(); } // differs: the message or its place
{ const o: { m(): Generator<"a"> } = { *m() { yield "a"; } }; }
{ const o: { m(): Generator<"a"> } = { *m() { yield "b"; } }; } // differs: the message or its place
{ class C { *m() { yield 1; } } const x: Generator<number> = new C().m(); }
{ class C { *m() { yield 1; } } const x: Generator<string> = new C().m(); } // differs: the message or its place
{ class C { *m(): Generator<string> { yield 1; } } }
{ function take<T>(g: Generator<T, unknown, unknown>): T { return undefined!; } const x: number = take(free()); }
{ function take<T>(f: () => Generator<T, void, unknown>): T { return undefined!; } const x: number = take(function* () { yield 1; }); }
{ function take<T>(f: () => Generator<T, void, unknown>): T { return undefined!; } const x: string = take(function* () { yield 1; }); } // differs: the message or its place
