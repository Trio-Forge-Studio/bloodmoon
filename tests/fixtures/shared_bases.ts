// Interfaces that reach what they extend in many ways, by two bases or by an intersection.
interface I0 { name: string; twice(n: number): number; plus: (n: number) => number; near?: number }
interface A1 extends I0 { a1: string }
interface B1 extends I0 { b1: string }
interface I1 extends A1, B1 {}
interface A2 extends I1 { a2: string }
interface B2 extends I1 { b2: string }
interface I2 extends A2, B2 {}
interface A3 extends I2 { a3: string }
interface B3 extends I2 { b3: string }
interface I3 extends A3, B3 {}
interface A4 extends I3 { a4: string }
interface B4 extends I3 { b4: string }
interface I4 extends A4, B4 {}
interface A5 extends I4 { a5: string }
interface B5 extends I4 { b5: string }
interface I5 extends A5, B5 {}
interface A6 extends I5 { a6: string }
interface B6 extends I5 { b6: string }
interface I6 extends A6, B6 {}
interface A7 extends I6 { a7: string }
interface B7 extends I6 { b7: string }
interface I7 extends A7, B7 {}
interface A8 extends I7 { a8: string }
interface B8 extends I7 { b8: string }
interface I8 extends A8, B8 {}
interface J0 { list: string[]; count(): number }
interface C1 extends J0 { c1: string }
interface D1 extends J0 { d1: string }
type Both1 = C1 & D1;
interface J1 extends Both1 {}
interface C2 extends J1 { c2: string }
interface D2 extends J1 { d2: string }
type Both2 = C2 & D2;
interface J2 extends Both2 {}
interface C3 extends J2 { c3: string }
interface D3 extends J2 { d3: string }
type Both3 = C3 & D3;
interface J3 extends Both3 {}
interface C4 extends J3 { c4: string }
interface D4 extends J3 { d4: string }
type Both4 = C4 & D4;
interface J4 extends Both4 {}
interface C5 extends J4 { c5: string }
interface D5 extends J4 { d5: string }
type Both5 = C5 & D5;
interface J5 extends Both5 {}
interface C6 extends J5 { c6: string }
interface D6 extends J5 { d6: string }
type Both6 = C6 & D6;
interface J6 extends Both6 {}
interface C7 extends J6 { c7: string }
interface D7 extends J6 { d7: string }
type Both7 = C7 & D7;
interface J7 extends Both7 {}
interface C8 extends J7 { c8: string }
interface D8 extends J7 { d8: string }
type Both8 = C8 & D8;
interface J8 extends Both8 {}

export function first(x: I8) {
	return x.twice(2) + x.plus(3) + (x.near ?? 1);
}

export function second(x: J8) {
	return x.list.size() + x.count();
}

export function third(x: I8) {
	const { name, plus } = x;
	return name + plus(1) + x["near"];
}
