// Declarations of one name of which only some are exported, and names in brackets that ask for a type parameter.
// ---
namespace N { }⏎export namespace N {}
export namespace N { export const a = 1 }⏎namespace N { export const b = 1 }
namespace P { export type A = 1 }⏎export namespace P { export const a = 1 }
export enum K { A }⏎namespace K { export const z = 1 }
export namespace O { export enum E { A }⏎enum E { B = 1 }⏎export namespace P {}⏎const P = 1; }
export var v = 1;⏎var v: number;
export let [w, { u }] = [1, { u: 1 }];⏎namespace w { export let q = 1 }⏎const u = 1;
const v = 1;⏎export const v = 2;
type H = 1;⏎export type H = 2;
export type H = 1;⏎type H = 2;
interface F {}⏎export function F() {}⏎export namespace F { export type A = 1 }⏎export const x: number = "a";
export function g() {}⏎interface g {}⏎namespace g { export const a = 1 }
export default interface A { a: 1 }⏎interface A { b: 1 }
export default class B { }⏎namespace B { export type T = 1 }⏎interface B { }
export default function f() {}⏎namespace f { export const a = 1 }
function f<T>() { return "a" as const }⏎export class C<T> { [f<T>()]() { return 1 } }
function f<T>() { return "a" as const }⏎export const D = class<T> { [f<T[]>()]() { return 1 } };
interface I<T> { [(1 as T)]: 1 }⏎export type X = I<string>;
function f<T>() { return "a" as const }⏎export class C<T> { m() { return class { [f<T>()]() { return 1 } } } }⏎export const x: number = "a";
function f<T>() { return "a" as const }⏎export class C<T> { [((): "b" => { function g<T>(t: T) { return t }; g(1); return "b" })()]() { return 1 } t!: T }⏎export const x: number = "a";
export function f(): void;⏎function f(a: number): void;⏎export function f() {}
function f(): void;⏎export function f(a?: number): void {}⏎export interface f {}
namespace M { export let x = 2; }⏎namespace M { let x = "a"; export const y: number = x }
namespace M { export class P { a = 1 } }⏎namespace M { class P { b = 1 }⏎export const y: number = new P().b; new P().a }
namespace M { export interface I { a: 1 } }⏎namespace M { interface I { b: 1 }⏎export const y: I = { b: 1 }; export const z: I = { a: 1 } }
namespace M { export enum E { A } }⏎namespace M { enum E { B }⏎export const y = E.B; export const z = E.A }
namespace M { export function f(): number }⏎namespace M { function f(): string { return "" }⏎export const y: number = f() }
