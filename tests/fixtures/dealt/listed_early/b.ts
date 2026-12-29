import { first, firsts } from "./a";
export function seconds() { return [first].map(f => [f].map(g => [g.order, g.of(f.order), firsts()] as const)); }
export function made<T extends defined>(x: T) { return { x, all: [second].map(s => s.order) }; }
export function second() { return 2; }
second.order = "2";
second.of = <T extends defined>(x: T) => [first].map(f => f.of(x));
export const wrong: string = [second].map(s => s.of(first));
