// Patterns: what is assigned through them, and defaults beside a type written for the whole.
declare let n: number, s: string, b: boolean;
declare const maybe: { id: number } | undefined, no: undefined, fine: { id: number };
declare const o: { a?: number; b: string }, xs: number[], t: [number, string?];
// ---
[n] += [1];
[n] += 1;
[n, s] += "x";
({ n } += 1);
({ n } += "x");
[n] -= [1];
[n] ||= [1];
[n] ??= [1];
[n] &&= [1];
[(n)] += 1;
({ id: n } = maybe);
({ id: n, x: n } = maybe);
({ n } = maybe);
({ n = 1 } = maybe);
({} = maybe);
({ id: n } = no);
({ ["id"]: n } = maybe);
({ ["x"]: n } = fine);
({ x: n } = fine);
({ x: { y: n } } = fine);
({ id() {} } = fine);
({ get id() { return 1; } } = fine);
const { a = "x" }: { a?: number } = o;
const { a = 1 }: { a?: number } = o; const c: number = a;
const { a = undefined }: { a?: number } = o; const c: number = a;
const { b: c = 1 }: { b: string } = o;
const { a: { c } = { c: 1 } }: { a?: { c: string } } = {};
const { a: { c } = { d: 1 } }: { a?: { c: string } } = {};
const [d = "x"]: number[] = xs;
const [d = "x"] = xs;
const [e, f = 1]: [number, string?] = t;
const [e, f = "a"]: [number, string?] = t; const g: string = f;
const [i, j]: number[] = [1];
const [k, l]: [number, number] = [1];
const [m, r]: [number, number?] = [1];
const [q, r]: [number, ...number[]] = [1];
const [q, r, u]: readonly number[] = [1, 2];
const [q, r]: [number] = [1];
const [q, r = 1]: [number] = [1];
const [q, r = undefined]: [number] = [1];
const [q, r] = [1];
const { e = 1 }: {} = {};
const { e = 1 }: { [k: string]: string } = {};
function f([x, y = "a"]: [number, number?]) {}
function f({ z = "a" }: { z?: number }) {}
function f({ z = "a" }: { z?: number } = {}) {}
const f = ({ z = "a" }: { z?: number }) => z;
const f: (p: { z?: number }) => void = ({ z = "a" }) => {};
for (const { z = "a" } of [{} as { z?: number }]) print(z);
type = 1;
f = 1; function f() {}
C = 1; class C {}
E = 1; enum E {}
E = 1; const enum E {}
N = 1; namespace N { export const a = 1; }
const enum K { A } (K);
const enum K { A } print(((K)));
