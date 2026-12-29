// TypeScript copies the members of an interface that has several declarations, and a type literal in one
// is then no longer the type that was written.
interface Base {
	itself(): this;
}

declare global {
	interface Once extends Base {
		inner: { deep: { ["in once"]: 1; ["word"]: 2 } };
		both: Base & { deep: { ["in once"]: 1 } };
		direct(x: { ["in once"]: 1 }): void;
	}
	interface Twice extends Base {
		inner: { deep: { ["in twice"]: 1; ["word"]: 2; "in quotes": 3; ['in single quotes']: 4; [-5]: 5 } };
		both: Base & { deep: Base & { ["in twice"]: 1 } };
		either: Base | { deep: { ["in twice"]: 1 } };
		list: { deep: { ["in twice"]: 1 }[] };
		maybe?: { deep?: { ["in twice"]: 1 } };
		readonly fixed: { readonly deep: { ["in twice"]: 1 } };
		call: { deep: (x: { ["in twice"]: 1 }) => { ["in return"]: 1 } };
		method: { deep(x: { ["in twice"]: 1 }): void };
		partial: { deep: Partial<{ ["in twice"]: 1 }> };
		mapped: { deep: { [K in "a b" | "c"]: 1 } };
		named: { deep: Named; many: Named[] };
		tuple: { deep: [{ ["in twice"]: 1 }] };
		direct(x: { ["in twice"]: 1 }, y?: Base): { ["in return"]: 1 };
		plain(x: Base, y?: number): Base;
		generic: { deep: <T extends { ["in twice"]: 1 }>(x: T, ...rest: { ["in rest"]: 1 }[]) => T };
	}
	interface Twice {
		more: { deep: { ["in more"]: 1 } };
	}
	interface Plain {
		inner: { deep: { ["in plain"]: 1 } };
	}
	interface Plain {
		more: { deep: { ["in more"]: 1 } };
	}
	interface Generic<T> {
		inner: { deep: { ["in generic"]: 1 } };
		given: { deep: { ["in given"]: T } };
	}
	interface Generic<T> {
		more: { deep: { ["in more"]: T[] } };
	}
	interface Named {
		["of its own"]: { ["in named"]: 1 };
	}
}

declare const once: Once;
declare const twice: Twice;
declare const plain: Plain;
declare const generic: Generic<string>;
declare const negative: { [-1]: 1; [2]: 2; ["-3"]: 3 };

export const onceInner = once.inner;
export const onceBoth = once.both;
export const inner = twice.inner;
export const both = twice.both;
export const either = twice.either;
export const list = twice.list;
export const maybe = twice.maybe;
export const fixed = twice.fixed;
export const call = twice.call;
export const method = twice.method;
export const partial = twice.partial;
export const mapped = twice.mapped;
export const named = twice.named;
export const tuple = twice.tuple;
export const direct = twice.direct;
export const plainly = twice.plain;
export const generics = twice.generic;
export const onceDirect = once.direct;
export class Fields {
	public [-1] = 1;
	public ["-2"] = 2;
}
export const fields = { ...new Fields() };
export const objects = { ...{ [-1]: 1 } };
export const more = twice.more;
export const plainInner = plain.inner;
export const plainMore = plain.more;
export const genericInner = generic.inner;
export const genericGiven = generic.given;
export const genericMore = generic.more;
export const below = negative;
export const spread = { ...negative };
