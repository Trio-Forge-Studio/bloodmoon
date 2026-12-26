// rules: @typescript-eslint/no-duplicate-type-constituents
namespace N { export interface I { x: number } }
interface A { a: number }
interface B { b: number }
interface C<T> { c: T }
type Same = A;
type Text = string;
type Both = A | B;
type T01 = A | A;
type T02 = A | B | A;
type T03 = A | (A);
type T04 = A | ((A)) | B;
type T05 = A | Same;
type T06 = Same | A;
type T07 = string | Text | "a";
type T08 = "a" | 'a';
type T09 = 1 | 1.0 | 2;
type T10 = A | (B | A);
type T11 = A | (A | B);
type T12 = (A | B) | (B | A);
type T13 = A | B | (A | B);
type T14 = Both | A | B;
type T15 = Both | Both;
type T16 = A & A;
type T17 = A & B & (A & B);
type T18 = (A & B) | (A & B);
type T19 = (A | A) & B;
type T20 = (A | A)[] | A;
type T21 = C<A> | C<A> | C<B>;
type T22 = C<A> | C<Same>;
type T23 = (() => void) | (() => void);
type T24 = { x: 1 } | { x: 1 };
type T25 = { x: 1 } | { x: 1 | 1 };
type T26 = [A, B] | [A, B] | [B, A];
type T27 = N.I | N.I;
type T28 = N.I | N . I;
type T29 = undefined | null | undefined;
type T30 = true | boolean | false | true;
type T31 = any | any;
type T32 = Missing | Missing;
type T33 = Missing | Lost | A;
type T34 = keyof A | "a";
type T35 = `a` | "a";
type T36 = `${string}a` | `${string}a`;
type T37 = A[] | Array<A>;
type T38 = readonly A[] | ReadonlyArray<A>;
type T39 = typeof T | typeof T;
type T40 =
	| A
	| B
	| A;
type T41 = | A | A;
type T42 = A | /* one */ A /* two */ | B;
type T43 = A // one
	| A;
type T44 = A|A|B;
type T45<X> = X | X | X[];
type T46<X> = X extends A | A ? B | B : A & A;
type T47 = never | never | A;
type T48 = unknown | unknown;
type T49 = A["a"] | number;
declare const T: number;
declare enum E { One, Two }
type T50 = E.One | E.One | E.Two | E;
let x: A | A | undefined;
function f(a?: string | undefined, b?: undefined | string, c?: string | (undefined | number), d: string | undefined = "a", e?: Both | undefined | undefined): A | A { return undefined!; }
const g = (a?: string | undefined, b?: (string | undefined)) => a ?? b;
type F = (a?: string | undefined) => void;
type G = new (a?: string | undefined) => A;
interface H { (a?: A | undefined): void; new (a?: A | undefined): A; m(a?: A | undefined): void; p?: A | undefined; q: (a?: A | undefined) => void }
class K { constructor(a?: A | undefined, private b?: A | undefined) {} m(a?: A | undefined) {} p?: A | undefined }
declare function h(a?: A | undefined, ...rest: Array<A | A>): void;
function o({ a }?: { a?: A | undefined } | undefined): void;
function o(x?: undefined | undefined): void {}
type U = undefined;
function p(a?: A | U): void {}
type L = [a?: A | undefined];
type T51 = A[] | Same[];
type T52 = C<A>[] | C<Same>[];
type T53 = (a: C<A> | C<Same>) => void;
type T54 = [A] | [Same] | readonly Same[] | readonly A[];
type T55 = Array<A> | Array<Same> | C<C<A>> | C<C<Same>>;
let y: C<A> | C<Same> | A[] | Same[] | [A] | [Same];
let z: C<Both> | C<A | B> | Both[] | (A | B)[];
type Any1 = string & {};
type T56 = string | (string & {});
type T57 = Any1 | string | Any1;
type T58 = (string & {}) | (string & {});
type T59 = number | ({} & number) | (number & { a: 1 });
type T60 = (string & {}) | ({} & string);
type Given<T> = T;
type T61 = Given<string & {}> | string;
type T62 = Given<string & {}> | (string & {});
type T63 = string | NonNullable<string>;
declare const open: string & {};
type T64 = typeof open | string | Any1;
