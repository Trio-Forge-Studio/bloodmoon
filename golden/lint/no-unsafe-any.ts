// rules: @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-argument
declare const loose: any;
declare const record: Record<string, number>;
declare const looses: Array<any>;
declare const held: { a: any; b: number };
declare const map: Map<string, any>;
declare const dark: unknown;
declare const pair: LuaTuple<[boolean, any]>;
declare const p: Promise<any>;
declare function take(a: number, b?: string): void;
declare function many(...all: Array<number>): void;
declare function wide(a: unknown, ...all: Array<unknown>): void;
declare function sets(a: Set<string>, b: Array<number>): void;
declare function identity<T>(a: T): T;
declare function rests(...all: [number, unknown, ...Array<string>]): void;
declare function several(): LuaTuple<[boolean, any]>;
function a() { return loose; }
function b(): unknown { return loose; }
function c(): number { return loose; }
function d() { return looses; }
function e(): Array<number> { return looses; }
function f(): Map<string, number> { return map; }
const g = () => loose;
const h = (): any => loose;
async function i() { return loose; }
async function j(): Promise<number> { return p; }
const l = loose;
const m: number = loose;
const n: unknown = loose;
const o = [loose];
const q: Array<number> = looses;
const [r, s] = loose;
const [t] = looses;
const { u, v } = loose;
const { a: w } = held;
const { b: x = loose } = held;
const [y, z] = pair;
const [ok, value] = several();
let aa: number = 1;
aa = loose;
aa += loose;
const bb = { a: loose };
const cc: { a: number } = { a: loose };
const dd = [...looses];
const ee = held.a;
function ff(gg = loose) { return gg as number; }
class Held { x: number = loose; y = loose; }
loose.a;
loose.a.b.c;
loose[1];
loose["a"];
loose.a();
held.a.b;
held["a"].b;
looses[0].a;
loose?.a;
loose.a = 1;
take(loose);
take(1, loose);
take(...(loose as [number, string]));
many(...looses);
many(...loose);
many(1, loose);
wide(loose, loose);
sets(new Set<any>(), looses);
new Map<string, number>(loose);
for (const hh of looses) wide(hh);
function ii() { return p; }
const jj: () => Set<string> = () => new Set<any>();
const kk = (): Set<string> => new Set<any>();
function ll(): Array<unknown> { return looses; }
async function mm(): Promise<unknown> { return p; }
function nn(): Map<string, number> { return new Map(); }
function oo(): LuaTuple<[boolean, number]> { return several(); }
function pp(): any { return looses; }
function qq() { if (dark) return 1; return loose.a; }
const rr = () => { return loose; };
const { a: { b: ss } } = { a: { b: loose } };
const [[tt]] = [[loose]];
let uu: Array<number>;
uu = looses;
[aa] = looses;
({ a: aa } = held);
const vv = { loose, ...held };
const ww: { a: unknown } = { a: loose };
const xx: Map<string, number> = new Map();
const yy: Map<string, number> = map;
const zz = held.a as number;
held.b = loose;
held.a = loose;
take(loose as number, `${loose}`);
loose(loose);
many(...[1, 2], loose);
record[loose];
record[loose.a];
looses[loose];
identity(loose);
identity<number>(loose);
rests(loose, loose, loose);
for (const [ab, ac] of map) wide(ab, ac);
looses.push(loose);
[1].push(loose);
looses.map((ad) => ad.b);
looses.forEach((ae) => { ae.b(); });
held.b = loose[held.a];
const ad: Map<string, number> = (map);
const af = { "a": loose, "b-c": loose };
const ag: { "a": unknown } = { "a": loose };
const ah = async (): Promise<number> => loose;
const ai = (() => loose);
class Kept { get(): number { return loose; } own(): unknown { return loose; } static async late() { return p; } }
identity(((loose)));
const aj: Set<string> | undefined = new Set<any>();
[aa, ...uu] = looses;
[aa = loose] = [1];
const { a: ak = 1, ...al } = held;
const am: Array<Set<string>> = [new Set<any>()];
const an: () => unknown = () => loose;
const ao: () => void = () => loose;
export { ad, af, ag, ah, ai, Kept, aj, ak, al, am, an, ao };
export { ii, jj, kk, ll, mm, nn, oo, pp, qq, rr, ss, tt, uu, vv, ww, xx, yy, zz };
export { a, b, c, d, e, f, g, h, i, j, l, m, n, o, q, r, s, t, u, v, w, x, y, z, ok, value, aa, bb, cc, dd, ee, ff, Held, dark };
