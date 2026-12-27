interface Named { label: string }
interface Holder { item?: Named; list?: number[]; cb?: (n: number) => void }
declare const n: number | undefined;
declare const h: Holder;
declare function lookup<T extends object = object>(): T;
declare function wanted<T>(): T;
// ---
h.item = lookup();
h.item ??= lookup();
h.list = wanted(); const v: 9 = h.list;
h.cb = n => { const v: 9 = n; };
class C { item?: Named; own; m() { this.item = lookup(); this.own = lookup(); } } export { C };
class C { count = 1; m() { this.count = wanted(); this["count"] = wanted(); } } export { C };
class C { #item?: Named; m() { this.#item = lookup(); return this.#item; } } export { C };
