interface Item { id: number; f: () => number; m(): number; inner: { m(): number } }
declare const o: Item;
declare let xs: number[];
declare let bs: { b: number };
declare let ob: {};
declare const an1: any;
declare const an2: any;
declare const an3: { a: any }[];
declare const an4: any[];
declare const s: string;
let a = 1;
let b = 2;
let str = "";
let f = () => 1;
// ---
{ [a, b] = xs; }
{ [...xs] = xs; }
{ [a, ...xs] = xs; }
{ ({ ...bs } = { b: 1 }); }
{ ({ id: a, ...ob } = o); }
{ const [...rest] = xs; }
{ const { id, ...others } = o; }
{ const h = ([p, ...q]: number[]) => p; }
{ const h = (...[p, ...q]: number[]) => p; }
{ for (const [p, ...q] of [xs]) print(p); }
{ for ([a, ...xs] of [xs]) print(a); }
{ const { m } = o; }
{ const { f: g } = o; }
{ const { inner: { m } } = o; }
{ const { size } = xs; }
{ const [{ size }] = [s]; }
{ ({ f } = o); }
{ ({ m: f } = o); }
{ ({ f: f } = o); }
{ ({ inner: { m: f } } = o); }
{ const { p } = an2; }
{ [a] = an4; }
{ const [p] = an4; }
{ const [{ a: p }] = an3; }
{ const { a: { q } } = an3[0]; }
{ const [self] = xs; } // missed: it goes by another name in Luau
{ const { id: next } = o; } // missed: it goes by another name in Luau
{ const [and, end] = xs; } // missed: it goes by another name in Luau
{ [a, b] = [b, a], a = 1; }
{ print([a, b] = [b, a]); }
{ const [[p], q] = [xs, 1]; }
{ ({ id: a = 5 } = o); }
{ ({ "id": a } = o); }
