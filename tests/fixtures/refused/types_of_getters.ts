export {};
declare function wants(value: string): void; declare function takes(value: { total: string }): void;
interface Shape { readonly size: number; label?: string }
// ---
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; wants(count.total);
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; wants(count.name);
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; count.total = 2;
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; count.name = 2;
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; count.total();
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; takes(count);
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; const { total } = count; wants(total);
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; const o = { ...count }; o.total = "a";
const count = { get total() { return 1; }, get name() { return "a"; }, set name(value) {} }; const o = { ...count, total: "a" }; const n: number = o.total;
const s: Shape = { get size() { return 1; } };
const s: Shape = { get size() { return "a"; } };
const s: Shape = { size: 1, get label() { return 1; } };
const o = { a: 1, get b() { return this.a; } }; wants(o.b);
const o = { a: 1, get b() { return this.c; } }; // differs: as TypeScript 7.1 judges it
const o = { get a() { return this.b; }, get b() { return this.c; }, c: 1 }; wants(o.a);
const o = { get a() { return o.b; }, b: 1 }; wants(o.a);
const o = { get a() { return this.a; } };
const o = { get a() { return { b: this.a }; } };
const o = { get a() { return () => this; } }; wants(o.a().a); // wording: a function in its own type is `...`, and to TypeScript `() => ...`
const o = { set a(value) {} }; const n: string = o.a;
const o = { get a() { return "x" as const; } }; const y: "y" = o.a;
const o = { get a() { return { b: 1 }; } }; o.a.b = "x";
const o = { get a() { return 1; } } as const; o.a = 1;
const list = [{ get a() { return 1; } }, { a: "x" }]; const n: undefined = list[0].a;
let loose = "a"; const o = { [loose]: "b", get a() { return 1; } }; const n: undefined = o[loose];
let loose = "a"; const o = { get [loose]() { return 1; } }; const n: undefined = o[loose];
const o = { get a() { return 1; }, get b() { return this.a; } }; type T = (typeof o)[keyof typeof o]; const n: string = 1 as T;
const o = { get a() { print(1); } };
const o = { get a() { return 1; }, get c() { return this.a.b; } };
const o = { a: 1, get self() { return o; } } satisfies { a: number; self: any };
const o = { a: 1, get self() { return o; } } satisfies { a: number; self: any }; wants(o.self.a); // differs: a getter that reads the variable around a call or `satisfies` is taken for its function
const o: { a: number; self: unknown } = { a: 1, get self() { return o; } };
declare function same<T>(value: T): T; const o = same({ get a() { return 1; } }); wants(o.a);
