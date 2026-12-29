// rules: @typescript-eslint/no-unsafe-function-type
let a: Function;
let b: Array<Function>;
let c: Function | undefined;
let d = a as Function;
let e: (Function);
let f: () => Function;
let g: typeof Function;
let h: Outer.Function;
let i: Function[];
interface Extends extends Function {}
abstract class Implements implements Function, Other<Function> {}
class ExtendsToo extends Function {}
export function generic<Function>(a: Function): Function {
	return a;
}
export function generic2<T extends Function = Function>(a: Function): asserts a is Function {}
namespace Own {
	type Function = () => void;
	let a: Function;
}
let j: Function;
switch (a as Function) {
	case 1:
		type Function = 1;
		let a: Function;
}
type K = { [K in keyof Function]: Function };
