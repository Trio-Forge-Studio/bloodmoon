// The `infer T extends X` of conditions that a function hands on, where TypeScript's text says the same again.
declare class Box<T> {
	value: T;
}
declare function given<T>(x: T): T extends () => (infer R extends string) ? R : "none";
declare function made<T>(x: T): T extends new () => (infer R extends string) ? R : "none";
declare function twice<T>(x: T): T extends () => () => (infer R extends string) ? R : "none";
declare function givenKeys<T>(x: T): T extends () => (infer R extends keyof T) ? R : "none";
declare function givenList<T>(x: T): T extends () => (infer R extends string)[] ? R : "none";
declare function said<T>(x: T): T extends (x: unknown) => x is (infer R extends string) ? R : "none";
declare function taken<T>(x: T): T extends (x: infer R extends string) => void ? R : "none";
declare function alone<T>(x: T): T extends infer R extends string ? R : "none";
declare function last<T>(x: T): T extends number | (infer R extends string) ? R : "none";
declare function met<T>(x: T): T extends { a: 1 } & (infer R extends string) ? R : "none";
declare function list<T>(x: T): T extends (infer R extends string)[] ? R : "none";
declare function tuple<T>(x: T): T extends [infer R extends string, ...number[]] ? R : "none";
declare function boxed<T>(x: T): T extends Box<infer R extends string> ? R : "none";
declare function member<T>(x: T): T extends { a: () => infer R extends string } ? R : "none";
declare function method<T>(x: T): T extends { a(x: T): infer R extends string } ? R : "none";
declare function called<T>(x: T): T extends { (): infer R extends string }[] ? R : "none";
declare function free<T>(x: T): T extends { (): infer R } ? R : "none";
declare function fits<T>(x: T): T extends infer R extends () => string ? R : "none";

export const a = <U>(x: U) => given(x);
export const b = <U>(x: U) => made(x);
export const c = <U>(x: U) => twice(x);
export const d = <U>(x: U) => givenKeys(x);
export const e = <U>(x: U) => givenList(x);
export const f = <U>(x: U) => said(x);
export const g = <U>(x: U) => taken(x);
export const h = <U>(x: U) => alone(x);
export const i = <U>(x: U) => last(x);
export const j = <U>(x: U) => met(x);
export const k = <U>(x: U) => list(x);
export const l = <U>(x: U) => tuple(x);
export const m = <U>(x: U) => boxed(x);
export const n = <U>(x: U) => member(x);
export const o = <U>(x: U) => method(x);
export const p = <U>(x: U) => called(x);
export const q = <U>(x: U) => free(x);
export const r = <U>(x: U) => fits(x);
export const held = <U>(x: U) => ({ v: given(x), w: [last(x)] });
