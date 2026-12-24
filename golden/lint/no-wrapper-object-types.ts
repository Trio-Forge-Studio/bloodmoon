// rules: @typescript-eslint/no-wrapper-object-types
let a: Boolean;
let b: Object;
let c: BigInt;
let d: Symbol;
let e: Array<Boolean | (Object)>;
let f = <Boolean>a;
let g: Outer.Boolean;
let h: typeof Object;
interface Extends extends Object {}
class Implements implements Boolean, Other<Object> {}
export function generic<Object>(a: Object, b: Boolean): Object {
	return a;
}
namespace Own {
	interface Symbol {}
	let a: Symbol;
}
let i: boolean, j: object;
