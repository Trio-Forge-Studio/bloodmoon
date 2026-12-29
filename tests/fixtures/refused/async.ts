declare const pn: Promise<number>;
declare const pu: Promise<number> | undefined;
declare const o: { p: Promise<number>; m(): Promise<number> };
declare function take(x: unknown): void;
// ---
{ async function* f() {} }
{ async function* f() { yield 1; } }
{ const f = async function* () {}; }
{ const x = { async *f() {} }; }
{ async function f() { for await (const x of [pn]) {} }  }
{ const a = pn.then; }
{ const a = pn.andThen; }
{ const a = pn.catch; }
{ const { cancel } = pn; }
{ take(pn.expect); }
{ pn.then?.(() => {}); }
{ pn.cancel?.(); }
{ pu?.cancel(); }
{ async function f() { await o.m; } }
{ async function f() { await o.m(); } }
{ const x: { m(): Promise<number> } = { m: async () => 1 }; }
{ const x: { m: () => Promise<number> } = { async m() { return 1; } }; }
{ const x: { m(): Promise<number> } = { async m() { return 1; } }; }
{ const f = async function g() {}; }
{ const f = async (end: number) => 1; } // missed: it goes by another name in Luau
{ async function repeat() {} } // missed: it goes by another name in Luau
{ const P = Promise; P.resolve(1); }
{ const f = Promise.resolve; take(f); }
{ const f = async (x: unknown) => { const y = x as any; await y; }; }
{ const f = async (x: unknown) => { const y = x as any; await y.z; }; }
{ async function f() { return (await pn) + 1; } }
{ function f() { const await = 1; return await; } }
{ take(async () => { throw "a"; }); }
{ async function f(): Promise<LuaTuple<[number]>> { return $tuple(1); } }
{ async function f(t: LuaTuple<[number]>) { return t; } }
{ const f = async () => $tuple(1); }
{ function f(p: Promise<LuaTuple<[number]>>) { print(p); } }
