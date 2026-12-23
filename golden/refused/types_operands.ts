type Str<T extends string> = T;
type Num<T extends number> = T;
type Key<T, K extends keyof T> = T[K];
type List<T extends readonly unknown[]> = T["size"];
type Has<T extends { a: string }> = T["a"];
type Two<A, B extends A> = [A, B];
interface Box<T extends string> { value: T }
interface Part { name: string; size: number }
declare class Holder<T extends string> { value: T }
// ---
type T01 = Str<number>;
type T02 = Str<"a">;
type T03 = Box<1>;
type T04 = Box<"a">[];
type T05<T> = Str<T>;
type T06<T extends string> = Str<T>;
type T07<T> = T extends string ? Str<T> : never;
type T08<T> = T extends string ? never : Str<T>;
type T09<T> = [T] extends [string] ? Str<T> : never;
type T10<T> = T extends string ? Box<T>[] : never;
type T11<T, K> = K extends keyof T ? Key<T, K> : never;
type T12<T, K> = Key<T, K>;
type T13<T, K> = T[K];
type T14<T, K extends keyof T> = T[K];
type T15<T, K> = K extends keyof T ? T[K] : never;
type T16<T> = T["a"];
type T17<T extends { a: number }> = T["a"];
type T18<T> = T extends { a: unknown } ? T["a"] : never;
type T19 = Key<Part, "name">;
type T20 = Key<Part, "none">; // wording: shown without its alias
type T21 = Part["none"];
type T22<T> = { [K in T]: 1 };
type T23<T extends string> = { [K in T]: 1 };
type T24<T> = { [K in keyof T]: Key<T, K> };
type T25<T> = { [K in keyof T]: Str<K> }; // wording: the lines that say why
type T26<T> = { [K in keyof T as T[K]]: 1 }; // wording: the lines that say why
type T27<T> = { [K in keyof T as K & string]: Str<K & string> };
type T28<T> = `${T}`;
type T29<T extends string | number> = `${T}`;
type T30<T> = T extends string ? `a${T}` : never;
type T31<T> = Uppercase<T>;
type T32<T> = Uppercase<T & string>;
type T33 = [a?: string, b: number];
type T34 = [...string[], ...number[]];
type T35 = [...string[], number?];
type T36 = [string?, ...number[]];
type T37<T> = [...T];
type T38<T extends unknown[]> = [...T, ...T];
type T39 = [...string];
type T40 = [string?, number];
type T41<T = string, U> = T | U;
type T42<T extends string = number> = T;
type T43<T extends string = "a"> = T;
type T44 = infer U;
type T45<T> = T extends (infer U)[] ? Str<U> : never;
type T46<T> = T extends (infer U extends string)[] ? Str<U> : never;
type T47<T> = T extends readonly unknown[] ? List<T> : never;
type T48<T> = T extends { a: string } ? T extends { b: number } ? Has<T> : 1 : 2;
type T49 = Two<string, number>;
type T50 = Two<string, "a">;
type T51<T> = keyof T extends string ? Str<keyof T> : never;
type T52<T extends unknown[]> = T[number];
type T53<T extends unknown[]> = T["length"];
type T54<T extends Part> = Str<T["name"]>;
type T55<T extends Part> = Str<T["size"]>; // wording: the lines that say why
type T56<T extends Part, K extends keyof T> = T[K] extends string ? Str<T[K]> : never;
type T57<T extends Part, K extends keyof T> = Str<T[K]>; // wording: the lines that say why
type T58 = { a: Str<1>; b(x: Num<"a">): void };
type T59 = (x: Str<2>) => Num<3>;
interface T60 { a: Str<1> }
interface T61 extends Box<1> {}
function t62<T extends string = 1>(x: T) { print(x); }
function t63(x: Str<1>) { print(x); }
const t64: Box<2> | undefined = undefined;
const t65 = 1 as unknown as Num<"a">;
class T66 { a?: Str<1>; m(): Str<2> | undefined { return undefined; } }
class T67<T extends string> { a?: Str<T>; b?: Num<T> }
type T68 = Holder<1>;
class T69 extends Holder<1> {}
type T70<T> = T extends string ? { [K in T]: Str<K> } : never;
type T71<T> = Exclude<keyof T, string>;
type T72<T> = Record<T, 1>;
type T73<T> = Pick<T, "a">;
type T74<T> = Omit<T, "a">;
type T75<T> = Parameters<T>;
type T76<T> = T extends Callback ? Parameters<T> : never;
type T77<T> = ReturnType<T>;
type T78 = LuaTuple<string>;
type T79<T extends Record<string, number>> = Num<T[string]>;
type T80<T extends Part> = { [K in keyof T]: T[K] extends string ? Str<T[K]> : Num<T[K]> }; // wording: the lines that say why
type T81<T, K extends keyof T, L extends keyof T[K]> = T[K][L];
type T82<T, K extends keyof T, L> = T[K][L];
type T83<A extends unknown[], B extends unknown[]> = List<[...A, ...B]>;
type T84<T> = List<T[]>;
type T85<T> = Has<{ a: T }>;
type T86<T> = T extends string ? Has<{ a: T }> : never;
