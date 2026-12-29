// Namespaces that leave nothing at run time.
declare namespace Lib {
	const a: number;
	let m: string;
	function f(x: number): string;
	namespace Deep {
		interface I {
			v: number;
		}
		type T = I | undefined;
		enum E {
			X,
			Y,
		}
		const enum C {
			P = 5,
		}
	}
	export namespace Other {
		export const q: Deep.E;
	}
	// Another meaning of the same name.
	interface Deep {
		z: number;
	}
}
declare namespace Lib {
	const later: Lib.Deep.I;
}

const n: number = Lib.a;
print(n, Lib.f(n), Lib.Other.q, Lib.later.v, Lib.Deep.E.X, Lib.Deep.C.P);
const t: Lib.Deep.T = { v: 3 };
const w: Lib.Deep = { z: 1 };
Lib.m = "x";
const lib = Lib;
print(t, w, lib.f(2));

declare namespace Outer.Inner {
	const v: number;
	type V = typeof v;
}
const v: Outer.Inner.V = Outer.Inner.v;
print(v);

// Functions may hold more than themselves.
declare function fun(x: number): void;
declare namespace fun {
	const inner: number;
}
fun(fun.inner);

namespace Types {
	export interface Point {
		x: number;
		y: number;
	}
	export type Line = [Point, Point];
	export namespace More {
		export type Lines = Array<Line>;
	}
	type Hidden = Point;
	export type Shown = Hidden;
}
namespace Types {
	export type Again = Shown;
}
const line: Types.Line = [
	{ x: 1, y: 2 },
	{ x: 3, y: 4 },
];
const lines: Types.More.Lines = [line];
const again: Types.Again = line[0];
print(lines, again);

namespace Constants {
	export const enum Speed {
		Slow = 1,
		Fast = 20,
	}
}
let speed: Constants.Speed = Constants.Speed.Fast;
speed = Constants.Speed.Slow;
print(speed);

function named() {
	return 1;
}
namespace named {
	export type Result = number;
}
const result: named.Result = named();
print(result);

enum Kind {
	A,
	B,
}
namespace Kind {
	export type Any = Kind.A | Kind.B;
}
const kind: Kind.Any = Kind.A;
print(kind);

export {};
