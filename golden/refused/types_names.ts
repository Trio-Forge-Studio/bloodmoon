// What errors call the types in them.

type Dir = "left" | "right";
type Maybe<T> = T | undefined;
type Loose<T> = { [K in keyof T]?: T[K] };
type Pair<A, B = A> = [first: A, second: B];
type Plain = [number, string];
type Both = { a: number } & { b: string };
type Item<T> = T extends Array<infer U> ? U : T;
type Callback<T> = (value: T) => void;
type Again<T> = Maybe<T>;
type Same = Dir;
interface Part { name: string; size: number }
interface Uses { status: Promise.Status; dir: Dir; pick?: Maybe<Dir> }
interface Table { readonly [row: string]: number }
declare const tag: unique symbol;
declare const other: unique symbol;
declare const uses: Uses;
declare const text: string;
// ---
const x: Dir = 1;
const x: "left" | "right" = 1;
const x: Dir | undefined = 1;
const x: Maybe<Dir> = 1;
const x: Maybe<string> = 1;
const x: Again<string> = 1;
const x: Same = 1;
const x: Loose<Part> = 1;
const x: Loose<Loose<Part>> = 1;
const x: Pair<number> = 1;
const x: Plain = 1; // wording: shown without its alias
const x: Both = 1;
const x: Callback<Dir> = 1;
const x: Item<Dir[]> = 1;
const x: keyof Part = 1;
const x: keyof Part | undefined = 1;
const x: Table = 1;
const x: { [row: string]: number } = 1;
const x: { [K in Dir]: number } = 1;
const x: Array<Dir> = 1;
const x: { a: Dir; b?: Dir } = 1;
const x: (d: Dir, e?: Dir) => Dir = 1;
const x: typeof tag = 1;
const x: number = uses.status;
const x: number = uses.dir;
const x: number = uses.pick;
if (tag === other) print(1);
function f<T>(x: Item<T>) { const y: number = x; } // wording: the lines that say why
function f<T>(x: Loose<T>) { const y: number = x; }
function f<T>(x: Maybe<T>) { const y: number = x; }
function f<T extends Part>(x: keyof T) { const y: number = x; }
async function f<T>(x: T) { const y: number = await x; } // wording: the lines that say why
function f(d: Dir) { if (d === "up") print(1); }
function f(d: Maybe<Dir>) { if (d) { const y: number = d; } }
function f(d: Dir) { if (d !== "left") { const y: number = d; } }
function f(...rest: [a: Dir, b?: number]) {} const x: number = f;
function f(x: Maybe<Part>) { x.name; }
const x: Dir = "up";
const x: Dir = text;
class Box<T extends Dir> {} const x = new Box<"up">();
const x: Record<Dir, number> = { left: 1 };
const x: Partial<Part> = { size: "a" };
