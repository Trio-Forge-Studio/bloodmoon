// With `emitDecoratorMetadata`, a class that a decorated declaration only names in its types is imported.
import { A } from "./a";
import { B } from "./b";
import { C } from "./c";
import { D } from "./d";
import { E } from "./e";
import { F } from "./f";
import { G } from "./g";
import { H } from "./h";
import { I } from "./i";
import { J } from "./j";
import { K } from "./k";
import { L } from "./l";
import type { M } from "./m";
import { type N } from "./n";
import { O } from "./o";
import { P } from "./p";
import Whole, { Fixed, Loose, Shape, Space } from "./enums";
import * as all from "./q";
import { R } from "./r";
declare function on(...args: unknown[]): void;
declare function make(x: number): (target: object, key: string | undefined, index: number) => void;
@on
export class First {
	constructor(a: A, b: B | undefined, private c: Array<C>, ...rest: D[]) {}
	method(e: E): F {
		return undefined!;
	}
	@on
	decorated(g: G, h: (H)): I {
		return undefined!;
	}
	@on
	field?: J;
	plain?: K;
	arguments(@make(1) l: L, p: P): R {
		return undefined!;
	}
}
export class Second {
	@on
	static m: M | never;
	@on
	n?: N;
	@on
	o!: O | O;
	@on
	fixed!: Fixed;
	@on
	loose!: Loose;
	@on
	shape!: Shape;
	@on
	held!: Space.Held;
	@on
	whole!: Whole;
	@on
	all!: all.Q;
}
export class Third {
	constructor(p: P, @make(2) r: R) {}
}
export class Fourth {
	constructor(a: A) {}
	@on
	made: B extends C ? D : D = undefined!;
	@on
	listed(...e: E[]): void {}
}
