// Generic types that lead back to each other with another argument: how their parameters count shows in what fits.
interface Node<T> { value: T; group: Group<T> }
interface Group<T> { parent: Node<T[]> }
// `f` leads back to a type that is still being measured, which says nothing of `T`. So `value` alone decides.
interface Held<T> { value: T; f: (x: Given<T[]>) => void }
interface Given<T> { a?: Held<T[]> }
interface Self<T> { value: T; f: (x: Self<T[]>) => void }
type Chain<T> = { next: Link<T[]> };
type Link<T> = { back?: Chain<() => T>; take: (x: T) => void };

declare function group(x: Group<string>): number;
declare function group(x: unknown): string;
declare function held(x: Held<string>): number;
declare function held(x: unknown): string;
declare function given(x: Given<string>): number;
declare function given(x: unknown): string;
declare function self(x: Self<string>): number;
declare function self(x: unknown): string;
declare function chain(x: Chain<string>): number;
declare function chain(x: unknown): string;
declare function chain_ok(x: Chain<"ok">): number;
declare function chain_ok(x: unknown): string;
declare const [a, b, c, d]: [Group<number>, Group<"ok">, Held<"ok">, Held<number>];
declare const [e, g, h]: [Given<"ok">, Self<"ok">, Self<number>];
declare const [i, j]: [Chain<"ok">, Chain<string>];
print(group(a) + 1, group(b) + 1);
print(held(c) + 1, held(d) + 1);
print(given(e) + 1);
print(self(g) + 1, self(h) + 1);
print(chain(i) + 1, chain(j) + 1, chain_ok(j) + 1);
export {};
