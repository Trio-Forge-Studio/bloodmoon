// Defaults of what takes nothing apart: only that they may be missing is wrong with them.
interface O { a: number; b: string } declare const on: O | undefined; declare const u: unknown; declare const v: void;
// ---
const f = ({ }: O = { a: 1 }) => 1; print(f());
const f = ({ }: O = { a: 1, q: 2 }) => 1;
const f = ({ }: O = on) => 1;
const f = ({ }: O = u) => 1;
const f = ({ }: O = v) => 1;
const f = ({ }: O = undefined) => 1;
const f = ({ }: O = 1) => 1;
const f = ([]: number[] = ["a"]) => 1; print(f());
const f = ([]: number[] = on) => 1;
const f = ([]: number[] = 1) => 1;
const f = ([,]: number[] = ["a"]) => 1;
const f = ({ }: O | undefined = on) => 1;
const f = ({ } = on) => 1;
const { }: O = { a: 1 };
const { }: O = on;
const []: number[] = ["a"];
const []: number[] = 1;
let { }: { x: string } = { x: 1 };
class A { constructor({ }: O = { a: 1 }) { } } print(new A());
const { }: O = u;
const { }: O = v;
const []: number[] = on;
const []: number[] = undefined;
const { }: O | undefined = on;
const []: number = [1];
const { }: any = undefined;
for (const { }: O of [1]) { }
const { a: { } = 1 }: { a?: O } = {};
const { a: [] = [1] }: { a?: string[] } = {};
function f({ a: { } = 1 }: { a?: O }) { }
function f({ }: O = { a: 1 }, []: string[] = [1], [a]: string[] = [1]) { print(a); }
const { }: unknown = 1;
const []: O = [1];
declare const n: never; const { }: O = n;
const { a: { } = on }: { a?: O } = {};
const { a: { } = u }: { a?: O } = {};
const { a: { } = undefined }: { a?: O } = {};
const { a: [] = 1 }: { a?: string[] } = {};
const { a: { } }: { a?: O } = {};
const { a: { } = 1 } = {} as { a?: O };
const [{ } = 1]: O[] = [];
const [[] = [1]]: [string[]?] = [];
declare const po: { a?: O }; ({ a: { } = 1 } = po);
declare const po: { a?: O }; ({ a: { } = on } = po);
declare const ps: string[][]; [[] = [1]] = ps;
({} = 1); [] = [1]; ({} = on);
let q = 1; ({ } = { q });
