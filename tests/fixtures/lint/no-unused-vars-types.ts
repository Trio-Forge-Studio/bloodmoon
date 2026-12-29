// rules: @typescript-eslint/no-unused-vars
import { Imported, ImportedToo } from "a";
import type { TypeOnly } from "a";
declare function use(...args: Array<unknown>): number;

interface Alone {}
interface Itself {
	next: Itself;
}
type Tree = { left: Tree };
type Loose = 1;
interface Needed {}
export type Needs = Needed;
interface Merged {}
interface Merged {
	b: number;
}

// Names of values that only types ask for.
const onlyType = 1;
type A = typeof onlyType;
const alsoValue = 1;
use(alsoValue);
export type B = typeof alsoValue;
function onlyFunc() {}
export type C = typeof onlyFunc;
class OnlyClass {}
export type D = OnlyClass;
export type E = typeof Imported;
export type F = typeof TypeOnly;
let writtenType = 1;
writtenType = 2;
export type G = typeof writtenType;
export function same(param: number): typeof param {
	return 1;
}
export function is(value: unknown): value is string {
	return true;
}
export function asserts(value: unknown): asserts value {}

// A value and a type of one name.
const Pair = 1;
type Pair = number;
export type H = Pair;
const Pair2 = 1;
type Pair2 = number;
use(Pair2);
const Pair3 = 1;
export type Pair3 = number;
export const Pair4 = 1;
type Pair4 = number;

// Parameters of types.
export function generic<T, U>(a: T) {
	return a;
}
export type Gen<T, U> = T;
export interface GenFace<T> {}
export class GenClass<T, U> {
	a!: U;
	method<V>() {}
}
type Mapped = { [K in "a"]: 1 };
export type Mapped2 = { [K in "a"]: K };
export type Infers<T> = T extends Array<infer U> ? 1 : 2;
export type InfersToo<T> = T extends Array<infer U> ? U : 2;
export type Calls = (a: number, b: string) => void;
export type Builds = new (a: number) => void;
export interface Members {
	method(a: number): void;
	(b: number): void;
	new (c: number): Members;
	[key: string]: unknown;
	set value(v: number);
}
export abstract class Abstract {
	abstract method(a: number): void;
}

// What only declares.
declare const ambient: number;
declare function ambientFunc(a: number): void;
declare class AmbientClass {
	method(a: number): void;
}
declare namespace Ambient {
	const inside: number;
	function insideFunc(a: number): void;
	interface Face {}
	namespace Deep {
		type X = 1;
	}
}
declare namespace Closed {
	const inside: number;
	const shown: number;
	export { shown };
}
declare module "somewhere" {
	const a: number;
	class B {}
}
declare global {
	interface Window {}
	const thing: number;
	function thingToo(): void;
}
declare enum AmbientEnum {
	A,
}
namespace NotAmbient {
	interface Hidden {}
	export interface Shown {}
}
