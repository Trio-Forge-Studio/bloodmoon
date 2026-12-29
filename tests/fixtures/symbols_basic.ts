export {};
declare const tag: unique symbol;
declare const other: unique symbol;
declare const loose: symbol;
interface Tagged { [tag]: number; name: string; }
const t: Tagged = { [tag]: 1, name: "a" };
print(t[tag], t.name);
t[tag] = 3;
const got = t[tag];
print(got);
const o = { [other]: "x" };
print(o[other]);
let s: symbol = tag;
s = loose;
print(s);
const k: { [K in typeof tag]: string } = { [tag]: "m" };
print(k[tag]);
const m = new Map<symbol, number>();
m.set(tag, 1);
print(m.get(loose));
class C { [tag] = 1; [other]() { return 2; } }
const made = new C();
print(made[tag], made[other]());
print(tag as unknown as string);
type Sym = typeof tag;
const y: Sym = tag;
print(y);
interface Name { readonly _nominal_x: unique symbol; v: number }
declare const nm: Name;
print(nm.v);
print(Symbol, Symbol.iterator);
const own = { [Symbol.iterator]: 1, [loose]: 2 };
print(own);
if (loose) print(typeOf(loose), loose !== tag);
