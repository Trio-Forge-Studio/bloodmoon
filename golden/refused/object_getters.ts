export {};
const read = { get key(): "key" { return "key"; }, get many(): number { return 1; } };
const both = { get key(): "key" { return "key"; }, set key(value) {}, set only(value: number) {}, get late() { return 1; }, set late(value: number) {} };
declare function wants(value: string): void; declare function takes(value: { key: number }): void;
// ---
const o = { [read.key]: 1 }; wants(o.key);
class A { [read.key] = 1; } wants(new A().key);
wants(read.many);
wants(read.key); wants(both.key); wants(both.only);
wants(both.late);
takes(read);
takes(both);
read.key = "key"; both.key = "key"; both.late = "late";
read.key();
const { key, many } = read; wants(key); wants(many);
const o = { set a(v: number) {} }; const n: string = o.a;
const o = { get a(): number { return this.b; }, b: 1 }; const n: string = o.a;
const o = { get a(): number { return o.a; } }; wants(o.a);
const o = { get a(): number { return "a"; } };
const o = { ...read, many: "x" }; wants(o.many); const n: number = o.key;
const o = { get [read.key](): number { return 1; } }; wants(o.key);
const o = { get a() { return 1; } }; const n: string = o.a; // wording: Bloodmoon takes a getter without a written type for its function
