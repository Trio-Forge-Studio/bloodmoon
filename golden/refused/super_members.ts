export {};
declare class Base {
	get read(): number;
	get both(): number;
	set both(value: number);
	field: number;
	accessor kept: number;
	method(): number;
}
class Held { constructor(private own: number, public open: number) {} }
class Named { name = 1; }
class Renamed extends Named { constructor(public name = 2) { super(); } }
// ---
class A extends Held { a() { return super.own + super.open; } }
class A extends Renamed { a() { return super.name + super.other; } }
class A extends Named { a() { return super.name; } b() { super.name = 1; } }
class A extends Base { a() { return super.read + super.both + super.kept + super.method(); } b() { super.both = 1; return super.field; } }
