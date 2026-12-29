// rules: @typescript-eslint/no-unsafe-declaration-merging
interface A {}
class A {}
class B {}
interface B {
	a: number;
}
interface B {
	b: number;
}
interface Generic<T> {
	a: T;
}
class Generic<T> {}
interface Two {}
interface Two {}
interface WithFunction {}
function WithFunction() {}
interface WithConst {}
const WithConst = 1;
class WithSpace {}
namespace WithSpace {
	export const a = 1;
	interface Inside {}
	class Inside {}
	interface A {}
}
export interface Shown {}
export class Shown {}
export function f() {
	interface Local {}
	class Local {}
	class A {}
	return class B {};
}
declare global {
	interface Everybodys {}
	class Everybodys {}
}
declare class Ambient {}
interface Ambient {}
interface All {}
class All {}
namespace All {}
export default class {}
abstract class Abstract {}
interface Abstract {}
