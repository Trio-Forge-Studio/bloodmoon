type T2 = [boolean] | [string, number];
type T4 = [boolean] | [string, ...number[]];
declare const t2: T2;
declare const t4: T4;
declare const u2: [boolean] | [string, number];
declare const kp: "p";
declare const o: { x: number; y: number };
declare const ab: { a?: number; b?: string };
declare const str: string;
class P { private p = 1; protected q = [{ a: 1 }]; readonly r = 2; public s = 3 }
// ---
const fn2 = ({ headers = { a: 1 } }) => { }; fn2({ headers: { foo: 1 } });
const fn2 = ({ headers = { a: 1 } }) => { }; fn2({ headers: { a: 1, foo: 1 } });
declare function foo<T extends [any]>(x: T): T; let y = foo([undefined]); y = [""];
declare function foo<T extends [any]>(x: T): T; let y = foo([undefined]); const s: string = y;
declare function foo<T extends [any]>(x: T): T; let y = foo([1]); y = [""];
declare function foo<T>(x: T): T; let y = foo([undefined]); y = [""];
declare function foo<T extends unknown[]>(x: T): T; let y = foo([undefined]); y = [""];
declare function foo<T extends [unknown]>(x: T): T; let y = foo([undefined]); y = [""];
declare function foo<T>(x: T): T; let y = foo(undefined); const s: string = y;
let y: [undefined]; y = [""];
const { p } = new P();
const { "p": p1 } = new P();
const { ["p"]: p1 } = new P();
const { [kp]: p1 } = new P();
const nm = "q"; const { [nm]: p1 } = new P();
let x: number; ({ p: x } = new P());
let x: number; ({ "p": x } = new P());
let x: number; ({ ["p"]: x } = new P());
let x: number; ({ [kp]: x } = new P());
let x: number; const nq = "q"; ({ [nq]: [{ a: x }] } = new P());
let x: number; ([{ a: { [kp]: x } }] = [{ a: new P() }]);
function f({ ["p"]: x }: P) {}
let x: number; ({ x = undefined } = ab as { x?: number });
let x: number; ({ x: x = undefined } = ab as { x?: number });
let x: number; ({ y: x = undefined } = ab as { y?: number });
let x: number; ({ x = "s" } = ab as { x?: number });
let x: number; [x = undefined] = [1];
let x: number; [x = undefined] = [] as number[];
let x: number; for ({ x = undefined } of [ab as { x?: number }]) print(1);
let [a, b, c] = t2;
let [a, b, c] = u2;
let [a, b, c, d] = t2;
let a, b, c; [a, b, c] = t2;
let a: string | boolean, b: number | undefined, c: undefined; [a, b, c] = t2;
let a: string | boolean, b: number | undefined, c: undefined; [a, b, c = 1] = t2;
function f([a, b, c]: T2) {}
const { 2: c } = t2;
type T22 = T2[2]; type T21 = T2[1];
type T42 = T4[2]; type T22 = ([boolean] | [string, number])[2];
const c = t2[2];
let a = { s = 5 };
let s = 1; let a = { s = 5 };
let a = { s = "x" }; const n: number = a;
let a = { s: { t = 5 } };
print({ s = nope });
const { ...a: b } = o;
const { ...a: { b } } = o;
const { ...a: b, c } = o as never;
const { x, ...a: b = 1 } = o;
function f({ ...a: b }: { x: number }) {}
function f(...{ 0: a = 1, ...rest: rest }: [number, string]) {}
function b(...[...foo = []]: string[]) { }
function b(...[...foo]: string[]) { const n: number = foo; }
function b([...foo = []]: string[]) { }
function b(...[x, ...foo = []]: string[]) { }
const b = (...[...foo = []]: string[]) => { };
for (let [a, b] in []) {}
for (const [a] in o) print(a);
for (const { length } in o) print(length);
for (let [] in o) print(1);
for (const [a = 1] in o) print(a);
for (const {} in o) print(1);
for (const a in o) print(a);
let { [str]: a } = o;
let { ["a" + ""]: a, ...r } = o;
let { ["a" + ""]: a, x, ...r } = o; const n: number = r;
let r: { x: number; y: number }; ({ ["a" + ""]: r, ...r } = o);
let r: { x: number; y: number }; ({ x: r, ...r } = o);
let r: { x: number; y: number }; ({ [str as "x"]: str, ...r } = o);
let rest: { b: { y: number } }; let x: number; ({ x, ...rest.b } = o);
let x: number; let rest: { b: string }; ({ x, ...rest.b + rest.b } = o);
let x: number; ({ x, ...1 } = o);
let { x } = { x: 1, ...o, ["k" + ""]: 1 };
let { x } = { x: 1, ["k" + ""]: 1 };
let { x } = { x: 1, ["k"]: 1 };
let { x } = { x: 1, [str]: 1 };
let { x } = { x: 1, [1]: 1 };
let x: number; ({ x } = { x: 1, [str]: 1 });
let [{ x }] = [{ x: 1, [str]: 1 }];
function f({} = ab.a, [] = ab.b) {}
function f([] = ab.b) {}
function f({ p: {} = ab.a } = {} as { p?: number }) {}
function f({ p: {} = ab.a } = ab as any) {}
function f({ p: {} = ab.a }: { p?: number }) {}
function f({ p: {} = ab.a }) {}
function f({ p: [] = ab.b }) {}
const { p: {} = ab.a } = {} as { p?: number };
declare function an(): undefined | { d: string }; (({ [an()?.d]: c = "" }) => { let a; })();
declare function an(): undefined | { d: string }; const f = ({ [an()?.d]: c = "" }) => { };
declare function an(): undefined | { d: string }; const f = ({ [an()?.d]: c }) => { };
declare function an(): string; const f = ({ [an()]: c }) => { };
declare function an(): string; function f({ [an()]: c }) { };
function f({ [str]: c }) { } f({}); f({ a: 1 });
