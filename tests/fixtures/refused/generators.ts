declare function gen(): Generator<number, string, unknown>;
declare const list: number[];
declare const map: Map<string, number>;
declare const anything: any;
declare const text: string;
// ---
{ const f = function* g() {}; }
{ const f = function* () {}; }
{ function* end() {} } // missed: it goes by another name in Luau
{ function* f(end: number) {} } // missed: it goes by another name in Luau
{ function* f() { yield* gen(); } }
{ function* f(): Generator<number> { yield* anything; } }
{ function* f(): Generator<number> { yield anything.x; } }
{ function* f(): Generator<number, void, undefined> { yield* list; } }
{ function* f() { const x = yield* list; } }
{ function* f(): Generator<[string, number], void, undefined> { yield* map; } }
{ function* f(): Generator<string, void, undefined> { yield* text; } }
{ function* f() { yield list.size; } }
{ function* f() { yield gen().next; } }
{ const n = gen().next; }
{ const { next: n } = gen(); }
{ const x: { m(): Generator<number> } = { m: function* () { yield 1; } }; }
{ const x: { m: () => Generator<number> } = { *m() { yield 1; } }; }
{ const x: { m: () => Generator<number> } = { m: function* (this: void) { yield 1; } }; }
{ class A { *m() { yield 1; } } class B extends A { *m() { yield 2; } } }
{ class A { *next() { yield 1; } *new() {} } }
{ class A { *__index() {} } }
{ class A { *__add() {} } }
{ for (const x of gen()) { print(x); } }
{ const [a, b] = gen(); }
{ const g = gen(); g[Symbol.iterator](); }
{ const g = Symbol.iterator; }
{ function* f() { for (const x of gen()) { yield x; continue; } } }
{ function* f() { switch (yield* gen()) { case "a": yield 1; } } }
{ function* f() { label: for (const x of gen()) yield x; } }
{ if (gen()) print(1); }
{ const f = function* () { yield 1; }; f?.(); }
{ function* f() { var x = 1; yield x; } }
{ gen().next(); }
{ gen().next(1); }
{ gen()?.next(); }
{ const x: Iterable<number> = list; for (const y of x) print(y); }
{ const x: Iterator<number, string> = gen(); print(x.next().value); }
