class Base {
	method() {
		return 1;
	}
	callback = () => 1;
	static make() {
		return 1;
	}
	static run = () => 1;
}
interface Shape {
	area(): number;
	draw: () => void;
}
interface Loose {
	either: (() => void) | undefined;
	bound(this: void): void;
}
abstract class Plan {
	abstract step(): void;
	abstract done: () => void;
}
declare const flag: boolean;
// ---
class A1 { x = 1; }
class A2 { new() {} }
class A3 { new = 1; }
class A4 { "new" = 1; }
class A5 { static new = 1; }
class A6 { static new() {} }
class A7 { __index = 1; }
class A8 { __index() {} }
class A9 { constructor(public __index: number) {} }
class A10 { ["new"] = 1; }
class A11 { __tostring() { return "a"; } }
class A12 { static __call() {} }
class A13 { __add = 1; }
class A14 { "__mode"() {} }
class A15 { __iter() {} }
class A16 { ["__eq"]() {} }
class A17 { x() {} static x() {} }
class A18 { x = 1; static x() {} }
class A19 { x() {} static x = 1; }
class A20 { x = 1; static x = 1; }
class A21 extends Base { static method() {} }
class A22 extends Base { make() {} }
class A23 { get x() { return 1; } }
class A24 { set x(value: number) {} }
class A25 { static get x() { return 1; } }
class A26 { accessor x = 1; }
class A27 { static accessor x = 1; }
class A28 extends Base { method = () => 1; }
class A29 extends Base { method = function (this: Base) { return 1; }; }
class A31 extends Base { callback = () => 2; }
class A32 implements Shape { area() { return 1; } draw = () => {}; }
class A33 implements Shape { area = () => 1; draw = () => {}; }
class A34 implements Shape { area() { return 1; } draw() {} }
class A35 implements Loose { either() {} bound() {} }
class A36 implements Loose { either = () => {}; bound = () => {}; }
class A37 implements Loose { either = () => {}; bound(this: void) {} }
class A38 extends Plan { step() {} done = () => {}; }
class A39 extends Plan { step = () => {}; done = () => {}; }
class A40 { nil = 1; end() {} }
class nil {} // missed: it goes by another name in Luau
class self {} // missed: it goes by another name in Luau
class end {} // missed: it goes by another name in Luau
class _G {} // missed: it goes by another name in Luau
const A41 = class nil {}; // missed: it goes by another name in Luau
const A42 = class { new() {} };
class A43 { constructor(nil: number) {} } // missed: it goes by another name in Luau
class A44 { constructor(private end: number) {} } // missed: it goes by another name in Luau
class A45 { #x = 1; }
class A46 { #x() {} }
class A47 { static #x = 1; }
class A48 { "a b"() {} }
class A49 { 1 = 1; }
class A50 { 1() {} }
class A51 { constructor(); constructor(x?: number) {} }
class A52 { x(): void; x(a?: number) {} }
class A53 extends (flag ? Base : Base) {}
class A54 { constructor() { return; } }
class A55 { constructor() { return new A55(); } }
class A56 { static { print(1); } }
class A57 { static { const nil = 1; } } // missed: it goes by another name in Luau
class A58 { [key: string]: number; }
class A59 { toString() { return "a"; } }
class A60 { toString = () => "a"; }
class A61 { x = 1; ; y = 2; }
const A62 = Base.prototype;
new Base().method;
const { method } = new Base();
Base.make;
new Base()["method"];
class A63 { x = this.y; y() {} }
class A64 { prototype = 1; }
class A66 { static name = 1; static length = 2; }
function mix<T extends new (...args: any[]) => object>(B: T) { return class extends B { constructor(...args: any[]) { super(...args); } }; }
