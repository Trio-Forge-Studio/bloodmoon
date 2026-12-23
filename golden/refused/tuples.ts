declare function pair(): LuaTuple<[number, string]>;
declare function nums(): LuaTuple<Array<number>>;
declare function none(): LuaTuple<[]>;
declare const tup: [string, number];
declare const it: IterableFunction<LuaTuple<[number, string]>>;
declare const m: Map<string, number>;
declare const arr: Array<number>;
declare function many(...args: Array<unknown>): void;
let a: number, b: string;
// ---
{ const t = $tuple(1); }
{ $tuple(1, 2); }
{ function f() { return ($tuple(1)); } }
{ function f() { return $tuple(1) as LuaTuple<[number]>; } }
{ function f() { const t = $tuple(1); return t; } }
{ const f = () => ($tuple(1)); }
{ const f = () => $tuple(1); }
{ function f() { return $tuple(1, $tuple(2)); } }
{ function f(q: boolean) { return q ? $tuple(1) : $tuple(2); } }
{ function f() { return $tuple; } }
{ const g = $tuple; }
{ function f() { return $tuple(...tup, 1); } }
{ function f() { return $tuple(1, ...tup); } }
{ many(($tuple(1))); }
{ void $tuple(1); }
{ const c = [a, b] = pair(); }
{ many([a, b] = pair()); }
{ if ([a, b] = pair()) print(1); }
{ [a, b] = pair(); }
{ void ([a, b] = pair()); }
{ for ([a, b] = pair(); ; ) break; }
{ for (; ; [a, b] = pair()) break; }
{ const c = ([a] = [a, b] = pair()); }
{ [a, b] = ([a, b] = pair()); }
{ arr.push(...arr); }
{ arr.push(1, ...arr); }
{ m.set(...tup); }
{ many(...tup, 1); }
{ many(...pair(), ...pair()); }
{ function f() { try { return $tuple(1); } catch {} } }
{ const s = pair().size; }
{ const p = pair().map((v) => v); }
{ function f(q?: LuaTuple<[number]>): LuaTuple<[number]> | undefined { return q; } }
{ function f(): LuaTuple<[number]> | undefined { return undefined; } }
