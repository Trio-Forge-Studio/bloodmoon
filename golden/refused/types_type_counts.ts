class Def<A, B = A, C = B> { a?: A; b?: B; c?: C; } type Al<X, Y = X> = [X, Y]; interface If<X = string, Y = X> { x: X; y: Y } class One<T> { v!: T; }
// ---
let a1: Al; let a2: Al<1, 2, 3>; let a3: If; let a4: If<1, 2, 3>;
class A5 extends Def {} class A6 extends Def<1> {} class A7 extends Def<1, 2, 3, 4> {} class A8 extends One {}
new Def(); new Def<1>(); new Def<1, 2, 3, 4>(); new One<1, 2>(); new One();
const a9: string = (undefined! as Al<1>); const b1: string = (undefined! as Def<1>); const b2: string = (undefined! as If); // wording: the message
class A6 extends Def<number> { m() { const x: string = this.b; const y: string = this.c; } }
class B3 implements Def {} class B4 implements If<number> { x = 1; y = "a"; }
class B5<T extends B5<T>> {} class B6 extends B5<B6> {} class B7 extends B5<number> {}
class B8<T, U = T> { static make<T>() { return new B8<T>(); } u!: U; } const b9: string = B8.make<number>().u;
class C1<T> { constructor(public t: T) {} m<U>(u: U): C1<U> { return new C1(u); } } const c2: string = new C1(1).m(true).t; class C3 extends C1<string> { constructor() { super(1); } }
class C4 extends C1 {} class C5<T> extends C1<T[]> { k() { return this.t[0]; } } const c6: string = new C5([1]).k();
let c7: One<number>.x; let c8: typeof One<number>; const c9 = One<number>; const d1: string = new c9().v;
class B<T, U = T> { u!: U; } function f<T>() { return new B<T>(); } const b: string = f<number>();
class B<T, U = T> { u!: U; } function f<T>() { return new B<T>(); } const b: string = f<number>().u;
class B<T, U = T> { static make<T>() { return new B<T>(); } u!: U; } const b: string = B.make<number>();
class B<T, U = T> { static make<Q>() { return new B<Q>(); } u!: U; } const b: string = B.make<number>().u;
class B<T, U = T> { static make<T>(): B<T> { return undefined!; } u!: U; } const b: string = B.make<number>().u;
class B<T, U = T> { t!: T; u!: U; make<T>() { return new B<T>(); } } const b: string = new B<string>().make<number>().u;
class B<T, U = T[]> { t!: T; u!: U; make() { return new B<T>(); } } const b: number = new B<string>().make();
type A<T> = T[]; type O<T, U = T> = { a: T, b: U }; type U3<T> = T | 1; let a: A; let b: O<1, 2, 3>; let c: U3<1, 2>; let d: O;
class B<T, U = T> { u!: U; make<Q>(q: Q) { const x: null = new B<Q>(); const y: null = new B(); } constructor(t?: T) {} }
class B<T, U = T[]> { u!: U; constructor(t: T) {} make<Q>(q: Q) { const x: null = new B(q); const y: null = new B<Q>(q).u; } }
function f<T, U = T[]>(t: T): U { const x: null = f(1); const y: null = f<string>("a"); return undefined!; }
class B<T, U = T> { u!: U; make<Q>() { const x: null = new B<Q>(); const y: B<Q> = undefined!; const z: null = y; } }
class B<T, U = T> { u!: U; make<Q>() { const x: null = new B<Q, Q>().make; const y: null = new B<Q>().u; } }
class B<T, U = T> { u!: U; make<Q>() { return new B<Q>(); } foo() { const x: null = this.make; const y: null = this.make<number>(); } }
class B<T, U = T> { u!: U; make() { return new B<number>(); } } const x: null = new B<string>().make(); const x2: null = new B<string>();
