// The body of a method gives way to what an interface of the name of the class declares of it.
export class Signal {
	static on(): void {}
	/** Listens. */
	on(name: string): void {
		print(name);
	}
	off(): void {}
	own() {
		return this.on;
	}
}
export interface Signal {
	on(name: "level", at: number): void;
}
export interface Late {
	["f"](n: number): void;
}
export class Late {
	f(): void {}
}
export const heard = new Signal().on;
export namespace types {
	export type Id = 1;
}
export namespace types {
	type Id = 2;
	export const id: Id = 2;
	export const same = id;
}
