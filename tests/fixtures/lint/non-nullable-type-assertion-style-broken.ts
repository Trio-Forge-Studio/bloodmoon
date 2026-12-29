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
const c01 = make() as A;
const c02 = find("a") as A;
const c03 = find("a", sure) as string;
const c04 = (make() ?? get()) as A;
const c05 = named("Part") as Part;
const c06 = other("Part") as Part;
const c07 = x /* one */ as /* two */ string /* three */;
const c08 = x as // one
	string;
const c09 = <string>/* one */x;
const c10 = (sure === "a" ? "a" : undefined) as "a";
const c11 = a?.m as () => void;
const c12 = a?.f as () => void;
const c13 = a?.["m"] as () => void;
(x as string) = "a";
[(x as string)] = ["a"];
function f<T extends string | undefined, U extends string>(t: T, u: U, v: U | undefined) { t as string; v as string; v as U; return x as string; }
class K<T extends A | undefined> { t!: T; m() { return this.t as A; } }
const d1 = x as string
(sure);
const d2 = list as string[]
[0];
const d3 = get() as A
`a`;
const d4 = x as string
/* one */ (sure);
const d5 = x as string
- 1;
const d6 = x as string;
(sure);
sure
(a ?? get()) as A;
function g() { return<string>x; }
