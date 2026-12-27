// What roblox-ts gets wrong: a namespace of types before a value of its name. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_namespaces.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}
namespace Before {
	export namespace Class {
		export type Id = number;
	}
	export class Class {
		value: Class.Id = 1;
	}
	export namespace Constant {
		export type Id = number;
	}
	export const Constant: Constant.Id = 2;
	export namespace Kind {
		export type Id = number;
	}
	export enum Kind {
		Only = 3,
	}
	export namespace called {
		export type Id = number;
	}
	export function called(): called.Id {
		return 4;
	}
	export namespace Changes {
		export type Id = number;
	}
	export let Changes: Changes.Id = 5;
}
namespace Behind {
	export class Class {
		value: Class.Id = 1;
	}
	export namespace Class {
		export type Id = number;
	}
	export const Constant: Constant.Id = 2;
	export namespace Constant {
		export type Id = number;
	}
	export enum Kind {
		Only = 3,
	}
	export namespace Kind {
		export type Id = number;
	}
}
show("before a class", () => new Before.Class().value);
show("before a const", () => Before.Constant);
show("before an enum", () => Before.Kind.Only);
show("before a function", () => Before.called());
show("before a let", () => Before.Changes);
show("behind a class", () => new Behind.Class().value);
show("behind a const", () => Behind.Constant);
show("behind an enum", () => Behind.Kind.Only);
export {};
