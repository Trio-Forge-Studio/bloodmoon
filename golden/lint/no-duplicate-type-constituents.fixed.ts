// rules: @typescript-eslint/no-duplicate-type-constituents
namespace N { export interface I { x: number } }
interface A { a: number }
interface B { b: number }
interface C<T> { c: T }
type Same = A;
type Text = string;
type Both = A | B;
type T01 = A  ;
type T02 = A | B  ;
type T03 = A  ;
type T04 = A   | B;
type T05 = A  ;
type T06 = Same  ;
type T07 = string   | "a";
type T08 = "a"  ;
type T09 = 1   | 2;
type T10 = A | (B  );
type T11 = A | (  B);
type T12 = (A | B)  ;
type T13 = A | B    ;
type T14 = Both | A | B;
type T15 = Both  ;
type T16 = A  ;
type T17 = A & B    ;
type T18 = (A & B)  ;
type T19 = (A  ) & B;
type T20 = (A  )[] | A;
type T21 = C<A>   | C<B>;
type T22 = C<A> | C<Same>;
type T23 = (() => void)  ;
type T24 = { x: 1 }  ;
type T25 = { x: 1 }  ;
type T26 = [A, B]   | [B, A];
type T27 = N.I  ;
type T28 = N.I  ;
type T29 = undefined | null  ;
type T30 = true | boolean | false  ;
type T31 = any  ;
type T32 = Missing | Missing;
type T33 = Missing | Lost | A;
type T34 = keyof A  ;
type T35 = `a`  ;
type T36 = `${string}a`  ;
type T37 = A[]  ;
type T38 = readonly A[]  ;
type T39 = typeof T  ;
type T40 =
	| A
	| B
	 ;
type T41 = | A  ;
type T42 = A  /* one */  /* two */ | B;
type T43 = A // one
	 ;
type T44 = A|B;
type T45<X> = X   | X[];
type T46<X> = X extends A   ? B   : A  ;
type T47 = never   | A;
type T48 = unknown  ;
type T49 = A["a"]  ;
declare const T: number;
declare enum E { One, Two }
type T50 = E.One   | E.Two | E;
let x: A   | undefined;
function f(a?: string  , b?:   string, c?: string | (  number), d: string | undefined = "a", e?: Both    ): A   { return undefined!; }
const g = (a?: string  , b?: (string  )) => a ?? b;
type F = (a?: string  ) => void;
type G = new (a?: string  ) => A;
interface H { (a?: A  ): void; new (a?: A  ): A; m(a?: A  ): void; p?: A | undefined; q: (a?: A  ) => void }
class K { constructor(a?: A  , private b?: A | undefined) {} m(a?: A  ) {} p?: A | undefined }
declare function h(a?: A  , ...rest: Array<A  >): void;
function o({ a }?: { a?: A | undefined } | undefined): void;
function o(x?:   undefined): void {}
type U = undefined;
function p(a?: A  ): void {}
type L = [a?: A | undefined];
type T51 = A[] | Same[];
type T52 = C<A>[] | C<Same>[];
type T53 = (a: C<A>  ) => void;
type T54 = [A] | [Same] | readonly Same[] | readonly A[];
type T55 = Array<A> | Array<Same> | C<C<A>> | C<C<Same>>;
let y: C<A>   | A[]   | [A]  ;
let z: C<Both> | C<A | B> | Both[] | (A | B)[];
type Any1 = string & {};
type T56 = string | (string & {});
type T57 = Any1 | string  ;
type T58 = (string & {})  ;
type T59 = number | ({} & number) | (number & { a: 1 });
type T60 = (string & {}) | ({} & string);
type Given<T> = T;
type T61 = Given<string & {}> | string;
type T62 = Given<string & {}>  ;
type T63 = string  ;
declare const open: string & {};
type T64 = typeof open | string | Any1;
