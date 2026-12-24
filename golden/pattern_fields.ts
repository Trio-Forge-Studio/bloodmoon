// Fields without a type that the constructor gives one by taking a value apart.
declare function use(n: number): LuaTuple<[number, string, (x: number) => void]>;
export class A {
	motor;
	binding;
	set;
	constructor() {
		[this.motor, this.binding, this.set] = use(1);
	}
	go() {
		this.set(this.motor);
		return this.binding.size();
	}
}
export class C {
	a;
	b;
	constructor(pair: [number, string]) {
		[this.a, this.b] = pair;
	}
	go() {
		return this.a + this.b.size();
	}
}
