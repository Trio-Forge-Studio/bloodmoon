declare const o: { a: number, n?: { d: number } };
declare const un: undefined;
declare const nu: { a: number } | undefined;
declare const nn: { a: number } | null | undefined;
declare const unk: unknown;
declare const numbers: number[];
declare const arrs: number[][];
declare const nus: (number[] | undefined)[];
declare const s: string;
declare const b: boolean;
declare const n: number;
declare const obj: { z: number };
declare const sn: string | number;
declare const su: string | undefined;
declare const iter: IterableFunction<number>;
declare const v: void;
declare const anyV: any;
// ---
const {} = un;
const {} = nu;
const {} = nn;
const {} = unk;
const {} = v;
const { n: {} } = o;
const { n: {} = nu } = o;
const [{}] = nus;
const [[]] = nus;
const [] = nu;
const [] = unk;
const [] = 1;
const [] = o;
const [] = v;
function f({}: undefined) {}
function f({}: { a: number } | undefined) {}
function f({}?: { a: number }) {}
function f([]: number) {}
function f([] = 1) {}
function f({} = undefined) {}
const f = ([]) => 1;
const f: (x: { a: number } | undefined) => void = ({}) => {};
const f: (x: number | undefined) => void = ([]) => {};
for (const {} of nus) {}
for (const [] of nus) {} // differs: TypeScript reports a union once, and roblox-ts asked first
for (const [] of numbers) {}
for (let {} = nu; ;) {}
class C { constructor({}: undefined) {} }
class C { m({}: undefined) {} }
let x; ({} = un);
({} = nu);
({} = unk);
([] = 1);
([] = nu);
[{}] = nus;
({ n: {} } = o);
[[]] = nus; // differs: TypeScript reports a union once, and roblox-ts asked first
for ({} of nus) {}
try {} catch ({}) {}
function f<T>(t: T) { const [] = t; }
const x = { [b]: 1 };
const x = { [unk as undefined]: 1 };
const x = { [su]: 1 };
const x = { [obj]: 1 };
const x = { [unk]: 1 };
const x = { [unk]() {} };
const x = { [b]() {} };
const x = { [numbers]: 1 };
const x = { [undefined]: 1 };
const x = { [true]: 1 };
const { [b]: y } = o;
const { [unk]: y } = o;
const { [su]: y } = o as unknown as Record<string, number>;
const { [obj]: y } = o as unknown as Record<string, number>;
let y; ({ [b]: y } = o);
let y: number; ({ [b]: y } = o as unknown as Record<string, number>);
let y: number; ({ [su]: y } = o as unknown as Record<string, number>);
function f<K>(k: K) { return { [k]: 1 }; }
print(anyV && 1);
print(1 && anyV);
print(anyV || 1);
print(1 ?? anyV);
print(b && b && anyV);
print((b && anyV) || 1);
if (anyV && b) {}
if (b && anyV) {}
b && anyV;
anyV && print(1);
print((o as any) && 1);
print(anyV && anyV);
while (anyV || b) {}
print(!anyV || b);
const x = anyV || anyV || 1;
({} = { a: 1 });
({} = undefined as { a: number } | undefined);
function f<T>(t: T) { const {} = t; }
function f<T extends number[] | undefined>(t: T) { const [] = t; }
