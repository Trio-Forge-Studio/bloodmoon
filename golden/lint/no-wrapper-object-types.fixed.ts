// rules: @typescript-eslint/no-wrapper-object-types
let a: boolean;
let b: object;
let c: bigint;
let d: symbol;
let e: Array<boolean | (object)>;
let f = <boolean>a;
let g: Outer.Boolean;
let h: typeof Object;
interface Extends extends Object {}
class Implements implements Boolean, Other<object> {}
export function generic<Object>(a: Object, b: boolean): Object {
	return a;
}
namespace Own {
	interface Symbol {}
	let a: Symbol;
}
let i: boolean, j: object;
