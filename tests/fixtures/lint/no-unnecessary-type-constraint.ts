// rules: @typescript-eslint/no-unnecessary-type-constraint
export function one<T extends any>(a: T) {}
export function two<T extends unknown, U extends any, V extends (unknown)>(a: T, b: U, c: V) {}
export const three = <T extends any>(a: T) => a, four = <T extends any,>(a: T) => a, five = function <T extends unknown>(a: T) {};
export class Six<T extends any = 1> { seven<U extends unknown>(a: T, b: U) {} }
export interface Eight<const in out T extends any> { <U extends any>(a: T): U; new <U extends any>(): U; nine<U extends unknown>(): U }
export type Ten<in T extends any> = (a: T) => <U extends any>(b: U) => new <V extends unknown>() => V;
export function eleven<const T extends unknown>(a: T) {}

// Bounds, and types that stand in no list of parameters.
export function twelve<T, U extends T, V extends object, W extends any[], X extends unknown | 1, Y = any>(a: T, b: U, c: V, d: W, e: X, f: Y) {}
export type Thirteen<T> = T extends [infer U extends unknown, infer V extends any] ? { [K in any]: [U, V] } : { [K in keyof T]: any };
