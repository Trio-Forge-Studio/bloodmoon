// `f<T>` without a call.
export {};
declare function one<T>(x: T): T;
declare function plain(x: number): number;
declare function limited<T extends string>(x: T): T;
declare function some<T, U = string>(x: T, y: U): [T, U];
declare function over<T>(x: T): T;
declare function over<T, U>(x: T, y: U): U;
declare class Box<T> { constructor(value: T); value: T; }
declare const either: { <T>(x: T): T } | { (x: string): string };
declare const o: { f<T>(x: T): T; g: <T>(x: T) => T; plain: number };
declare const flag: boolean;
declare const v: unknown;
// ---
const a: number = one<number>;
const a = one<number>; a("x");
const a = one<number>; const b: string = a(1);
const a = plain<number>;
const a = one<number, string>;
const a = limited<number>;
const a = some<number>; a(1, 2);
const a = some<number, number>; a(1, "x");
const a = some<number, number, number>;
const a = over<number>; a("x");
const a = over<number, string>; const b: number = a(1, "a");
const a = over<number, string, boolean>;
const a = Box<number>; new a("x");
const a = Box<number>; const b: string = new a(1).value;
const a = Box<number, string>;
const a = either<number>;
const a = o.g<number>; a("x");
const a = o.plain<number>;
const a = o.f<number>;
const a = one<number>.name;
const a = one<number>?.name;
const a = one<Missing>;
const a = one<number>⏎a("x");
let a = one<number>; a = one<string>;
let a = (one<number>); a("x");
const a = v instanceof Box<number>;
const a = v instanceof (Box<number>);
const a = flag ? one<number> : one<string>; a(1);
const a = [one<number>, one<string>]; const b: number = a;
type A = typeof one<number>; const a: A = plain; const b: A = "x"; // wording: the message
type A = typeof plain<number>;
type A = typeof limited<number>;
type A = ReturnType<typeof one<string>>; const a: A = 1;
type A = InstanceType<typeof Box<string>>; const a: A = new Box(1);
const a = Map<string, number>;
const a = new (Map<string, number>)();
class C extends Box<number> { m() { const s: string = this.value; } }
class C extends (Box<number>) { m() { const s: string = this.value; } }
class C extends Box<number>⏎{ m() { const s: string = this.value; } }
const a = one<LuaTuple<[number, string]>>;
const a = one<number> + 1;
const a = one<number>; const b = a<string>;
some<number>(1, 2);
some<number, number, number>(1, 2);
some<>(1, 2);
const a = one?.<number>("x");
