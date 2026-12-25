// A method that uses only some of the type parameters around it is told of once.
// ---
interface Pair<A, B> { first(value: A): void; second: B }⏎declare const pair: Pair<string, 1> | Pair<string, 2>;⏎export const wrong: number = pair.first;
interface Pair<A, B> { get<T extends A>(value: T): T; get<T extends A>(value: T, count: number): T[]; second: B }⏎declare const pair: Pair<string, 1> | Pair<string, 2>;⏎export const wrong: number = pair.get;
interface Pair<A, B> { first(value: A): void; second: B }⏎interface Pair<A, B> { third: B }⏎declare const pair: Pair<string, 1> | Pair<string, 2>;⏎export const wrong: number = pair.first;
