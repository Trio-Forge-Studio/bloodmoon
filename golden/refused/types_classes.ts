class Base {
	public open = 1;
	protected kept = 2;
	private hidden = 3;
	readonly fixed = 4;
	static count = 0;
	private static secret = 1;
	protected static shared = 1;
	method() {
		return this.hidden + Base.secret;
	}
	protected guarded(other: Base) {
		return other.kept;
	}
	private closed() {}
	static make() {
		return new Base();
	}
}
class Derived extends Base {}
abstract class Abstract {
	abstract title: string;
	abstract area(): number;
	protected abstract inner(): void;
	size = 1;
}
class Locked {
	private constructor() {}
	static open() {
		return new Locked();
	}
}
class Half {
	protected constructor() {}
}
class Other {
	private hidden = 3;
	open = 1;
}
class Box<T> {
	constructor(public value: T) {}
}
interface Shape {
	area(): number;
	name?: string;
}
declare const base: Base;
declare const flag: boolean;
// ---
base.open;
base.kept; // differs: the message or its place
base.hidden; // differs: the message or its place
base.guarded(base); // differs: the message or its place
base.closed(); // differs: the message or its place
base.fixed = 5; // differs: the message or its place
base.open = 5;
base.nothing; // differs: the message or its place
base.count; // differs: the message or its place
Base.count;
Base.open; // differs: the message or its place
Base.secret; // differs: the message or its place
Base.shared; // differs: the message or its place
Base.nothing; // differs: the message or its place
Base = Derived;
Base(); // differs: the message or its place
new base(); // wording: the message
new Abstract();
new Locked();
new Half();
new Base(1); // differs: the message or its place
new Box();
new Box<number>("a");
const b1: Box<string> = new Box(1); // differs: the message or its place
const b2: Base = new Derived();
const b3: Derived = base;
const b4: Base = new Other(); // differs: the message or its place
const b5: Other = base; // differs: the message or its place
const b6: { open: number } = base;
const b7: { kept: number } = base; // differs: the message or its place
const b8: new () => Base = Base;
const b9: new () => Abstract = Abstract; // differs: the message or its place
const b10: abstract new () => Abstract = Abstract;
const b11: new () => Locked = Locked; // differs: the message or its place
const b12: Base = { open: 1 }; // differs: the message or its place
const b13: Box = new Box(1);
const b14: Base<string> = base;
class C1 extends base {}
class C2 extends C2 {} // differs: the message or its place
class C3 extends Box {}
class C4 extends Box<string, number> {}
class C5 extends Later {}
class C6 extends Locked {}
class C7 extends Half {}
class C8 extends Abstract {}
class C9 extends Abstract { title = "a"; area() { return 1; } inner() {} }
class C10 extends Abstract { title = "a"; area() { return "b"; } protected inner() {} } // wording: the message
class C11 extends Base { open = "a"; } // wording: the message
class C12 extends Base { method() { return "a"; } } // wording: the message
class C13 extends Base { protected open = 1; } // wording: the message
class C14 extends Base { kept = 2; }
class C15 extends Base { private hidden = 3; } // wording: the message
class C16 extends Base { hidden = 3; } // wording: the message
class C18 extends Base { open() { return 1; } } // wording: the message
class C19 extends Base { static count = "a"; } // wording: the message
class C20 extends Base { override method() { return 1; } }
class C21 extends Base { override missing() {} } // differs: the message or its place
class C22 { override missing() {} } // differs: the message or its place
class C23 extends Base { static override missing() {} } // differs: the message or its place
class C24 implements Shape { area() { return 1; } }
class C25 implements Shape {} // wording: the message
class C26 implements Shape { area() { return "a"; } } // wording: the message
class C27 implements Shape { private area() { return 1; } } // wording: the message
class C28 implements Shape { area() { return 1; } name = 1; } // wording: the message
class C29 implements Base { open = 1; } // wording: the message
class C30 implements Box<string> { value = "a"; }
class C31 { x: number; }
class C32 { x: number | undefined; }
class C33 { x?: number; }
class C34 { x!: number; }
class C35 { x: number; constructor() { this.x = 1; } }
class C36 { x: number; constructor() { if (flag) this.x = 1; } }
class C37 { x: number; constructor() { if (flag) this.x = 1; else this.x = 2; } }
class C38 { x: number; constructor() { print(this.x); this.x = 1; } } // differs: the message or its place
class C39 { x: number; constructor() { if (flag) return; this.x = 1; } }
class C40 { x: number; y = this.x; constructor() { this.x = 1; } } // differs: the message or its place
class C41 { x = this.y; y = 1; } // differs: the message or its place
class C42 { static x = C42.y; static y = 1; } // differs: the message or its place
class C43 { static x: number; }
class C44 { x; } // differs: the message or its place
class C45 { x = 1; x = 2; } // differs: the message or its place
class C46 { x = 1; x() {} }
class C47 { x() {} x() {} }
class C48 { static x = 1; x = 2; }
class C49 { x(): void; }
class C50 { x(): void; y() {} }
class C51 { x(): void; x(a?: number) {} }
class C52 { constructor(); } // differs: the message or its place
class C53 { constructor() {} constructor(a: number) {} } // differs: the message or its place
class C54 { static x(): void; x(a?: number) {} }
class C55 { abstract x(): void; } // differs: the message or its place
abstract class C56 { abstract x() {} }
abstract class C57 { private abstract x(): void; } // differs: the message or its place
abstract class C58 { abstract x = 1; }
abstract class C59 { static abstract x(): void; } // differs: the message or its place
class C60 extends Base { constructor() {} } // differs: the message or its place
class C61 extends Base { constructor() { this.open = 1; super(); } }
class C62 extends Base { constructor() { super(1); } } // differs: the message or its place
class C63 { constructor() { super(); } }
class C64 extends Base { method() { super(); return 1; } } // differs: the message or its place
class C65 extends Base { method() { return super.open; } } // differs: the message or its place
class C66 extends Base { method() { return super.method(); } }
class C67 extends Base { method() { return super.nothing(); } } // differs: the message or its place
class C68 extends Abstract { title = "a"; area() { return super.area(); } inner() {} } // differs: the message or its place
class C69 { method() { return super.method(); } }
class C70 extends Base { method() { return () => super.method(); } } // wording: the message
class C71 extends Base { constructor() { const f = () => super(); f(); } } // differs: the message or its place
class C72 extends Base { x = 1; constructor() { print(1); super(); } }
class C73 extends Base { x = 1; constructor() { if (flag) super(); } }
class C74 { static x: T; }
class C75<T> { static x: T; }
class C76<T> { static x(a: T) {} }
class C77 { constructor(readonly x: number) { this.x = 2; } set() { this.x = 3; } } // differs: the message or its place
class C78 { readonly x = 1; constructor() { this.x = 2; } } // differs: the message or its place
class C79 { constructor(private x: number) {} } new C79(1).x; // differs: the message or its place
class C80 extends Base { peek(a: Base, b: C80) { return b.kept; } }
class C81 extends Base { peek(a: Base, b: C80) { return a.kept; } } // differs: the message or its place
class C82 extends Base { peek() { return this.hidden; } } // differs: the message or its place
class C83 { x(a) {} }
class C84 { x({ a }) {} }
class C85 { x(...a) {} }
class C86 { static x() { return this.y; } y = 1; } // differs: the message or its place
class C87 { x() { return y; } y = 1; } // differs: the message or its place
class C88 { x(): number {} }
class C89 { constructor() { return 1; } }
class C90 { method(public x: number) {} }
class C91 { constructor(public x: number); constructor(x: number) {} }
class C92 { readonly method() {} } // differs: the message or its place
class C93 { private x = 1; } class D93 extends C93 { x = 1; } // wording: the message
class C94 {} class C94 {} // differs: the message or its place
const C95 = class Inner {}; Inner;
class C96 { get(): this { return new C96(); } } // differs: the message or its place
class C97 { a() { return this.b(); } b() { return this.a(); } } // differs: the message or its place
class C98 { a = this.b; b = this.a; } // differs: the message or its place
class C99 { a() { this.b(); } b() { this.a(); } }
class Later {}
class C100 extends Base { size = () => 2; } class C101 extends C100 { size() { return 1; } }
