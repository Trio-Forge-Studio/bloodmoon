// What `delete` may take away: only what can be `undefined`, for which `null` and `void` do not do.
interface Fields {
	number: number;
	none: number | null;
	both: number | null | undefined;
	left?: number | null;
	nil: null;
	gone: undefined;
	empty: void;
	hollow: {};
	unknown: unknown;
	never: never;
}
declare const f: Fields;
declare const list: [number | null, number | undefined, number?];
declare const either: { a: number | null } | { a: string | null };
declare const some: { a: number | null } | { a: string | undefined };
// ---
delete f.number;
delete f.none;
delete f["none"];
delete (f.none);
delete f.both;
delete f.left;
delete f.nil;
delete f.gone;
delete f.empty;
delete f.hollow;
delete f.unknown;
delete f.never;
delete list[0];
delete list[1];
delete list[2];
delete either.a;
delete some.a;
class A<T> { constructor(public x: T) {} drop() { delete this.x; } }
class A<T> { constructor(public x: T | undefined) {} drop() { delete this.x; } }
class A<T> { constructor(public x: T | null) {} drop() { delete this.x; } }
class A<T> { constructor(public x: T & {}) {} drop() { delete this.x; } }
class A<T extends string | undefined> { constructor(public x: T) {} drop() { delete this.x; } }
class A<T extends string | null> { constructor(public x: T) {} drop() { delete this.x; } }
class A<T extends undefined> { constructor(public x: T) {} drop() { delete this.x; } }
class A<T extends string | undefined> { constructor(public x: NonNullable<T>) {} drop() { delete this.x; } }
class A<T, U extends T | undefined> { constructor(public x: U) {} drop() { delete this.x; } }
function drop<P extends { a: number | null }>(p: P) { delete p.a; }
function drop<P extends { a: number | null }>(p: Partial<P>) { delete p.a; }
