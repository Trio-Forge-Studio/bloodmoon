// What can be called on a class or an interface is gathered once and kept: asked before its bases
// are known, by several arguments, through `this`, and again after a call that failed. The same for index signatures.
interface Base<T> { (n: number): string; tag: T }
interface Maker<T> { new (n: number): T; tag: string }
interface Plain extends Base<number> {}
interface More extends Plain { (s: string, t: string): boolean }
interface Fluent { (n: number): this; set(n: number): this }
interface Fluenter extends Fluent { extra: number }
declare const plain: Plain;
declare const more: More;
declare const fluenter: Fluenter;
// ---
const a: number = plain(1); const b: number = plain(1);
plain("x"); plain("y");
const a: number = more(1); const b: number = more("a", "b"); more(true);
const a: string = fluenter(1); const b: string = fluenter(1).set(2); fluenter(1).extra.foo;
declare const own: Own;⏎const early = () => own(1);⏎interface Own extends Base<typeof early> {}⏎const a: number = own(1); const b: number = early;
type Asked = Other extends (n: number) => infer R ? R : "no";⏎interface Own extends Base<Asked> {}⏎interface Other extends Base<Own> {}⏎declare const other: Other; declare const own: Own;⏎const a: number = own.tag; const b: number = other(1); const c: number = own(1); const d: string = other.tag;
interface Left extends Base<Right> { left: ReturnType<Right> }⏎interface Right extends Base<Left> { right: ReturnType<Left> }⏎declare const left: Left;⏎const a: number = left(1); const b: number = left.tag.right; const c: number = left.tag.tag.left;
declare const Built: Maker<{ value: number }>;⏎class Made extends Built { own = 1 }⏎new Made("x"); new Made("y"); const a: string = new Made(1); const b: string = new Built(1);
interface Two<T> { (x: T): T; new (x: T): T[] }⏎interface Number2 extends Two<number> {}⏎interface Both<T> extends Two<T> {}⏎declare const n: Number2; declare const s: Both<string>; declare const b: Both<boolean>;⏎n("x"); s(1); b(1); new n("x"); new s(1); new b(1); const x: string = b(true); const y: string = new b(true);
interface Later { (n: number): string }⏎declare const later: Later;⏎const a: number = later(1); later("s");⏎interface Later { (s: string): boolean }⏎const b: number = later("s"); later(true);
function one<T>(x: T) { interface In { (y: T): T } const f = undefined! as In; return f; }⏎const a: string = one(1)(2); const b: number = one("x")("y"); one(1)("x"); one("x")(1);
function one(x: number) { interface In extends Base<typeof x> {} return undefined! as In; }⏎function two(x: string) { interface In extends Base<typeof x> { (s: string): number } return undefined! as In; }⏎const a: number = one(1).tag; one(1)("x"); const b: number = two("x").tag; two("x")(true);
declare const u: Plain | More; const a: number = u(1); u("a", "b"); u(true); const b: number = u(2);
declare const u: Plain & Fluent; const a: number = u(1); u("a"); const b: number = u(2);
function f<T extends Plain>(x: T, y: T["tag"]) { const a: string = x(1); const b: number = x(1); x("s"); const c: string = y; }
const p: (n: number) => number = plain; const q: (n: number) => number = more; const r: (s: string, t: string) => string = more; const s: () => string = plain;
const p: new (n: number) => string = plain; new plain(1); new (undefined! as Maker<string>)("x");
interface Bad extends Base<Missing> {}⏎declare const bad: Bad;⏎const a: number = bad(1); const b: number = bad(1);
interface Bad extends Missing { (n: number): string }⏎declare const bad: Bad;⏎const a: number = bad(1); const b: number = bad("x");
interface Round extends Round2 { (n: number): string }⏎interface Round2 extends Round { (s: string): number }⏎declare const round: Round;⏎const a: number = round(1); const b: string = round("x"); round(true);
interface Bound<T extends (n: number) => string> { (n: number): string; tag: T }⏎interface Own extends Bound<Own> {}⏎declare const own: Own;⏎const a: number = own(1); const b: string = own.tag(1); own.tag("x");
interface Bound<T extends (n: number) => string, U extends T = T> { (n: number): string; tag: U }⏎interface Own extends Bound<Own> {}⏎interface Next extends Own { (s: string): boolean }⏎declare const next: Next;⏎const a: number = next(1); const b: number = next("x"); next(true);
interface Own extends Base<Own[]>, Fluent {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.set(1); own("x"); own.tag[0]!("x");
interface Own extends Base<Partial<Own>> {}⏎declare const own: Own;⏎const a: number = own(1); own.tag.tag = 1;
interface Own extends Base<Own | Plain> {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag(1); own.tag("x");
interface Own extends Base<Own & Fluent> {}⏎declare const own: Own;⏎const a: number = own(1); const b: string = own.tag; own.tag("x");
interface Own extends Base<Wrap<Own>> {}⏎type Wrap<T extends (n: number) => string> = { held: T; made: ReturnType<T> };⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag.made; own.tag.held("x");
interface Own extends Base<(x: Own) => ReturnType<Own>> {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag(own); own.tag(1);
interface Own extends Base<{ [K in "x" | "y"]: ReturnType<Own> }> {}⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.tag.x;
class Made extends (undefined! as Maker<Made[]>) { own = 1 }⏎new Made("x"); const a: string = new Made(1); const b: number = new Made(1).own; new (undefined! as Maker<Made>)("x");
class Outer<T extends Maker<object>> { constructor(public held: T, n: number) {} }⏎interface Shop extends Maker<Outer<Shop>> {}⏎declare const Shop: Shop;⏎class Inner extends Shop {}⏎new Inner("x"); const a: number = new Inner(1).held; new (new Inner(1).held)("x");
interface Row<T> { [at: number]: string; tag: T }⏎interface Ind extends Row<Ind[]> { more: Ind[0] }⏎declare const ind: Ind;⏎const a: number = ind[1]; const b: number = ind.more; const c: number = ind.tag[0]![2];
interface Row<T> { [at: number]: string; tag: T }⏎interface Ind extends Row<{ x: Ind[number] }> {}⏎declare const ind: Ind;⏎const a: number = ind[1]; const b: number = ind.tag.x;
interface Row<T> { [at: number]: string; tag: T }⏎interface Ind extends Row<{ [K in "x" | "y"]: Ind[number] }> {}⏎declare const ind: Ind;⏎const a: number = ind[1]; const b: number = ind.tag.x;
interface Row<T> { [at: number]: string; tag: T }⏎interface Left extends Row<Right> { left: Right[1] }⏎interface Right extends Row<Left> { right: Left[1] }⏎declare const left: Left;⏎const a: number = left[1]; const b: number = left.tag.right; const c: number = left.tag.tag.left; const d: number = left.tag[0];
interface Row<T> { [at: number]: string; tag: T }⏎declare const ind: Ind;⏎const ahead = () => ind[1];⏎interface Ind extends Row<typeof ahead> {}⏎const a: number = ind[1]; const b: number = ahead;
interface Bound<T extends { [at: number]: string }> { [at: number]: string; tag: T }⏎interface Ind extends Bound<Ind> {}⏎declare const ind: Ind;⏎const a: number = ind[1]; const b: number = ind.tag[1]; const c: { [at: number]: number } = ind;
interface Round extends Round2 { [at: number]: string }⏎interface Round2 extends Round { [at: string]: string }⏎declare const round: Round;⏎const a: number = round[1]; const b: number = round["x"];
declare const key: string;⏎class Named { [key] = 1; f() { return this.foo; } }⏎const c = new Named().foo; const a: { q: 1 } = new Named().foo; const b: { q: 1 } = new Named().f();
interface Ind { a: string; [at: string]: Down["b"] }⏎interface Down extends Ind {}⏎declare const down: Down; declare const ind: Ind;⏎const a: number = down.b; const b: number = ind.b; // differs: roblox-ts keeps for good that Down had no index while that of Ind was read
interface Ind { a: string; [at: string]: Down[string] | string }⏎interface Down extends Ind { more: 1 }⏎declare const down: Down; declare const ind: Ind;⏎const a: number = ind.b; const b: number = down.b; // differs: roblox-ts keeps for good that Down had no index while that of Ind was read
interface Ind<T> { a: T; [at: string]: T | Ind<string>["b"] }⏎declare const ind: Ind<string>; declare const other: Ind<number>;⏎const a: number = ind.b; const b: boolean = other.b; // differs: roblox-ts keeps for good that Ind<string> had no index while that of Ind was read
type Has<T> = T extends { [at: number]: string } ? 1 : 2;⏎interface Ind { [at: number]: string; [at: string]: string | Has<Ind> }⏎declare const ind: Ind;⏎const a: boolean = ind[1]; const b: boolean = ind.b; const c: { [at: number]: boolean } = ind;
type Has<T> = T extends { [at: number]: string } ? { x: "p" } : { x: "q" };⏎declare const has: Has<Ind>;⏎interface Ind { [at: number]: string; [has.x]: string }⏎declare const ind: Ind;⏎const a: number = ind[1]; const b: number = ind.p; const c: number = ind.q; // differs: the index is not known here while the names of Ind are read
type Can<T> = T extends (n: number) => string ? { x: "p" } : { x: "q" };⏎declare const can: Can<Own>;⏎interface Own { (n: number): string; [can.x]: string }⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.p; const c: number = own.q;
type Can<T> = T extends (n: number) => string ? { x: "p" } : { x: "q" };⏎declare const can: Can<Own>;⏎interface Own extends Base<number> { [can.x]: string }⏎declare const own: Own;⏎const a: number = own(1); const b: number = own.p; const c: number = own.q; // differs: roblox-ts asks for the names of Own before it knows what Own extends
class Up { c?: string }⏎class Ind extends Up { b?: number; [at: number]: Ind[keyof Ind] }⏎const a: keyof Ind = "c"; const b: keyof Ind = "z"; declare const ind: Ind; const c: { c: number } = ind;
interface Up { c?: string }⏎interface Ind extends Up { b?: number; [at: number]: Ind[keyof Ind] }⏎const a: keyof Ind = "c"; const b: keyof Ind = "z"; declare const ind: Ind; const c: { c: number } = ind;
interface Up<T> { c?: T }⏎interface Ind extends Up<keyof Ind> { b?: number }⏎const a: keyof Ind = "c"; const b: keyof Ind = "z"; declare const ind: Ind; const c: number = ind.c;
class Up { c?: string }⏎class Ind extends Up { b?: number; [at: number]: { [K in keyof Ind]: 1 } }⏎const a: keyof Ind = "c"; const b: keyof Ind = "z"; declare const ind: Ind; const c: { b: 2 } = ind[1]; ind[1].c = 3;
type Has<T> = T extends { tag: 1 } ? 1 : 2;⏎interface Up<T> { tag: 1; held: T }⏎interface Ind extends Up<Has<Ind>> { b: 1 }⏎declare const ind: Ind;⏎const a: { tag: 1 } = ind; const b: 3 = ind.held; const c: { tag: 2 } = ind;
type Has<T> = T extends { tag: string } ? 1 : 2;⏎interface Up { tag: string }⏎interface Ind extends Up { b: number; [at: number]: Has<Ind> }⏎declare const ind: Ind;⏎const a: { tag: string } = ind; const b: 3 = ind[1]; const c: { tag: number } = ind;
type Has<T> = T extends { x: string } ? { x: "p" } : { x: "q" };⏎declare const has: Has<Ind>;⏎interface Ind { x: string; [has.x]: string }⏎declare const ind: Ind;⏎const a: { x: string } = ind; const b: { p: string } = ind; const c: { x: number } = ind;
