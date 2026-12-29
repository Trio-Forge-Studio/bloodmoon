declare const ab: { a?: number; b?: string };
declare const ax: { x?: number; y?: string };
declare const nu: { x?: number | null };
declare const str: string;
declare function get<T>(): T;
declare const o: { x: number; y: number };
// ---
let x = 0; const and = 2; ({ x = and } = ax); // missed: it goes by another name in Luau
let x: number; ({ x = 1 } = nu);
let x: number; ({ x: x = 1 } = nu);
let x: number; [x = 1] = [null] as (number | null)[];
let { x = 1 } = nu; const n: number = x;
let x: number; ({ x = str.size() > 1 ? 1 : undefined } = ax);
let x: number; ({ x = undefined as unknown as number | undefined } = ax);
let x: number; ({ x: x = undefined as unknown as number | undefined } = ax);
let x: number; const an = 1 as unknown; ({ x = an } = ax);
[print("a")] = [1];
[nope()] = [1];
({ a: nope } = ab);
({ a: str.size() } = ab);
[1 + nope] = [1];
let q: { z: number }; [q.z + 1] = [1];
({ x: 1 } = o);
const { ...a = {} } = o;
const { x, ...a = nope } = o;
const { ..."a": b } = o;
const { ...a: b, } = o;
const { ...a: [b] } = o;
const { ...x: y } = o; const n: number = y;
function f<T extends { x: number; y: string }>(t: T) { const { x, ...r } = t; r.x; r.y; }
function f<T extends { x: number; y: string }>(t: T) { const { x, ...r } = t; const s: string = r.y; const n: number = r.y; }
class C { a = 1; private b = 2; m() { const { a, ...r } = this; r.a; r.b; r.m; } }
class C { a = 1; private b = 2; protected c = 3; m() { const { ...r } = this; r.a; r.b; r.c; r.m(); } }
class C { a = 1; private b = 2; } const { ...r } = new C(); r.a; r.b;
class C { a = 1; b = 2; m() {} } const { a, ...r } = new C(); r.b; r.m;
declare function trans<T>(f: (x: T) => void): T; const n: number = trans(({ a = 1 }) => {});
function f({ k = [] }) {} f({ k: [1] });
const f = ({ k = [] }) => k; f({ k: [1] });
function f({ k = {} }) { k.a; const n: number = k; }
const f = ({ k = {} }) => { k.a; const n: number = k; };
function f({ k = { a: 1 } }) { const n: number = k; }
function f({ h: { k } = { k: {} } }) { const n: number = k; } f({ h: { k: { a: 1 } } });
function f({ k = {} } = {}) { const n: number = k; } f({ k: { a: 1 } });
const { k = {} } = {} as { k?: {} }; const n: number = k;
let a = { s = 5, t: 1 }; a.s; a.t; a.u;
let a: { s: string } = { s = 5 };
function f(p: { s: string }) {} f({ s = 5 });
const { s } = { s = 5 }; const n: string = s;
let a = [{ s = 5 }];
let a = { s = 5, s: 1 };
type A = [boolean] | [string, number]; type B = A["2"]; type D = A["1"]; type E = A[2 | 0];
declare const t: [boolean] | [string, number] | number[]; const [a, b, c] = t; const n: string = c;
declare const t: [boolean] | string[]; const [a, b] = t; const n: number = b;
declare const t: [boolean?] | [string?, number?]; const [a, b, c] = t;
declare const t: readonly [boolean] | readonly [string, number]; const [a, b, c] = t;
const { [str]: c } = o;
const { [str]: c } = { a: 1 } as { [k: string]: number }; const n: string = c;
const f = ({ ["p"]: c }) => {};
const f = ({ [1]: c }) => {};
const f = ({ [-1]: c }) => {};
const f = ({ [`p`]: c }) => {};
const f = ({ [str + "a"]: c = 1 }) => {};
const f = ({ [str]: { c } }) => {};
const f = ({ [str]: [c] = [1] }) => {};
declare const ks: unique symbol; function f({ [ks]: c }) { } // missed: a key that is a constant is not taken for a name
declare const u: string | undefined; const { [u]: c } = o;
declare const u: "x" | "z"; const { [u]: c } = o;
declare const u: "z" | "w"; const { [u]: c } = o;
declare const u: "z" | "w"; o[u];
declare const u: "z" | "w"; let c: number; ({ [u]: c } = o);
declare const u: string | number; const { [u]: c } = o;
for (const [a, b] in o) { const n: number = a; }
for (const { nope } in o) {}
for (const [a]: string in o) {}
for (const [a], b in o) {}
for (const [a = nope] in o) {}
for (const { size } in o) print(size);
const f = ({ p: [] = ab.b } = {}) => {};
const f = ([] = ab.b) => {};
const f = ({} = ab.b) => {};
const f = ({} = get<unknown>()) => {};
const f = ([] = get<unknown>()) => {};
const f = ([] = get<void>()) => {};
const { p: [] = ab.b } = {} as { p?: string };
const [[] = ab.b] = [] as string[];
const [{} = ab.b] = [] as string[];
