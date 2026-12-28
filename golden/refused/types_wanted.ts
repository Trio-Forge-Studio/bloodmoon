declare let b: boolean;
declare const u: unknown;
declare const o: { m(): number };
declare function same<T>(x: T): T;
declare function use(...values: unknown[]): void;
// ---
if (b) use(1); else if (b || o.m) use(2);
if (b) use(1); else if (b || (() => 1)) use(2);
const no = false; if (no || (() => 1)) use(1);
if (undefined || (() => 1)) use(1);
const no = false; if (no || b || (() => 1)) use(1);
const no = false; if (no || (() => 1)) no;
const no = false; if ((no || (() => 1)) && b) use(1);
const t: string = u || 1;
const C: { a: "x" | "y" } = class { static a = "x"; };
const C: { f: (n: number) => void } = class { static f = (n: string) => n; };
const C: { f: (n: number) => void } = class { f = n => n; };
same(class { static a = [1]; }); // missed: TypeScript 7.1 takes it
same(class { static a = 1; static b = { n: 1 }; }); // missed: TypeScript 7.1 takes it
same(class { static a = () => 1; }); // missed: TypeScript 7.1 takes it
same(class { static a = b ? [1] : 2; }); // missed: TypeScript 7.1 takes it
same(class { static a = same(1); });
function* g() { const r = { a: yield } as object; }
o.nope(...o);
missing(...o);
u(...o);
(1)(...o); (u as any)(...o); new (u as any)(...o);
o.nope(...[1], ...o); o.nope(...missing());
o.nope(...(u as any), ...[1], ...undefined);
