print(globalThis);
print(globalThis.print, a.globalThis, a?.globalThis, a["globalThis"]);
const o = { globalThis: 1, globalThis() {}, get globalThis() { return 1; }, a: globalThis, ...globalThis };
const short = { globalThis };
const { globalThis: one, b: globalThis } = o;
const { globalThis } = o;
const { globalThis = 1 } = o;
({ globalThis, b: globalThis } = o);
({ globalThis = 1 } = o);
type A = typeof globalThis;
type B = typeof globalThis.print;
type C = globalThis.A | globalThis | a.globalThis | typeof a.globalThis;
type D = { globalThis: 1; globalThis(): void };
type E = [globalThis: number];
interface globalThis { a: 1 }
class F { globalThis = 1; m(globalThis: number) {} }
enum G { globalThis }
import { globalThis } from "./a";
import { a as globalThis } from "./a";
import { globalThis as c } from "./a";
import globalThis from "./a";
import * as globalThis from "./a";
export { globalThis };
export { globalThis as d, o as globalThis };
export * as globalThis from "./a";
print(`globalThis ${globalThis}`, "globalThis");
globalThis: for (const x of [1]) break globalThis;
function isIt(globalThis: unknown): globalThis is number { return true; }
function sure(globalThis: unknown): asserts globalThis {}

print(a.prototype, a?.prototype, a.b.prototype.c, a["prototype"], a[prototype], prototype, a!.prototype, a /* . */ . prototype);
class H extends a.prototype implements a.prototype {}
interface I extends a.prototype {}
type J = typeof a.prototype | a.prototype | a["prototype"];
const p = { prototype: 1 };
const { prototype } = p;
p.prototype = 1;
import K = a.prototype;

print(/a/, /a[/]b/gi.source, [/x/], "/a/", 1 / 2 / 3);

const [x1, ...x2] = [1, 2];
const { y1, ...y2 } = { y1: 1 };
const [[...z1], { b: [...z2], ...z3 }] = [[1], { b: [1] }] as never;
let q: number, r: Array<number>, s: { t: Array<number> };
[q, ...r] = [1, 2];
[q, ...s.t] = [1, 2];
[q, ...[q, ...r]] = [1, 2, 3];
({ q, ...s } = { q: 1 } as never);
({ a: [...r], b: { ...s } } = {} as never);
[[...r] = [1]] = [];
({ a: [...r] = [1] } = {} as never);
({ a: { b: [...r] } } = {} as never);
for (const [...t] of [[1]]) print(t);
for ([...r] of [[1]]) print(r);
for ({ ...s } of [s]) print(s);
function f([...u]: Array<number>, { ...v }: object, ...w: Array<number>) {}
function g(...[a, ...b]: Array<number>) {}
try {} catch ({ ...e }) {}
// These make a list or an object.
print([...r], { ...s }, f(...r));
s.t = [...r, ...r];
const [t1 = [...r]] = [];
[q = [...r].size()] = [1];
[[...r][0]] = [1];
({ [[...r][0]]: q } = {} as never);
[...r].map(() => 1);
q += [...r].size();

a: for (;;) {
	b: { break b; }
	continue a;
}
c: d: print(1);
