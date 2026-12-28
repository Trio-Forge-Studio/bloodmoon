// What an assignment asks of its value: the type written for a property, without the `undefined` of its `?`.
export {};
interface Named { label: string }
interface Holder { item?: Named; read?: Named | undefined; plain: Named; list?: Array<string> }
declare function lookup<T extends object = object>(): T;
declare function wanted<T>(): T;
declare function wrap<T>(value: T): { value: T };
class Reply<T extends string | number> { value!: T; }
declare function create<Ctor extends new () => unknown, R extends InstanceType<Ctor>>(ctor: Ctor): R;
declare const h: Holder; declare const hs: Array<Holder>; declare function holder(): Holder; declare const key: "item";
// ---
class Container<T extends string | number> { item?: Reply<T>; initialize() { this.item = create(Reply); } } export { Container };
class Container { item?: Named; getLabel() { if (!this.item) this.item = lookup(); return this.item.label; } } export { Container };
h.item = lookup(); // missed: TypeScript 7.1 takes it
h["item"] = lookup(); // missed: TypeScript 7.1 takes it
h[key] = lookup(); // missed: TypeScript 7.1 takes it
hs[0].item = lookup(); // missed: TypeScript 7.1 takes it
hs[1 + 1].item = lookup();
holder().item = lookup();
holder()[key] = lookup();
(h.item) = lookup(); // missed: TypeScript 7.1 takes it
(h).item = lookup();
h!.item = lookup();
h.item ??= lookup();
h.item ||= lookup();
h.item &&= lookup();
holder().read = lookup(); // missed: TypeScript 7.1 takes it
holder().plain = lookup();
class C { static own?: Named; #item?: Named; h: Holder = {} as Holder; m() { this.#item = lookup(); this.h.item = lookup(); return this.#item; } } C.own = lookup(); export { C }; // differs: as TypeScript 7.1 judges it
class C { item?: Named; m() { this["item"] = lookup(); const me = this; me.item = lookup(); } } export { C }; // missed: TypeScript 7.1 takes it
class C { item?: Named; } class D extends C { m() { this.item = lookup(); } } export { D };
class C { item?: Named; m(this: Holder | C) { this.item = lookup(); } } export { C }; // missed: TypeScript 7.1 takes it
interface A extends Holder { a: 1 } interface B extends Holder { b: 1 } declare function either(): A | B; either().item = lookup();
interface A { item?: Named } interface B { item?: { label: string; n?: 1 } } declare function either(): A | B; either().item = lookup(); // missed: TypeScript 7.1 takes it
interface Box<T> { item?: T } declare function box<T>(value: T): Box<T>; box({ label: "a" }).item = lookup(); box("a").item = lookup();
declare function part(): Partial<Named & Holder>; part().item = lookup(); part().plain = lookup(); // missed: TypeScript 7.1 takes it
class C { item?: Named; m(n: number) { for (let i = 0; i < n; i++) { if (this.item) { print(this.item.label); } this.item = lookup(); } return this.item!.label; } } export { C };
class C { item?: Named; m(n: number) { while (true) { const label: string = this.item ? this.item.label : ""; if (label === "a") { break; } this.item = lookup(); } } } export { C };
class C { count = 1; at?: number; m() { this.count = wanted(); this.at = wanted(); const n: never = this.at; } } export { C }; // wording: as TypeScript 7.1 says it
class C { item?: { value: number }; m() { const got = this.item = wanted(); const n: never = got; } } export { C }; // wording: as TypeScript 7.1 says it
class C { mode?: { value: "a" | "b" }; m() { this.mode = wrap("a"); const n: never = this.mode; } } export { C };
class C { cb?: (n: number) => void; m() { this.cb = n => { const s: never = n; }; this.cb ??= n => { const s: never = n; }; } } export { C };
class C { get item(): Named | undefined { return undefined; } set item(v: Named | undefined) {} m() { this.item = lookup(); } } export { C }; // differs: as TypeScript 7.1 judges it
class C { constructor(public item?: Named) {} m() { this.item = lookup(); } } export { C }; // missed: TypeScript 7.1 takes it
