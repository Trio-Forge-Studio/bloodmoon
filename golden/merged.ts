interface Bag<T> { a: T; }
interface Bag<T> { b: T; c(x: T): void; }
declare const bag: Bag<string>;
export const s: string = bag.b;
bag.c("x");
class Box<T> { constructor(public v: T) {} get(): T { return this.v; } }
interface Box<T> { w?: T; }
const box = new Box(1);
export const n: number | undefined = box.w;
interface More<T> { a: T; }
interface More<T, U = string> { b: U; }
declare const more: More<number>;
export const m: string = more.b;
interface Low<T> { a: T; }
interface Low<T extends string> { b: T; }
declare const low: Low<"x">;
export const l: "x" = low.b;
