declare const o: { a?: number; b: string };
declare const u: { kind: 1; one: number } | { kind: 2; two?: string } | undefined;
declare const v: { one: number } | { two?: string } | { [key: string]: boolean };
declare const w: { one: number } | { two?: string };
declare const e: object;
declare const s: string;
declare const n: number;
declare const m: string | undefined;
declare const b: boolean;
declare const list: number[];
// ---
{ "a" in s; }
{ "a" in n; }
{ b in o; }
{ m! in o; }
{ m in o; }
{ "one" in u; }
{ if ("one" in w) w.two; }
{ if ("one" in w) w.one.foo; }
{ if (!("one" in w)) w.one; }
{ if ("two" in w) w.one; }
{ if (!("two" in w)) w.foo; }
{ if ("one" in v) v.foo; } // wording: the message
{ if ("other" in w) w.foo; } // wording: the message
{ if ("b" in o) o.foo; }
{ if (!("b" in o)) o.foo; }
{ if (!("a" in o)) o.foo; }
{ if ("x" in e) { const y: string = e.x; } }
{ if ("x" in e) e.y; } // wording: the message
{ if (s in o) o.foo; }
{ if (0 in list) list.foo; }
{ if ("size" in list) list.foo; }
{ const k = "two"; if (k in w) w.one; }
{ if ("a" in o && o.foo) print(1); }
{ const z = "one" in w ? w.two : w.one; }
{ const z: string = "a" in o; }
{ "a" in { a: 1 }; ("a" in 1); }
{ while (!("one" in w)) { w.one; } }
{ null in o; }
{ "a" in undefined; }
declare const two: [number, string]; two.length = 2;
declare const two: [number, string]; const three: 3 = two.length;
declare const two: LuaTuple<[number, string]>; two.length = 2;
declare const some: [number] | [number, string]; if (some.length === 2) some[1].foo;
class Shaped { x = 1; } Shaped.prototype = undefined!;
class Shaped { x = 1; } Shaped.prototype.y;
class Shaped<T> { x!: T; } Shaped.prototype.x.anything;
