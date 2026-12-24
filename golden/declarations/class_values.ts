// Classes that are values, and classes that extend one.
export const Plain = class {
	size = 1;
	name?: string;
	constructor(readonly at: number) {}
	grow(by: number) {
		this.size += by;
	}
};
export const Other = class Inner {
	static made = 0;
	static make() {
		return Inner.made;
	}
	kept = [1];
};
export const plain = new Plain(1);
export function hold<T extends new (...args: never[]) => object>(base: T) {
	return { base };
}
export class Base {
	constructor(readonly id: number) {}
}
declare function mix<T>(base: T): T & { extra: number };
export class Mixed extends mix(Base) {
	own = 1;
}
/** A class of its own. */
export class Generic extends (Base as new (id: number) => Base & { list: string[] }) {}
export function local() {
	class Local {
		a = 1;
		b(c: string) {
			return c;
		}
	}
	return new Local();
}
export function local_class() {
	class Local {
		a = 1;
	}
	return Local;
}
