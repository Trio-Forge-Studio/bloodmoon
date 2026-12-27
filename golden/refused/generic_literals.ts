declare const flag: boolean; declare function there<V>(value: V): NonNullable<V>; declare function text<V>(value: V): V extends string ? V : 0; declare function boxed<V>(value: V): [V] extends [string] ? V : 0; declare function other<V>(value: V): V extends string ? 1 : V; declare function always<V>(value: V): V extends unknown ? V : 0;
// ---
let a = there(1); a = 2;
let a = there(true); a = flag;
let a = there(flag ? 1 : undefined); a = 2;
const a: "a" = there("a"); const b: "b" = there("a");
const a: "a" = text("a");
const a = text("a"); const b: "a" = a;
const a = boxed("a"); const b: "a" = a;
const a = always("a"); const b: "b" = a;
const a = other(1); const b: 2 = a;
export {}; type Text<T> = T extends string ? (T extends "b" ? 1 : T) : 0; declare function named<V>(value: V): Text<V>; const a = named("a"); const b: "a" = a;
