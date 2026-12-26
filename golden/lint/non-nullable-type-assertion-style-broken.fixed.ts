// rules: @typescript-eslint/non-nullable-type-assertion-style
// fixes differ: some calls would get another type, lines would grow together, and comments would be lost.
interface A { a: number; m(): void; f: () => void }
declare let x: string | undefined;
declare const sure: string;
declare const list: string[] | undefined;
declare const a: A | undefined;
declare function get(): A | undefined;
declare function make<T>(): T | undefined;
declare function find<T>(key: string, other?: T): T | undefined;
declare function named<T extends keyof Instances>(name: T): Instances[T] | undefined;
declare function other<T extends keyof Instances, U extends Instance = Instances[T]>(name: T): U | undefined;
const c01 = make()!;
const c02 = find("a")!;
const c03 = find("a", sure)!;
const c04 = (make() ?? get())!;
const c05 = named("Part")!;
const c06 = other("Part")!;
const c07 = x! /* three */;
const c08 = x!;
const c09 = x!;
const c10 = (sure === "a" ? "a" : undefined)!;
const c11 = a?.m as () => void;
const c12 = a?.f as () => void;
const c13 = a?.["m"] as () => void;
(x!) = "a";
[(x!)] = ["a"];
function f<T extends string | undefined, U extends string>(t: T, u: U, v: U | undefined) { t!; v as string; v!; return x!; }
class K<T extends A | undefined> { t!: T; m() { return this.t!; } }
const d1 = x!
(sure);
const d2 = list!
[0];
const d3 = get()!
`a`;
const d4 = x!
/* one */ (sure);
const d5 = x!
- 1;
const d6 = x!;
(sure);
sure
(a ?? get()) as A;
function g() { returnx!; }
