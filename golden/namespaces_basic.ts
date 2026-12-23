namespace Shapes {
	// Leads the first statement.
	export const x = 1,
		y = 2;
	export let z = 3;
	z += 1;
	const hidden = x + z;
	export function area(n: number): number {
		return n + z + hidden + Shapes.x;
	}
	export interface Point {
		a: number;
	}
	export type Maybe = Point | undefined;
	export enum Side {
		Left,
		Right,
	}
	export const enum Fixed {
		P = 5,
	}
	export const { q, r: rr } = { q: 1, r: 2 };
	export const [m, n] = [1, 2];
	export namespace Inner {
		export const deep = x;
		export let mut = 1;
		mut = z;
	}
	export function over(a: number): string;
	export function over(a: string): string;
	export function over(a: unknown) {
		return `<${a}>`;
	}
	const early = () => later();
	function later() {
		return 1;
	}
	print(early());
	// Trails the last one.
}

namespace First.Second.Third {
	export let v = 1;
	export function up() {
		v++;
		return First.Second.Third.v;
	}
}
namespace NoExports {
	print("runs");
}
namespace OnlyTypes {
	export type Q = number;
	print("runs too");
}
namespace Empty {}

let point: Shapes.Point = { a: 1 };
const maybe: Shapes.Maybe = point;
print(Shapes.x, Shapes.z, Shapes.area(1), Shapes.Inner.deep, Shapes.Inner.mut);
print(Shapes.Side.Left, Shapes.Side[1], Shapes.Fixed.P, First.Second.Third.up(), Shapes.q, Shapes.rr, Shapes.n);
Shapes.z = 5;
Shapes.z++;
Shapes.Inner.mut += Shapes.z--;
const kept = Shapes.z++ + Shapes.Inner.mut;
[Shapes.z, Shapes.Inner.mut] = [Shapes.Inner.mut, Shapes.z];
print(kept, Shapes.z, Shapes.Inner.mut, maybe?.a, Shapes.over("x"));
Shapes.area = () => 7;
point = { a: Shapes.area(0) };
print(point.a);

// Used before it is declared.
function useLate() {
	return Late.k + Late.me();
}
namespace Late {
	export const k = 1;
	export const me = () => Late.k;
}
print(useLate());

namespace Loop {
	export let i = 0;
	for (i = 1; i < 3; i++) print(i);
	while (i > 0) i -= 1;
	export let { a, b } = { a: 1, b: 2 };
	[a, b] = [b, a];
	const read = () => a - b;
	print(i, read());
}
print(Loop.a, Loop.b);

// The inner one hides the outer.
namespace Shadow {
	export const one = 1;
	export namespace Shadow {
		export const two = one + 1;
	}
	print(Shadow.two);
}
print(Shadow.Shadow.two);

namespace Itself {
	export const a = 1;
	print(Itself.a);
}

namespace Before {
	function early() {
		return late + after();
	}
	const late = 1;
	export function after() {
		return 1;
	}
	print(early());
	export interface both {
		a: number;
	}
	export const both = 1,
		other = both;
}
const { other } = Before;
print(other, Before.both);

namespace Classes {
	export class Counter {
		static made = 0;
		count = 1;
		constructor() {
			Counter.made++;
		}
		add() {
			this.count += Classes.Counter.made;
			return this.count;
		}
	}
}
class More extends Classes.Counter {
	twice() {
		return this.add() * 2;
	}
}
print(new Classes.Counter().add(), new More().twice());
export namespace Given {
	export const value = Shapes.x;
}
