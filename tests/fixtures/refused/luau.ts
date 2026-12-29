interface M { m(): number; f: () => number; n: number }
declare const o: M;
declare const s: string;
declare const n: number;
declare const b: boolean;
declare const an1: any;
declare const an2: any;
declare const an3: any;
declare const an4: any;
declare const an5: any;
declare function many(...xs: number[]): void;
declare const xs: number[];
declare const om: { m: () => number };
declare function id<T>(x: T): T;
// ---
{ const x: M = { m: () => 1, f: () => 1, n: 1 }; }
{ const x: M = { m() { return 1; }, f() { return 1; }, n: 1 }; }
{ const x: M = { m() { return 1; }, f: () => 1, n: 1 }; }
{ const x: M = { m: function () { return 1; }, f: () => 1, n: 1 }; }
{ const x = o.m; }
{ const x = o.f; }
{ print(o.m); }
{ const x = o.m(); }
{ const x = o["m"]; }
{ const x = s.size; }
{ const x = [1].map; }
{ const x = an1; }
{ const x = an2.y; }
{ an3(); }
{ print(an4); }
{ const x = an5 + 1; }
{ var x = 1; }
{ const x = +s; }
{ const x = -n; }
{ const x = b < true; }
{ const x = s < "a"; }
{ const x = n == 1; }
{ const x = n != 1; }
{ const x = function foo() {}; }
{ const x = typeof n; }
{ const x = typeof n === "number"; }
{ for (const k in o) print(k); }
{ const x = null; }
{ const x: any = 1; print(x); }
{ const end = 1; } // missed: it goes by another name in Luau
{ const self = 1; } // missed: it goes by another name in Luau
{ const nil = 1; } // missed: it goes by another name in Luau
{ const $x = 1; } // missed: it goes by another name in Luau
{ function local() {} } // missed: it goes by another name in Luau
{ const f = (then: number) => then; } // missed: it goes by another name in Luau
{ const { a: repeat } = { a: 1 }; } // missed: it goes by another name in Luau
{ const game = 1; } // missed: it goes by another name in Luau
{ const x = { end: 1 }; print(x.end); }
{ const x = [n, ...[1, 2]]; }
{ const [x, ...y] = [1, 2]; }
{ const { n: q, ...rest } = o; }
{ const x = id(o.m()); }
{ const x = id(() => 1)(); }
{ const x = b as unknown as number; }
{ const x = /a/; }
{ const x = assert; }
{ debugger; }
{ const x = o.m?.(); }
{ const x = s.size?.(); }
{ const x = (o as M | undefined)?.m; }
{ const x = b ? o.m() : o.f(); }
{ const { m } = o; }
{ const { f } = o; }
{ many(...xs); }
{ many(1, ...xs); }
{ many(...xs, 1); }
{ xs.push(...xs); }
{ throw "a"; }
{ if (o.m !== undefined) print(1); }
{ const x = !o.m; }
{ typeIs(o.m, "function"); }
{ const x: { m(): number } = { ...om }; }
{ const x: { m(): number } = { ...{ m() { return 1; } } }; }
{ const m = () => 1; const x: { m(): number } = { m }; }
{ const x: { m(this: void): number } = { m: () => 1 }; }
{ const a: Array<any> = []; a[0].b; }
{ const { a: { m } } = { a: o }; }
{ const unpack = 1; } // missed: it goes by another name in Luau
{ const x = { self: 1, nil: 2, game: 3 }; print(x.self); }
{ for (var i = 0; i < 3; i += n) print(i); }
{ for (var i = 0; i < 3; i++) print(i); }
{ for (var x of xs) print(x); }
{ const x = ~s; }
{ const x = -s; }
{ const x = s >= b; }
{ const x = n >= b; }
{ const [x, ...y] = xs; print(y); }
{ const { n: q, ...rest } = o; print(rest); }
{ const x = [null]; }
