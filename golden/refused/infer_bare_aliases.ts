// An alias that stands for a generic one without type arguments has a name of its own.
type Names<K extends string = string, T = number> = { [P in K]: T };
type Either<K = string, T = number> = K | T | undefined;
type Pair<K = string, T = number> = [K, T];
type Held<T = number> = { of: T };
type Picks<T = "a"> = T extends string ? { yes: T } : { no: T };
interface Face<T = number> { t: T }
// ---
type A = Names; export const a: null = undefined as unknown as A;
type A = Either; export const a: null = undefined as unknown as A;
type A = Pair; export const a: null = undefined as unknown as A;
type A = Held; export const a: null = undefined as unknown as A;
type A = Picks; export const a: null = undefined as unknown as A;
type A = Face; export const a: null = undefined as unknown as A;
type A = Names; type B = A; export const a: null = undefined as unknown as B;
type A = Held; type B = Held; export const a: null = undefined as unknown as A; export const b: null = undefined as unknown as B; export const c: null = undefined as unknown as Held;
type A = Held; type B = A[]; export const a: null = undefined as unknown as B;
type A = Held; export const b: A = undefined as unknown as Held<string>; // wording: the arguments speak, though the two go by different aliases
type A = Names<"x">; type B = Picks<"b">; type C = Pair<"x">; export const a: null = undefined as unknown as A; export const b: null = undefined as unknown as B; export const c: null = undefined as unknown as C;
export function f() { type A = Held<string>; type L<T = 1> = { l: T }; type B = L; type C = Pair; const a: null = undefined as unknown as A; const b: null = undefined as unknown as B; const c: null = undefined as unknown as C; return [a, b, c]; }
export function f() { type A = Held; type B = Names; const a: null = undefined as unknown as A; const b: null = undefined as unknown as B; return [a, b]; }
