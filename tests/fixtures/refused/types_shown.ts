// How errors write types: by the names of aliases, and cut short when they are long.
interface Part { name: string; size: number; next?: Part }
interface Box<T, U = string> { value: T; more: U }
type List = string[];
type Many<T> = readonly T[];
type Pair = [left: number, right?: string];
type Held<T> = Box<T, T[]>;
type Plain = Part;
type Keys = keyof Part;
type Long = { alpha: number; bravo: string; charlie: boolean; delta: number[]; echo: string[]; foxtrot: Part; golf: Part[]; hotel: () => void; india: number; juliet: string; kilo: undefined };
type Letters = "alpha" | "bravo" | "charlie" | "delta" | "echo" | "foxtrot" | "golf" | "hotel" | "india" | "juliet" | "kilo" | "lima" | "mike" | "november" | "oscar" | "papa" | "quebec";
enum Mode { On, Off }
declare const part: Part;
declare const long: Long;
declare const letter: Letters;
declare const wide: { a: number; b: string; c: { d: number; e: { f: string; g: { h: boolean; i: { j: number; k: { l: string; m: { n: number } } } } } }; o: number; p: string; q: number; r: string };
// ---
const a1: List = 1;
const a2: Many<number> = 1;
const a3: Pair = 1;
const a4: Held<number> = 1;
const a5: Plain = 1;
const a6: Keys = 1;
const a7: keyof Part = "names";
const a8: List | Pair = 1;
const a9: List[] = 1;
const a10: (keyof Part)[] = 1;
const a11: Many<Many<string>> = 1;
{ const x: List = []; const y: string[] = x; const z: number = y; }
{ const x: List = []; const y: number = x; }
{ type Deep<T> = Many<Held<T>>; const x: Deep<Part> = 1; }
{ type Own = Box<number>; const x: Own = 1; }
const b1: { [name: string]: number } = 1;
const b2: { readonly [name: string]: number; readonly [at: number]: 1 } = 1;
const b3: { [at: number]: 1; [name: string]: number } = 1;
const b4: { [key: string | number]: Part } = 1;
const c1: number = ({ name, size: { }, next = part }: { name: string; size: {}; next?: Part }) => name; // wording: TypeScript repeats what the parameters say
const c2: number = ([a, , b]: number[], ...rest: string[]) => a;
const c3: number = <T extends Part, K extends keyof T>(x: T, k: K): T[K] => x[k];
const c4: number = <T>(x?: T): x is T => true;
const c5: { (x: number): string; new (x: string): Part; at<T>(x: T): T } = 1;
const c6: new <T>(x: T) => Box<T> = 1;
const c7: ((x: number) => void)[] | (() => List) = 1;
const c8: [number, (string | number)?, ...(string | Part)[]] = 1;
const c9: [(() => void)?] = 1;
const c10: (Part & { a: 1 })[] | (Part & { b: 1 }) = 1;
const c11: (Part | List) & { a: 1 } = 1;
const c12: Mode[] | Mode.On | undefined = "a";
const c13: `a${number}` | `b${Letters}` = 1;
const d1: number = long;
const d2: Long = 1;
const d3: number = letter;
const d4: number = wide;
const d5: number = [long, letter];
const d6: typeof wide = 1;
const d7: number = { a: long, b: letter, c: wide, d: { ...long }, e: { ...long }, f: { ...wide } }; // wording: TypeScript repeats how its parts are declared
const d8: number = { ...long };
const d9: number = { ...long, ...wide, lima: 1, mike: 2, november: 3, oscar: { x: 1, y: { z: 2 } } }; // wording: TypeScript repeats how its parts are declared
const d10: number = (x: { [K in keyof Long]: Long[K] }, y: Partial<Long>, z: Pick<Long, "alpha" | "bravo">) => ({ ...wide }); // wording: TypeScript repeats what the parameters say
const d11: "alpha" | "bravo" | "charlie" | "delta" | "echo" | "foxtrot" | "golf" | "hotel" | "india" | "juliet" | "kilo" | "lima" | "mike" | "november" | "oscar" | "papa" | "quebec" = 1;
const d12: [Box<{ alpha: number; bravo: string; charlie: boolean }>, Box<{ delta: number; echo: string; foxtrot: boolean }>, Box<{ golf: number; hotel: string; india: boolean }>, Box<{ juliet: number; kilo: string }>, Part] = 1;
const d13: Map<{ alpha: number; bravo: string; charlie: boolean; delta: number; echo: string; foxtrot: boolean; golf: number; hotel: string; india: boolean; juliet: number }, Map<string, { kilo: string }>> = 1;
const d14: { alpha: number; bravo: string; charlie: boolean; delta: number; echo: string; foxtrot: boolean; golf: number; hotel: string; india: boolean; juliet: number } & { kilo: string } & { lima: string } & { mike: string } & Part = 1; // wording: as TypeScript 7.1 says it
const x: undefined = (x?: number) => 1;
const f = function (x?: number) { return 1; }; const x: undefined = f; // wording: as TypeScript 7.1 says it
const x: undefined = { f(x?: number) { return 1; }, g: (x?: number) => 1 }; // wording: as TypeScript 7.1 says it
declare const f: (x?: number, y?: Part) => number; const x: undefined = f;
class A { m = (x?: number) => 1; n(x?: number) { return 1; } } const x: undefined = new A().m; const y: undefined = new A().n;
