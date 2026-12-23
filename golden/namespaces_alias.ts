namespace Outer {
	export namespace Inner {
		export let n = 0;
		export function bump() {
			n += 1;
			return n;
		}
		export interface Shape {
			side: number;
		}
	}
	export enum Kind {
		A,
		B,
	}
	export const enum Fixed {
		A = 4,
	}
	import I = Inner;
	I.bump();
	print(I.n);
}

import Inner = Outer.Inner;
import Shape = Outer.Inner.Shape;
import Kind = Outer.Kind;
import Fixed = Outer.Fixed;
import Whole = Outer;
const shape: Shape = { side: 1 };
const again: Inner.Shape = shape;
let kind: Kind = Kind.B;
if (kind === Kind.B) kind = Whole.Kind.A;
print(Inner.bump(), Inner.n, again.side, kind, Fixed.A);
Inner.n = 10;
print(Outer.Inner.bump());

export namespace Again {
	export import Same = Outer.Inner;
	import Hidden = Outer.Kind;
	print(Same.n, Hidden.A);
}
export import Up = Again.Same;
export import Letters = Again;
print(Again.Same.bump(), Up.n);

function useAlias() {
	return Soon.a;
}
namespace After {
	export namespace In {
		export const a = 1;
	}
}
import Soon = After.In;
print(useAlias());
