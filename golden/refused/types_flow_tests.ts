// What TypeScript's own tests of control flow and type guards found: conformance/controlFlow and
// conformance/expressions/typeGuards.
class Foo { private p!: string }
interface AConstructor { new (): Made }
interface Made { foo: string }
declare const Made: AConstructor;
declare const flag: boolean;
declare const text: string | undefined;
declare const place: 0 | 1;
declare const three: readonly [9, 0, 5];
declare const holder: { foo: string | number | undefined } | undefined;
class Pair<T> {
	either<K extends keyof T>(...args: [K, number] | [unknown, string]): void {}
	one<K extends keyof T>(...args: [K, number]): void {}
}

// ---
if (known) {} const known = { fn: () => true }.fn();
const obj = { fn: () => true }; if (known) {} const known = obj.fn(); const n: string = known;
const obj = { fn: () => true }; const a = obj.fn(); const b = a; if (b) { const s: string = obj.fn(); }
declare const x: Made | string; if (x instanceof Made) { x.foo; } else { x.foo; }
declare const x: any; if (x instanceof Made) { x.foo; }
declare const x: Foo | string; if (x instanceof Foo) { x.foo; } else { x.foo; }
declare const x: string | Foo; declare function make(): void; if (x instanceof make) { x.foo; } else { x.foo; }
declare const x: unknown; declare const maker: { prototype: Foo }; if (x instanceof maker) { x.foo; }
declare const x: string | Foo; if (typeof x === "Object") { print(x); }
declare const x: string | number; if (typeof x !== "Number") { print(x); }
declare const x: unknown; const word: "string" = typeof x;
declare const x: unknown; const word: string = typeof x; const other: number = typeof x;
switch (typeof holder?.foo) { case "string": holder.foo; break; case "number": holder.foo; break; case "undefined": holder.foo; break; default: holder.foo; }
switch (typeof holder?.foo) { case "string": case "undefined": holder.foo; break; }
switch (typeof holder?.foo) { case "string": case "number": holder.foo; const n: number = holder.foo; }
class T { throw(): never { throw "x"; } } class S extends T { err(): never { super.throw(); } }
class T { static stop(): never { throw "x"; } } class S extends T { static err(): number { super.stop(); } }
class T { go(): void {} } class S extends T { err(): never { super.go(); } }
type Kids = { main?: { kids: Record<string, Kids> } }; function f(o: Kids) { for (const key in o.main?.kids) { o.main.kids[key]; } o.main.kids; }
function f(o: { a: number } | undefined) { for (const key in o) { o.a; } o.a; }
function f<T>(item: { [P in keyof T]: T[P] }) { for (const key in item) { const value = item[key]; const n: number = value; } }
function f<T extends object>(item: T) { for (const key in item) { const k: number = key; const value: number = item[key]; } }
function f(item: { a: number }) { for (const key in item) { const k: number = key; item[key]; } }
const { [place]: item } = three; const n: 1 = item;
const item = three[place]; const n: 1 = item;
declare const far: 0 | 7; const item = three[far];
declare const keys: 0 | "length"; const item = three[keys]; const n: string = item;
let a: 0 | 1 | 2 = 1; const [{ [a]: b } = [9, a = 0, 5] as const] = []; const bb: 0 = b;
function f<T>(pair: Pair<T>, key: keyof T) { pair.either(key, 0); pair.one(key, 0); pair.either(key, "a"); pair.either("b", 0); }
const re = /a/g; re.exec("xxx"); const n: number = re;
const f = async function* () { yield 1; }; const n: number = f();
async function* f(): AsyncGenerator<number> { yield "a"; } async function* g(): Generator<number> { yield 1; } async function* h(): Promise<number> { yield 1; }
const o: { go(k: string): AsyncGenerator<number, void, unknown> } = { async *go(k) { const n: number = k; yield "a"; } };
class B { m?(): void; n(): void {} } class D extends B { go() { super.m && super.m(); super.m(); super.n && super.n(); } }
class B { check(value: unknown): asserts value {} self(): asserts this {} } class D extends B { go(x: unknown) { super.check(typeof x === "string"); this.self(); super.self(); const n: number = x; } }
class B { check(value: unknown): asserts value {} } class D extends B { go(x: string) { super.check(false); x; const n: number = x; } }
class W { get p(): this is string { return true; } set p(x: this is string) {} own: this is W; } let g: this is string; type T = asserts x is string;
interface W { own: this is string; new (x: unknown): x is string; [key: string]: x is string; } let made: new (x: unknown) => asserts x;
class C { constructor(x: unknown): x is string { return true; } } class D { constructor() { return 1; } } class E { a!: number; constructor() { return { a: "b" }; } }
const o = { flag! }; const p = { a?() {}, b!: 1, c!() {} };
declare function isFoo(x: unknown): x is Foo; const f: (x: unknown) => x is string = isFoo; const g: (x: unknown, y: unknown) => y is Foo = isFoo;
declare function vouch(x: unknown): asserts x is Foo; const f: (x: unknown) => asserts x is string = vouch;
class C { own(): this is Foo { return true; } } const f: (x: unknown) => x is Foo = new C().own; const g: { own(x: unknown): x is Foo } = new C(); const h: { own(): this is string } = new C();
type A = { 'a': string; 'b-c': string; "d": string; f: string }; const a: A = {}; const b: { 'a': string } = {}; declare const v: { x: { a: { "k": 1 } } }; const c: { 'x': { 'a': { "k": 2 } } } = v;
declare const v: { a: number }; const a: { 'a'?: string } = v; const b: { 'a': string } = v; class C { private a = 1; } const c: { 'a': number } = new C();
type Either = { tag: "a" } | { tag: "b"; foo: number }; const f = <T extends Either>(x: T) => { x.foo; if ("foo" in x) x.foo; if (x.tag === "b") x.foo; };
function f(o: readonly [string | number], p: [string | number]) { const s = typeof o[0] === "string"; if (s) { const t: string = o[0]; } const q = typeof p[0] === "string"; if (q) { const t: string = p[0]; } }
class C { a!: number; constructor(p: unknown) { if (p) return new C(1); if (p === 1) return; if (p === 2) return { a: 1 }; return p as string; } }
function f<T>(q: (a: [T, number] | [unknown, string]) => void) { const t: ["b", 0] = ["b", 0]; q(t); const w: [1, number] = [1, 2]; const y: [string, number] | [boolean, string] = w; const z: [string] | [boolean, string] = w; }
function f<T, K extends keyof T>(o: T, k: K) { const v = o[k]; if (typeof v === "function") { v.nothing; } }
declare const f: Foo | (() => void) | {}; if (typeof f === "function") { const n: number = f; }
type Either = { tag: "a" } | { tag: "b" }; function f<T extends Either>(x: T) { x(); const n: number = x; }
