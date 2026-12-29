// A function of the other file, which has properties, in a list: which name `map<U>` gets there may hang on what was read before.
import { made, second } from "./b";
export function firsts() { return [second].map(s => [s.order, s.of(1)] as const); }
export function first() { return "first"; }
first.order = 1;
first.of = <U extends defined>(x: U) => [x, made(x)];
export const wrong: number = [first, first].map(s => s.of("a"));
