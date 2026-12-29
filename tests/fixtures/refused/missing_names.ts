// Names and properties that are not there, and what TypeScript takes them for.
export {};
declare const o: { alpha: number; beta: number; get(key: string): number };
declare const plain: { alpha: number; beta: string };
declare const text: string;
declare const key: string;
declare const n: number;
declare const list: number[];
declare const map: Map<string, number>;
declare const either: { kind: "a"; first: number } | { kind: "b"; second: number };
declare const later: Promise<{ value: number }>;
declare const sym: unique symbol;
class Base { shown = 1; private hidden = 1; static made = 1; static count() { return 1; } }
interface Shape { side: number }
enum Num { First, Second }
enum Word { First = "a" }
const enum Fixed { First }
namespace Space { export const inner = 1; export type Kind = string; export namespace Deep { export type Leaf = number } }
// ---
o.alpah;
o.gamma;
o.Alpha;
plain["alpah"];
plain["gamma"];
plain[key];
plain[n];
plain[1];
plain[sym];
plain[true];
plain[undefined];
plain[o];
plain[Num.First];
plain[Word.First]; // wording: the message
({ a: 1 })["b"];
({ a: 1 })[key];
const lit = { a: 1 }; lit["b"];
const lit2 = { a: 1 }; lit2[key];
o[key];
o[key] = 1;
map["a"];
map["a"] = 1;
list["a"];
list["siez"];
list[key];
text["a"];
text[key];
Num["Frist"];
Num[key];
Word["Frist"];
Word[key];
Fixed["Frist"];
Fixed[key];
plain[text as "alpha" | "gamma"];
plain[text as "gamma" | "delta"];
plain[text as "alpha" | undefined];
new Base().shwon;
new Base().hiden;
new Base().made;
new Base()["made"];
Base.conut();
either.first;
either.kidn;
either.other;
later.value;
later.valeu;
text.padStart(1);
text.at(0);
text.sizee();
list.flat();
list.at(0);
list.lenght;
map.gte("a");
sym.description;
prnt(1);
text1;
Text;
nothingLikeIt;
conts;
let a1: Stirng;
let a2: strng;
let a3: Shpae;
let a4: nothing;
let a5: Bsae;
let a6: Base1;
Shape;
Shpae;
const s1 = { txt };
const s2 = { nothingLikeIt };
console.log(1);
document.title;
$("a");
describe("a", () => {});
it("a", () => {});
require("a");
process.exit();
module.exports = 1;
Buffer;
Bun;
new WeakRef(o);
Reflect.get(o, "a");
Proxy;
BigInt(1);
JSON.stringify(o);
Object.create(o);
window;
globalThis.window;
setTimeout(() => {}, 1);
Atomics;
Intl;
let b1: Atomics;
let b2: Buffer;
let b3: Proxy;
let b4: console;
class C1 { foo = 1; m() { foo; } }
class C2 { foo = 1; m() { bar; } }
class C3 { static foo = 1; m() { foo; } }
class C4 { static foo = 1; static m() { foo; } }
class C5 { foo = 1; static m() { foo; } }
class C6 { foo = 1; m = () => foo; }
class C7 { foo = 1; m() { function g() { foo; } } }
class C8 { foo = 1; m() { const g = () => foo; } }
class C9 extends Base { m() { shown; } }
class D1 extends Base { m() { count(); } }
class D2 { constructor(private foo: number) {} m() { foo; } }
class D3 { foo = 1; m() { class E { n() { foo; } } } }
class D4 { static foo = 1; m() { class E { n() { foo; } } } }
class D5 { foo = 1; m(a: typeof foo) {} }
class D6 { foo = 1; [foo] = 2; }
class D7 { get foo() { return 1; } m() { foo; } }
const E1 = class { static foo = 1; m() { foo; } };
const E2 = { foo: 1, m() { foo; } };
let c1: Space.Kidn;
let c2: Space.Nothing;
let c3: Spcae.Kind;
let c4: Nowhere.Kind;
let c5: Shape.side;
let c6: Shape.other;
let c7: Space.Deep.Laef;
let c8: Space.Deep.Nothing;
let c9: Space.Kind.Nothing;
let d1: Num.Frist;
let d2: Num.Nothing;
let d3: Base.shown;
Space.innre;
Space.nothing;
Space.Kind;
import d4 = Space.innre;
import d5 = Space.nothing;
import d6 = Nowhere.inner;
export { oo };
export { nowhere };
aa; ab; ac; ad; ae; af; ag; ah; ai; aj; prnt; // differs: as TypeScript 7.1 judges it
const f = 1; prnt; { const prnt2 = 1; prnt; }
function f1(valeu: number) { return value; }
function f2() { return value1; const value2 = 1; }
type T1 = keyof Shpae;
type T2<Item> = Itme;
let d7: Array<Shpae>;
class D8 extends Bsae {}
class D9 implements Shpae {}
interface I1 extends Shpae {}
new Bsae();
await1;
