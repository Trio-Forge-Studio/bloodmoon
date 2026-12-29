// rules: @typescript-eslint/no-deprecated
// fixes differ: the real rule has none, and ours writes the new name of an item of an enum
declare global {
	namespace JSX {
		interface IntrinsicElements { frame: { Name?: string; /** @deprecated in one line, which TypeScript does not read */ Old?: string;
			/** @deprecated a line above */
			Gone?: string } }
		interface ElementAttributesProperty { props: {} }
		type Element = object;
	}
}
declare namespace React { function createElement(...args: Array<unknown>): object; const Fragment: unique symbol; }
declare function use(...of: Array<unknown>): void;

/** @deprecated */
declare const bare: number;
/** @deprecated Use `fresh`. */
declare const old: number;
/**
 * Text before.
 * @deprecated Two lines
 *   of text.
 *
 * And a third. See {@link Fresh the class} and {@link nothing|there}.
 * @see fresh
 */
declare function gone(): void;
/** @deprecated one of two */
declare function half(a: number): void;
declare function half(a: string): void;
/** @deprecated a */
declare function both(a: number): void;
/** @deprecated b */
declare function both(a: string): void;
use(bare, old, half, both, gone);
gone();
half(1);
half("a");
both(1);
both("a");
(gone)();
const { a: one, b } = { a: old, b: bare };
use({ old, x: old, [old]: 1 }, one, b);
use(`${old}`, [old], old + 1, typeof old, !old);
export { old };
export { old as other };
export { /** @deprecated here */ bare as marked };
export default old;

interface Fresh {
	/** @deprecated Use `now`. */
	was: number;
	now: number;
	/** @deprecated Use `run`. */
	go(): void;
	run(): void;
	/** @deprecated only with a number */
	over(a: number): void;
	over(a: string): void;
	/** @deprecated as a property */
	call: () => void;
}
interface More extends Fresh {
	was: 1;
	/** Has a comment, and no tag. */
	go(): void;
	/** @see run */
	call: () => void;
}
declare const f: Fresh;
declare const m: More;
declare const maybe: Fresh | undefined;
declare const either: Fresh | { was: string; go: () => void };
declare const mixed: Fresh & { was: number };
use(f.was, f["was"], m.was, m.go, m.call, maybe?.was, either.was, mixed.was);
f.go();
f.over(1);
f.over("a");
use(f.over);
f.call();
f["go"]();
m.go();
either.go();
maybe?.go();
f.was = 1;
f.was++;
const { was, go: went } = f;
const { now, ...rest } = f;
use(was, went, now, rest);
function taken({ was }: Fresh, { f: { was: inner } }: { f: Fresh }) { use(was, inner); }
let was2 = 0;
({ was: was2 } = f);
{
	/** @deprecated a variable */
	let was = 0;
	({ was } = f);
	({ was = 2 } = f as Partial<Fresh>);
	use(was);
}
use(taken, was2);
declare function give(it: Partial<Fresh>): void;
give({ was: 1, now: 2 });
give({ "was": 1, ["was"]: 2 });
give({ go() {}, call: () => {} });
const shaped: Partial<Fresh> = { was: 1 };
const list: Array<Partial<Fresh>> = [{ was: 1 }];
use(shaped, list, { was: 1 });

/** @deprecated the class */
class Old {
	/** @deprecated the field */
	field = 1;
	/** @deprecated static */
	static shared = 1;
	/** @deprecated own */
	method() { use(this.field, this.method); }
}
class Made {
	/** @deprecated the constructor */
	constructor(a: number);
	constructor(a: string);
	constructor(a: unknown) { use(a); }
}
class Child extends Old {
	field = 2;
	constructor() { super(); super.method(); }
}
class Second extends Made { constructor() { super(1); } }
use(new Old(), Old.shared, new Made(1), new Made("a"), new Child().field, Second);
let held: Old;
let lists: Array<Old>;
type Same = Old;
use(held!, lists!, undefined as unknown as Same);
/** @deprecated the type */
type Alias = number;
/** @deprecated the interface */
interface Shape { a: Alias }
class Does implements Shape { a = 1; }
function generic<T extends Shape>(a: T): a is T { return !!a; }
use(Does, generic);

namespace Space {
	/** @deprecated in a namespace */
	export const inner = 1;
	/** @deprecated type in it */
	export type Inner = 1;
	export namespace Deep { /** @deprecated on one line */ export const a = 1;
		/** @deprecated deeper */
		export const b = 1; }
}
/** @deprecated the namespace */
namespace Whole { export const a = 1; export type B = 1; }
use(Space.inner, Space.Deep.a, Space.Deep.b, Whole.a, undefined as unknown as Space.Inner, undefined as unknown as Whole.B);
type Asked = typeof Space.inner;
type Asked2 = typeof old;
use(undefined as unknown as Asked, undefined as unknown as Asked2);
import short = Space.inner;
import Whole2 = Whole;
use(short, Whole2.a);

enum Kind {
	/** @deprecated a member */
	A,
	B,
}
/** @deprecated the enum */
enum Kinds { A }
use(Kind.A, Kind["A"], Kind.B, Kinds.A);

const first = /** @deprecated on the value */ () => 1;
/** @deprecated on the statement */
const second = () => 1, third = () => 2;
use(first(), second(), third());
const own = {
	/** @deprecated of an object */
	key: 1,
	/** @deprecated its method */
	run() {},
};
use(own.key);
own.run();
function params(/** @deprecated a parameter */ a: number, b = old) { return a + b; }
use(params);

/** @deprecated the component */
function Part(props: { /** @deprecated beside */ near?: number;
	/** @deprecated an attribute */
	far?: number; }) { return <frame Name={`${props.far}`} />; }
class View {
	props!: {
		/** @deprecated of a class */
		far?: number;
	};
	/** @deprecated renders */
	render() { return <Part far={1} near={2} />; }
}
use(<View far={1} />, <frame Old="a" Gone="b" />, <Part><View /></Part>);

const params2 = new RaycastParams();
params2.FilterType = Enum.RaycastFilterType.Blacklist;
params2.AddToFilter([]);
use(Enum.KeyCode.Unknown, Enum.KeyCode["Unknown"], Enum.KeyCode['Unknown'], Enum["KeyCode"].Unknown);
const { Unknown, None } = Enum.KeyCode;
const { Blacklist: listed } = Enum.RaycastFilterType;
use(Unknown, None, listed);
declare const player: Player;
player.LoadCharacter();
use(player.LoadCharacter, player.UserId);
declare const model: Model;
model.SetPrimaryPartCFrame(new CFrame());
use(game.GetService("Players").LocalPlayer.LoadCharacter);
/** {@inheritDoc} */
interface Inherits extends Fresh {
	/** {@inheritDoc} */
	was: number;
	/** @inheritDoc */
	go(): void;
}
declare const inherits: Inherits;
use(inherits.was);
inherits.go();
// ESLint takes the first of these for declarations.
use(() => old, () => (old), () => inherits.was, (at = old) => at, { [old]: 1, [(old)]: 2, [old + 1]: 3, [old]() {} });
class Keyed {
	[old] = 1;
	[old + 1]() {}
}
interface KeyedToo { [old]: number }
const { [old]: taken } = { 1: 1 } as Record<number, number>;
let written = 0;
({ [old]: written } = { 1: 1 } as Record<number, number>);
use(Keyed, {} as KeyedToo, taken, written);
// Links to what the comment can see, and to what is nowhere.
declare class Linked {
	get(): void;
	static make(): void;
	hidden: number;
	/** @deprecated m {@link get} s {@link make} p {@link hidden} o {@link Linked} n {@link nope} q {@link Linked.get} */
	old(): void;
	/** @deprecated m {@link get} s {@link make} p {@link hidden} */
	static olds(): void;
}
interface LinkedFace {
	get(): void;
	/** @deprecated m {@link get} n {@link nope} */
	old(): void;
}
namespace LinkedSpace {
	export const inside = 1;
	/** @deprecated i {@link inside} */
	export const old = 1;
}
/** @deprecated p {@link given} t {@link T} n {@link nope} */
function linked<T>(given: T) {}
declare const linked1: Linked, linked2: LinkedFace;
linked1.old();
Linked.olds();
linked2.old();
use(LinkedSpace.old);
linked(1);
// The library marks a class of this name.
const Hat = 1;
interface CylinderMesh { size: number }
use(Hat, {} as CylinderMesh);
