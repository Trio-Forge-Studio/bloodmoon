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
{ if ("one" in w) w.two; } // differs: the message or its place
{ if ("one" in w) w.one.foo; } // differs: the message or its place
{ if (!("one" in w)) w.one; } // differs: the message or its place
{ if ("two" in w) w.one; } // differs: the message or its place
{ if (!("two" in w)) w.foo; } // differs: the message or its place
{ if ("one" in v) v.foo; } // differs: the message or its place
{ if ("other" in w) w.foo; } // differs: the message or its place
{ if ("b" in o) o.foo; } // differs: the message or its place
{ if (!("b" in o)) o.foo; } // differs: the message or its place
{ if (!("a" in o)) o.foo; } // differs: the message or its place
{ if ("x" in e) { const y: string = e.x; } } // differs: the message or its place
{ if ("x" in e) e.y; } // differs: the message or its place
{ if (s in o) o.foo; } // differs: the message or its place
{ if (0 in list) list.foo; } // differs: the message or its place
{ if ("size" in list) list.foo; } // differs: the message or its place
{ const k = "two"; if (k in w) w.one; } // differs: the message or its place
{ if ("a" in o && o.foo) print(1); } // differs: the message or its place
{ const z = "one" in w ? w.two : w.one; } // differs: the message or its place
{ const z: string = "a" in o; } // differs: the message or its place
{ "a" in { a: 1 }; ("a" in 1); }
{ while (!("one" in w)) { w.one; } } // differs: the message or its place
{ null in o; }
{ "a" in undefined; }
declare const two: [number, string]; two.length = 2;
declare const two: [number, string]; const three: 3 = two.length; // differs: the message or its place
declare const two: LuaTuple<[number, string]>; two.length = 2;
declare const some: [number] | [number, string]; if (some.length === 2) some[1].foo; // differs: the message or its place
class Shaped { x = 1; } Shaped.prototype = undefined!;
class Shaped { x = 1; } Shaped.prototype.y; // differs: the message or its place
class Shaped<T> { x!: T; } Shaped.prototype.x.anything;
