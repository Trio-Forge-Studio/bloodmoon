// rules: no-case-declarations
declare const n: number;
declare function use(...args: Array<unknown>): number;

switch (n) {
	case 1:
		const a = 1;
		let b = 2, c;
		use(a, b, c);
		break;
	case 2: {
		const d = 1;
		use(d);
		break;
	}
	case 3:
		function f() { const x = 1; return x; }
		class Held {}
		enum Side { Left }
		interface Shape { a: number }
		type Name = string;
		use(f, Held, Side, 1 as unknown as Shape, "" as Name);
		break;
	case 4:
		if (n > 1) { const e = 1; use(e); }
		for (const x of [1]) use(x);
	default:
		const { g, h: [i] } = { g: 1, h: [2] };
		use(g, i);
		const enum Other { A }
		abstract class Base {}
		use(Other.A, Base);
}
export {};
